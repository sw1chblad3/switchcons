from pydantic import BaseModel, Field
from typing import List, Optional


class Service(BaseModel):
    id: int
    title: str
    description: str
    price_from: float = Field(..., ge=0)
    icon: str
    features: List[str]


class LawyerProfile(BaseModel):
    name: str
    role: str
    experience_years: int = Field(..., ge=0)
    photo_url: str = ""
    photo_secondary: str = ""
    quote: str = ""
    bio: List[str]
    achievements: List[str]
    principles: List[str]


class ConsultFormat(BaseModel):
    id: int
    title: str
    subtitle: str
    details: List[str]
    icon: str


class Testimonial(BaseModel):
    id: int
    client_name: str
    text: str
    rating: int = Field(..., ge=1, le=5)
    case_type: str = ""
    avatar_url: str = ""
    source: str = ""
    source_url: str = ""
    date_label: str = ""
    reply: str = ""


class FAQItem(BaseModel):
    id: int
    question: str
    answer: str


class Stat(BaseModel):
    value: int
    suffix: str
    label: str


class ProcessStep(BaseModel):
    id: int
    title: str
    description: str
    duration: str


class GalleryItem(BaseModel):
    id: int
    image_url: str
    caption: str
    tag: str


class ContactInfo(BaseModel):
    phone: str
    email: str
    address: str
    telegram: str
    max: str
    hours: str


class LeadRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., pattern=r"^\+?[0-9\s\-()]{7,20}$")
    service_id: Optional[int] = None
    message: str = Field("", max_length=1000)


class LeadResponse(BaseModel):
    success: bool
    message: str
    lead_id: int
    email_sent: bool = False


class ContentResponse(BaseModel):
    services: List[Service]
    lawyer: LawyerProfile
    formats: List[ConsultFormat]
    testimonials: List[Testimonial]
    faq: List[FAQItem]
    stats: List[Stat]
    process: List[ProcessStep]
    gallery: List[GalleryItem]
    contact: ContactInfo
    company_name: str
    tagline: str