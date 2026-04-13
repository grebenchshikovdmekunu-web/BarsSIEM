from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.session import get_db
from app.models.core import Asset, Rule, SystemSettings

router = APIRouter()

# --- СХЕМЫ ДАННЫХ (PYDANTIC) ---
class RuleCreate(BaseModel):
    name: str
    condition: str
    severity: str

class AssetRegister(BaseModel):
    name: str
    ip: str
    os: str

class SettingsUpdate(BaseModel):
    tg_enabled: bool
    tg_bot_token: str
    tg_chat_id: str

# --- ENDPOINTS ДЛЯ АКТИВОВ (ASSETS) ---
@router.get("/assets")
async def get_assets(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Asset))
    return result.scalars().all()

@router.post("/assets/register")
async def register_asset(asset: AssetRegister, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Asset).where(Asset.ip == asset.ip))
    existing_asset = result.scalar_one_or_none()
    
    if existing_asset:
        existing_asset.status = "Online"
        existing_asset.name = asset.name
        await db.commit()
        return {"status": "updated", "id": existing_asset.id}
        
    new_asset = Asset(name=asset.name, ip=asset.ip, os=asset.os, status="Online", load="Normal")
    db.add(new_asset)
    await db.commit()
    await db.refresh(new_asset)
    return {"status": "registered", "id": new_asset.id}

# --- ENDPOINTS ДЛЯ ПРАВИЛ (RULES) ---
@router.get("/rules")
async def get_rules(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Rule))
    return result.scalars().all()

@router.post("/rules/{rule_id}/toggle")
async def toggle_rule(rule_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Rule).where(Rule.id == rule_id))
    rule = result.scalar_one_or_none()
    if rule:
        rule.active = not rule.active
        await db.commit()
        return {"status": "success", "active": rule.active}
    return {"status": "error", "message": "Rule not found"}

@router.post("/rules/create")
async def create_rule(rule: RuleCreate, db: AsyncSession = Depends(get_db)):
    new_rule = Rule(name=rule.name, condition=rule.condition, severity=rule.severity, active=True)
    db.add(new_rule)
    await db.commit()
    await db.refresh(new_rule)
    return {"status": "success", "id": new_rule.id}

# --- ENDPOINTS ДЛЯ НАСТРОЕК (SETTINGS) ---
@router.get("/settings")
async def get_settings(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(SystemSettings).where(SystemSettings.id == 1))
    settings = result.scalar_one_or_none()
    
    if not settings:
        settings = SystemSettings(id=1, tg_enabled=False, tg_bot_token="", tg_chat_id="")
        db.add(settings)
        await db.commit()
        await db.refresh(settings)
    return settings

@router.post("/settings")
async def update_settings(update_data: SettingsUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(SystemSettings).where(SystemSettings.id == 1))
    settings = result.scalar_one_or_none()
    if settings:
        settings.tg_enabled = update_data.tg_enabled
        settings.tg_bot_token = update_data.tg_bot_token
        settings.tg_chat_id = update_data.tg_chat_id
        await db.commit()
        return {"status": "success"}
    return {"status": "error"}

@router.post("/settings/test-tg")
async def test_tg(update_data: SettingsUpdate):
    from app.services.telegram import send_telegram_alert
    send_telegram_alert(update_data.tg_bot_token, update_data.tg_chat_id, "Test connection from SIEM Core successful! ✅")
    return {"status": "sent"}