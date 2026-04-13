from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.session import engine, Base

# Импорт всех моделей для автоматической генерации таблиц в SQLite
import app.models.user
import app.models.alert 
import app.models.core  # Таблицы Assets и Rules

# Импорт роутеров
from app.api import auth, websocket, alerts, core_api

app = FastAPI(title=settings.PROJECT_NAME)

# Настройка CORS для работы с React-фронтендом
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Инициализация базы данных при старте сервера
@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        # Создает все таблицы, которые импортированы выше через app.models
        await conn.run_sync(Base.metadata.create_all)

# Подключение маршрутов системы
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(websocket.router, tags=["websockets"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["alerts"])
app.include_router(core_api.router, prefix="/api/core", tags=["core"])

@app.get("/")
async def root():
    return {
        "status": "online", 
        "database": "SQLite (aiosqlite)", 
        "mode": "Production/Real Data",
        "modules": ["Auth", "SIEM Core", "WebSockets", "Alerts"]
    }

# Вспомогательный эндпоинт для ручного тестирования уведомлений
@app.post("/api/test-alert")
async def trigger_alert(message: str):
    from app.api.websocket import manager
    await manager.broadcast({"type": "NEW_ALERT", "data": message})
    return {"status": "Alert broadcasted"}