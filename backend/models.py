from sqlalchemy import Column, Integer, String, Text, Boolean
from backend.database import Base


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, nullable=False)
    education = Column(String(150))
    skills = Column(Text)
    interests = Column(Text)
    preferred_location = Column(String(150))


class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    category = Column(String(50), nullable=False)
    organization = Column(String(150))
    description = Column(Text, nullable=False)
    required_skills = Column(Text)
    eligibility = Column(Text)
    location = Column(String(150))
    application_url = Column(String(500))
    active = Column(Boolean, default=True)