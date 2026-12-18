from backend.database import SessionLocal
from backend.models import Opportunity

demo_opportunities = [
    {
        "title": "Python Software Development Intern",
        "category": "internships",
        "organization": "Demo Tech Academy",
        "description": "Learn Python programming, software development, APIs and database management through a practical internship project.",
        "required_skills": "Python, SQL, FastAPI",
        "eligibility": "Students pursuing B.Tech or related degrees.",
        "location": "Chennai",
        "application_url": "https://example.com/demo-internship"
    },
    {
        "title": "Merit Scholarship for Engineering Students",
        "category": "scholarships",
        "organization": "Demo Education Foundation",
        "description": "Illustrative scholarship opportunity for engineering students with strong academic performance and an interest in technology.",
        "required_skills": "Academic performance, Engineering",
        "eligibility": "Engineering students. Academic and financial criteria require verification.",
        "location": "India",
        "application_url": "https://example.com/demo-scholarship"
    },
    {
        "title": "Machine Learning Training Program",
        "category": "training",
        "organization": "Demo AI Learning Center",
        "description": "Learn machine learning fundamentals, Python, data analysis, model training and artificial intelligence applications.",
        "required_skills": "Python, Mathematics, Data Analysis",
        "eligibility": "Beginners and students interested in AI.",
        "location": "Online",
        "application_url": "https://example.com/demo-training"
    },
    {
        "title": "Junior Python Developer",
        "category": "jobs",
        "organization": "Demo Software Company",
        "description": "Work on Python applications, REST APIs, databases and software development projects with an engineering team.",
        "required_skills": "Python, SQL, REST APIs",
        "eligibility": "Entry-level candidates with relevant programming knowledge.",
        "location": "Chennai",
        "application_url": "https://example.com/demo-job"
    }
]


def seed_opportunities():
    db = SessionLocal()

    try:
        for item in demo_opportunities:
            existing = db.query(Opportunity).filter(
                Opportunity.title == item["title"]
            ).first()

            if not existing:
                db.add(Opportunity(**item))

        db.commit()
        print("Demo opportunities added successfully!")
        print("All four categories are now represented.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_opportunities()