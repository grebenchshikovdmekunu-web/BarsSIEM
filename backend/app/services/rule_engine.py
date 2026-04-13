import re
from typing import List, Optional
from app.models.core import Rule

def extract_metrics(message: str) -> dict:
    """Вытаскивает цифры из текстового лога агента"""
    metrics = {
        "cpu_usage": 0.0, 
        "ram_usage": 0.0, 
        "failed_logins": 0, 
        "port": 0,
        "connections_per_sec": 0
    }

    # Ищем процент загрузки CPU: например, из "(95.5%)"
    if "CPU" in message:
        match = re.search(r'\((\d+(\.\d+)?)%\)', message)
        if match:
            metrics["cpu_usage"] = float(match.group(1))

    # Ищем процент загрузки RAM
    if "RAM" in message or "Memory" in message:
        match = re.search(r'(\d+(\.\d+)?)%', message)
        if match:
            metrics["ram_usage"] = float(match.group(1))

    return metrics

def evaluate_condition(condition: str, metrics: dict) -> bool:
    """Безопасно проверяет математическое условие"""
    try:
        # Убираем знаки %, если они есть в условии
        eval_string = condition.replace('%', '')
        
        # Подставляем реальные метрики вместо слов
        for key, value in metrics.items():
            eval_string = eval_string.replace(key, str(value))
            
        # Безопасный запуск математики (без доступа к системным функциям Python)
        allowed_names = {"__builtins__": None}
        return eval(eval_string, allowed_names, {})
    except Exception as e:
        print(f"[RuleEngine] Ошибка чтения правила '{condition}': {e}")
        return False

def process_event(message: str, active_rules: List[Rule]) -> Optional[Rule]:
    """Прогоняет лог через все активные правила из БД"""
    metrics = extract_metrics(message)

    for rule in active_rules:
        # Если условие выполнилось, возвращаем сработавшее правило
        if evaluate_condition(rule.condition, metrics):
            return rule

    return None