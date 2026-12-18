from pydantic import BaseModel, EmailStr, Field
from typing import Optional


class StudentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    education: Optional[str] = None
    skills: Optional[str] = None
    interests: Optional[str] = None
    preferred_location: Optional[str] = None


class StudentResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    education: Optional[str] = None
    skills: Optional[str] = None
    interests: Optional[str] = None
    preferred_location: Optional[str] = None


class OpportunityCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    category: str
    organization: Optional[str] = None
    description: str
    required_skills: Optional[str] = None
    eligibility: Optional[str] = None
    location: Optional[str] = None
    application_url: Optional[str] = None


class OpportunityResponse(BaseModel):
    id: int
    title: str
    category: str
    organization: Optional[str] = None
    description: str
    required_skills: Optional[str] = None
    eligibility: Optional[str] = None
    location: Optional[str] = None
    application_url: Optional[str] = None
    active: bool

    model_config = {"from_attributes": True}