from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# Базовые поля
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    role: Optional[str] = "analyst"

# Схема для создания пользователя (принимаем чистый пароль)
class UserCreate(UserBase):
    password: str

# Схема для ответа API (никогда не возвращаем пароль!)
class UserOut(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True