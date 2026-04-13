import time
import socket
import platform
import psutil
import requests

API_URL_COLLECT = "http://127.0.0.1:8000/api/alerts/collect"
API_URL_REGISTER = "http://127.0.0.1:8000/api/core/assets/register"

HOSTNAME = socket.gethostname()
# Получаем локальный IP и название ОС
try:
    IP_ADDRESS = socket.gethostbyname(HOSTNAME)
except:
    IP_ADDRESS = "127.0.0.1"
OS_INFO = f"{platform.system()} {platform.release()}"

print(f"[*] SIEM Agent [v2.0] started on host: {HOSTNAME}")

def register_agent():
    """Сообщаем бэкенду, что мы в сети"""
    payload = {"name": HOSTNAME, "ip": IP_ADDRESS, "os": OS_INFO}
    try:
        response = requests.post(API_URL_REGISTER, json=payload, timeout=5)
        if response.status_code == 200:
            print(f"[+] Agent successfully registered in SIEM Core: {IP_ADDRESS} ({OS_INFO})")
    except Exception as e:
        print(f"[!] Warning: Could not register asset in SIEM: {e}")

def send_event(message: str, severity: str):
    """Отправка события в ядро SIEM"""
    payload = {"message": message, "severity": severity}
    try:
        requests.post(API_URL_COLLECT, json=payload, timeout=3)
    except requests.exceptions.ConnectionError:
        pass # Игнорируем ошибки спама в консоль, если бэкенд упал

# Регистрируемся при старте!
register_agent()
print("[*] Monitoring CPU, RAM, and System health in real-time...")
print("-" * 50)

while True:
    try:
        cpu_usage = psutil.cpu_percent(interval=1)
        if cpu_usage > 85:
            send_event(f"[CRITICAL] CPU load spike ({cpu_usage}%) detected on {HOSTNAME}", "CRITICAL")
        elif cpu_usage > 60:
            send_event(f"[WARNING] Elevated CPU load ({cpu_usage}%) on {HOSTNAME}", "WARNING")

        ram = psutil.virtual_memory()
        if ram.percent > 90:
            send_event(f"[CRITICAL] Memory exhaustion imminent. RAM usage at {ram.percent}% on {HOSTNAME}", "CRITICAL")
        elif ram.percent > 80:
            send_event(f"[WARNING] High RAM usage ({ram.percent}%) on {HOSTNAME}", "WARNING")

        if int(time.time()) % 10 == 0:
            send_event(f"[INFO] System {HOSTNAME} is operating normally. CPU: {cpu_usage}%, RAM: {ram.percent}%", "INFO")

        time.sleep(2)

    except KeyboardInterrupt:
        print("\n[*] Agent stopped by operator.")
        break
    except Exception as e:
        print(f"[ERROR] Sensor fault: {e}")
        time.sleep(5)