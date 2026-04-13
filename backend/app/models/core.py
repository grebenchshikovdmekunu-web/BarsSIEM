from sqlalchemy import String, Boolean, Integer
from sqlalchemy.orm import Mapped, mapped_column
from app.db.session import Base

# ... (Asset и Rule остаются без изменений) ...

class SystemSettings(Base):
    __tablename__ = "settings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, default=1)
    # Настройки Telegram
    tg_enabled: Mapped[bool] = mapped_column(Boolean, default=False)
    tg_bot_token: Mapped[str] = mapped_column(String, nullable=True, default="")
    tg_chat_id: Mapped[str] = mapped_column(String, nullable=True, default="")
    # Настройки профиля
    admin_name: Mapped[str] = mapped_column(String, default="Тёмыч(admin)")
    admin_email: Mapped[str] = mapped_column(String, default="admin@siem.local")
    language: Mapped[str] = mapped_column(String, default="ru")