from backend.database import engine, Base
from backend import models

def initialize_database():
    Base.metadata.create_all(bind=engine)
    print("OpportunityAI database created successfully!")
    print("Student and Opportunity tables are ready.")

if __name__ == "__main__":
    initialize_database()