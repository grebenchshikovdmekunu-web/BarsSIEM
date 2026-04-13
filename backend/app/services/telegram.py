import requests

def send_telegram_alert(token: str, chat_id: str, message: str):
    """Отправляет сообщение в Telegram бота"""
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    
    # Форматируем сообщение красиво
    text = f"🚨 *SIEM CRITICAL ALERT*\n\n`{message}`\n\n_System Core: Almaty, KZ_"
    
    payload = {
        "chat_id": chat_id, 
        "text": text, 
        "parse_mode": "Markdown"
    }
    
    try:
        # Отправляем в фоне (timeout небольшой, чтобы не тормозить SIEM)
        requests.post(url, json=payload, timeout=3)
    except Exception as e:
        print(f"[!] Ошибка отправки Telegram уведомления: {e}")