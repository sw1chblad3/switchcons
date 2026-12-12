import os
import smtplib
from email.mime.text import MIMEText
from email.header import Header
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.mail.ru")
SMTP_PORT = int(os.getenv("SMTP_PORT", "465"))
SMTP_LOGIN = os.getenv("SMTP_LOGIN", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
EMAIL_TO = os.getenv("LEAD_EMAIL_TO", "") or SMTP_LOGIN


def is_configured() -> bool:
    return bool(SMTP_LOGIN and SMTP_PASSWORD)


def send_lead_email(
    lead_id: int,
    name: str,
    phone: str,
    service_title: str,
    message: str,
) -> bool:
    """Отправляет заявку на почту юриста. Возвращает True при успехе."""
    if not is_configured():
        print("⚠️  SMTP не настроен: проверь backend/.env")
        return False

    subject = f"🔔 Новая заявка #{lead_id} с сайта — {name}"
    body = (
        f"Новая заявка с сайта switchcons\n"
        f"-----------------------------\n"
        f"Номер заявки: {lead_id}\n"
        f"Имя: {name}\n"
        f"Телефон: {phone}\n"
        f"Услуга: {service_title}\n"
        f"Сообщение: {message or '(не указано)'}\n"
    )

    msg = MIMEText(body, "plain", "utf-8")
    msg["Subject"] = Header(subject, "utf-8")
    msg["From"] = SMTP_LOGIN
    msg["To"] = EMAIL_TO

    try:
        with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=15) as server:
            server.login(SMTP_LOGIN, SMTP_PASSWORD)
            server.sendmail(SMTP_LOGIN, [EMAIL_TO], msg.as_string())
        print(f"✉️  Заявка #{lead_id} отправлена на {EMAIL_TO}")
        return True
    except Exception as e:
        print(f"❌ Ошибка SMTP: {e}")
        return False