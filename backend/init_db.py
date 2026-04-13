import asyncio
from app.db.session import AsyncSessionLocal, engine, Base
from app.models.user import User
from app.core.security import get_password_hash

async def init_db():
    async with engine.begin() as conn:
        # Осторожно: это удалит старые таблицы и создаст новые
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as db:
        admin_user = User(
            email="admin@siem.local",
            full_name="admin",
            hashed_password=get_password_hash("root"),
            role="admin",
            is_active=True
        )
        db.add(admin_user)
        await db.commit()
        print("--- База данных инициализирована! ---")
        print("Login: admin@siem.local")
        print("Pass: root")

if __name__ == "__main__":
    asyncio.run(init_db())