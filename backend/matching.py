
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
model = None


def get_model():
    global model

    if model is None:
        print("Loading OpportunityAI semantic model...")
        model = SentenceTransformer(MODEL_NAME)

    return model


def calculate_similarity(student, opportunity):
    student_text = " ".join([
        student.skills or "",
        student.interests or "",
        student.education or ""
    ]).strip()

    opportunity_text = " ".join([
        opportunity.title or "",
        opportunity.description or "",
        opportunity.required_skills or ""
    ]).strip()

    if not student_text or not opportunity_text:
        return 0.0

    ai_model = get_model()

    embeddings = ai_model.encode([
        student_text,
        opportunity_text
    ])

    similarity = cosine_similarity(
        [embeddings[0]],
        [embeddings[1]]
    )[0][0]

    return round(max(0.0, float(similarity)) * 100, 2)


def check_eligibility(student, opportunity):
    education = (student.education or "").lower().strip()
    requirement = (opportunity.eligibility or "").lower().strip()

    if not requirement:
        return {
            "status": "needs_review",
            "reason": "Eligibility requirements are not provided."
        }

    # Check only the education requirements we explicitly understand.
    if "b.tech" in requirement:
        if not education:
            return {
                "status": "needs_review",
                "reason": "Student education information is missing."
            }

        if "b.tech" not in education:
            return {
                "status": "not_eligible",
                "reason": "The listed B.Tech requirement was not matched."
            }

        return {
            "status": "needs_review",
            "reason": "B.Tech requirement matched. Other official criteria still need verification."
        }

    return {
        "status": "needs_review",
        "reason": "The eligibility requirements need manual verification."
    }


def generate_recommendation(student, opportunity):
    score = calculate_similarity(student, opportunity)

    eligibility = check_eligibility(
        student,
        opportunity
    )

    return {
        "opportunity_id": opportunity.id,
        "title": opportunity.title,
        "category": opportunity.category,
        "organization": opportunity.organization,
        "similarity_score": score,
        "eligibility": eligibility,
        "explanation": (
            "This opportunity was compared with the student's "
            "skills, interests and education using semantic similarity. "
            "Eligibility is checked separately."
        )
    }
