import json
import os
from pathlib import Path
from typing import List, Dict, Any
from datetime import datetime

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
LEADS_FILE = DATA_DIR / "leads.json"


def _ensure_data_dir() -> None:
    """Создаёт папку data, если её нет."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)


def _load_leads() -> List[Dict[str, Any]]:
    """Загружает все заявки из файла."""
    _ensure_data_dir()
    if not LEADS_FILE.exists():
        return []
    try:
        with open(LEADS_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, ValueError):
        return []


def save_lead(name: str, phone: str, service_id: int | None, message: str) -> int:
    """
    Сохраняет новую заявку и возвращает её ID.
    ID = порядковый номер заявки (начиная с 1).
    """
    leads = _load_leads()
    new_id = len(leads) + 1

    lead = {
        "id": new_id,
        "name": name,
        "phone": phone,
        "service_id": service_id,
        "message": message,
        "created_at": datetime.now().isoformat(),
    }

    leads.append(lead)

    with open(LEADS_FILE, "w", encoding="utf-8") as f:
        json.dump(leads, f, ensure_ascii=False, indent=2)

    return new_id


def get_all_leads() -> List[Dict[str, Any]]:
    """Возвращает все заявки (для админки, если понадобится)."""
    return _load_leads()