from fastapi import APIRouter, Depends
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.session import get_db
from app.models.alert import Alert
from app.models.core import Rule, SystemSettings
from app.api.websocket import manager
from app.services.rule_engine import process_event
from app.services.telegram import send_telegram_alert

router = APIRouter()

class AlertCreate(BaseModel):
    message: str
    severity: str

@router.get("/history")
async def get_alerts_history(limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Alert).order_by(Alert.id.desc()).limit(limit))
    return result.scalars().all()

# --- НОВАЯ ФУНКЦИЯ: СКАЧАТЬ ЛОГИ В .TXT ---
@router.get("/export")
async def export_logs_txt(db: AsyncSession = Depends(get_db)):
    """Выгружает все логи из БД в текстовый файл"""
    result = await db.execute(select(Alert).order_by(Alert.id.desc()))
    alerts = result.scalars().all()
    
    # Формируем текст файла
    file_content = "=== SIEM CORE SECURITY LOGS ===\n\n"
    for alert in alerts:
        file_content += f"[{alert.timestamp}] [{alert.severity}] ID:{alert.id} | {alert.message}\n"
    
    # Отдаем как файл
    return Response(
        content=file_content, 
        media_type="text/plain", 
        headers={"Content-Disposition": "attachment; filename=siem_security_logs.txt"}
    )

@router.post("/collect")
async def collect_real_alert(alert: AlertCreate, db: AsyncSession = Depends(get_db)):
    # 1. Достаем все ВКЛЮЧЕННЫЕ правила из базы данных
    rules_result = await db.execute(select(Rule).where(Rule.active == True))
    active_rules = rules_result.scalars().all()
    
    final_severity = alert.severity
    final_message = alert.message

    # 2. АНАЛИЗ: Прогоняем лог через наш движок правил
    triggered_rule = process_event(alert.message, active_rules)
    
    if triggered_rule:
        final_severity = triggered_rule.severity
        final_message = f"[RULE: {triggered_rule.name}] {alert.message}"
        print(f"🚨 ПРАВИЛО СРАБОТАЛО: {triggered_rule.name}")

        # === ОТПРАВКА TELEGRAM ПРИ CRITICAL ИЛИ СРАБАТЫВАНИИ ПРАВИЛА ===
        if final_severity == "CRITICAL" or final_severity == "WARNING":
            settings_result = await db.execute(select(SystemSettings).where(SystemSettings.id == 1))
            sys_settings = settings_result.scalar_one_or_none()
            
            if sys_settings and sys_settings.tg_enabled and sys_settings.tg_bot_token and sys_settings.tg_chat_id:
                send_telegram_alert(sys_settings.tg_bot_token, sys_settings.tg_chat_id, final_message)

    # 3. Сохраняем в базу данных
    new_alert = Alert(message=final_message, severity=final_severity)
    db.add(new_alert)
    await db.commit()
    await db.refresh(new_alert)
    
    # 4. Отправляем в реальном времени на фронтенд
    if manager.active_connections:
        await manager.broadcast({"type": "NEW_ALERT", "data": new_alert.message})
        
    return {"status": "success", "id": new_alert.id}