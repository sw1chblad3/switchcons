from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import List

from .schemas import (
    ContentResponse,
    LeadRequest,
    LeadResponse,
    Service,
)
from .content import (
    SERVICES,
    LAWYER,
    FORMATS,
    TESTIMONIALS,
    FAQ,
    STATS,
    PROCESS,
    GALLERY,
    CONTACT,
    COMPANY_NAME,
    TAGLINE,
)
from .storage import save_lead
from .mailer import send_lead_email


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("\n⚖️  switchcons API (практика Юлии Курилиной) запущен!")
    print("   Документация: http://localhost:8000/docs")
    print("   Контент:      http://localhost:8000/api/content\n")
    yield


app = FastAPI(
    title="switchcons API",
    description="API сайта юридической практики Юлии Курилиной",
    version="4.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://github.io",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/content", response_model=ContentResponse)
async def get_content():
    return ContentResponse(
        services=SERVICES,
        lawyer=LAWYER,
        formats=FORMATS,
        testimonials=TESTIMONIALS,
        faq=FAQ,
        stats=STATS,
        process=PROCESS,
        gallery=GALLERY,
        contact=CONTACT,
        company_name=COMPANY_NAME,
        tagline=TAGLINE,
    )


@app.post("/api/lead", response_model=LeadResponse)
async def create_lead(request: LeadRequest):
    try:
        lead_id = save_lead(
            name=request.name,
            phone=request.phone,
            service_id=request.service_id,
            message=request.message,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ошибка сохранения заявки: {str(e)}")

    service_title = next(
        (s.title for s in SERVICES if s.id == request.service_id),
        "Не выбрана",
    )
    email_sent = send_lead_email(
        lead_id=lead_id,
        name=request.name,
        phone=request.phone,
        service_title=service_title,
        message=request.message,
    )

    message = (
        "Заявка принята и продублирована на почту юриста. Юлия свяжется с вами в ближайшее время!"
        if email_sent
        else "Заявка сохранена. Юлия свяжется с вами в ближайшее время!"
    )

    return LeadResponse(
        success=True,
        message=message,
        lead_id=lead_id,
        email_sent=email_sent,
    )


@app.get("/api/services", response_model=List[Service])
async def get_services():
    return SERVICES


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "switchcons-api"}
