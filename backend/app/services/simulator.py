import asyncio
import random
from app.api.websocket import manager
from app.db.session import AsyncSessionLocal
from app.models.alert import Alert

ATTACKS = [
    "[CRITICAL] SQL Injection attempt detected on /api/auth",
    "[WARNING] Bruteforce attack: 50 failed logins from 192.168.1.105",
    "[CRITICAL] Malware signature 'Ransom.Win32' detected in traffic",
    "[INFO] Port scan detected from external IP 45.33.12.90",
    "[ALERT] Unauthorized privilege escalation attempt in module 'core'",
    "[CRITICAL] DDoS SYN Flood pattern detected on port 443",
    "[WARNING] Suspicious outbound traffic to known botnet C&C",
    "[INFO] Admin user logged in from new device"
]

def get_severity(msg: str) -> str:
    if '[CRITICAL]' in msg: return 'CRITICAL'
    if '[WARNING]' in msg: return 'WARNING'
    if '[ALERT]' in msg: return 'ALERT'
    return 'INFO'

async def generate_simulated_alerts():
    while True:
        await asyncio.sleep(random.uniform(2.0, 6.0)) 
        
        message = random.choice(ATTACKS)
        severity = get_severity(message)
        
        # РАСШИРЕНИЕ: Сохраняем в базу данных SQLite
        async with AsyncSessionLocal() as db:
            new_alert = Alert(message=message, severity=severity)
            db.add(new_alert)
            await db.commit()
            
        # Отправляем на фронтенд
        if manager.active_connections:
            await manager.broadcast({"type": "NEW_ALERT", "data": message})