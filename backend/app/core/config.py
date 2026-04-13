from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "SIEM Smart City API"
    SECRET_KEY: str = "super-secret-siem-key-007"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7
    
    # Путь к файлу базы данных прямо в папке backend
    DATABASE_URL: str = "sqlite+aiosqlite:///./siem_platform.db"

    class Config:
        case_sensitive = True

settings = Settings()