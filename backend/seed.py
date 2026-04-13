# backend/seed.py
import asyncio
from app.db.session import AsyncSessionLocal, engine, Base
from app.models.core import Asset, Rule

async def seed_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as db:
        # Добавляем базовые правила
        db.add(Rule(name="Critical CPU Exhaustion", condition="cpu_usage > 90", severity="CRITICAL", active=True))
        db.add(Rule(name="Memory Leak Detection", condition="ram_usage > 85", severity="WARNING", active=True))
        
        # Добавляем твой компьютер как актив
        db.add(Asset(name="SIEM-Core-Node", ip="127.0.0.1", os="Windows", status="Online", load="Normal"))
        
        await db.commit()
        print("База данных успешно заполнена стартовыми данными!")

if __name__ == "__main__":
    asyncio.run(seed_db())