import os
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from backend.database import Base, engine, get_db
from backend import models, schemas
from backend.matching import generate_recommendation
from backend.seed_data import seed_opportunities
Base.metadata.create_all(bind=engine)
seed_opportunities()

app = FastAPI(
    title="OpportunityAI",
    description="Discover internships, scholarships, training and jobs.",
    version="1.0.0"
)

allowed_origins = ["http://localhost:5173"]

frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    allowed_origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

VALID_CATEGORIES = {
    "internships",
    "scholarships",
    "training",
    "jobs"
}


@app.get("/")
def home():
    return {
        "project": "OpportunityAI",
        "message": "Backend is running successfully!",
        "categories": sorted(VALID_CATEGORIES)
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/students")
def create_student(
    student: schemas.StudentCreate,
    db: Session = Depends(get_db)
):
    existing = db.query(models.Student).filter(
        models.Student.email == student.email
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="This email is already registered."
        )

    new_student = models.Student(**student.model_dump())
    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return {
        "message": "Student profile created successfully!",
        "student_id": new_student.id,
        "name": new_student.name
    }


@app.get("/students")
def get_students(db: Session = Depends(get_db)):
    return db.query(models.Student).all()


@app.post("/opportunities")
def create_opportunity(
    opportunity: schemas.OpportunityCreate,
    db: Session = Depends(get_db)
):
    category = opportunity.category.strip().lower()

    if category not in VALID_CATEGORIES:
        raise HTTPException(
            status_code=400,
            detail="Category must be internships, scholarships, training or jobs."
        )

    data = opportunity.model_dump()
    data["category"] = category

    new_opportunity = models.Opportunity(**data)
    db.add(new_opportunity)
    db.commit()
    db.refresh(new_opportunity)

    return {
        "message": "Opportunity added successfully!",
        "opportunity_id": new_opportunity.id,
        "title": new_opportunity.title
    }


@app.get("/opportunities")
def get_opportunities(
    category: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Opportunity).filter(
        models.Opportunity.active == True
    )

    if category:
        category = category.strip().lower()

        if category not in VALID_CATEGORIES:
            raise HTTPException(
                status_code=400,
                detail="Invalid opportunity category."
            )

        query = query.filter(
            models.Opportunity.category == category
        )

    return query.all()


@app.get("/recommendations/{student_id}")
def get_recommendations(
    student_id: int,
    db: Session = Depends(get_db)
):
    student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found."
        )

    opportunities = db.query(models.Opportunity).filter(
        models.Opportunity.active == True
    ).all()

    recommendations = []

    for opportunity in opportunities:
        result = generate_recommendation(student, opportunity)
        recommendations.append(result)

    recommendations.sort(
        key=lambda item: item["similarity_score"],
        reverse=True
    )

    return {
        "student_id": student.id,
        "student_name": student.name,
        "total_opportunities": len(recommendations),
        "recommendations": recommendations
    }