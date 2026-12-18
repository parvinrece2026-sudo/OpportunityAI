# OpportunityAI



**AI-Powered Opportunity Discovery and Eligibility Intelligence Platform**



OpportunityAI is a hackathon prototype that helps students discover relevant internships, scholarships, training programs, and entry-level jobs in one place.



## Problem



Students often search multiple websites to find opportunities. Information is scattered, and it can be difficult to identify opportunities matching their skills and interests.



## Our Solution



OpportunityAI provides a unified platform where students can create one profile and receive recommendations across four categories:



- Internships

- Scholarships

- Training programs

- Entry-level jobs



## Key Features



- Student registration

- Unified opportunity discovery

- Four opportunity categories

- AI-powered semantic matching

- Eligibility review

- Opportunity descriptions and required skills

- Individual opportunity detail pages



## Technology Stack



### Frontend

- React

- Vite

- Tailwind CSS

- Axios



### Backend

- Python

- FastAPI

- SQLAlchemy

- SQLite



### AI

- Sentence Transformers

- all-MiniLM-L6-v2

- Scikit-learn

- Cosine Similarity



## How AI Matching Works



The platform compares student profile information with opportunity descriptions using text embeddings and cosine similarity.



The similarity score indicates textual relevance. It is not a probability of selection or a guarantee of eligibility.



Eligibility is checked separately. Requirements that cannot be confidently verified may be marked for manual review.



## Project Structure



- `backend/` - FastAPI backend and AI matching

- `frontend/` - React application

- `data/` - Project data

- `docs/` - Documentation



## Run Locally



### Backend



From the project root, run:



```powershell

.\\.venv\\Scripts\\python.exe -m pip install -r backend\\requirements.txt

.\\.venv\\Scripts\\python.exe -m uvicorn backend.main:app --reload

```



Backend: http://127.0.0.1:8000



API documentation: http://127.0.0.1:8000/docs



### Frontend



Open another terminal:



```powershell

cd frontend

npm.cmd install

npm.cmd run dev

```



Frontend: http://localhost:5173



## Current Prototype Status



The application has been tested locally for student registration, opportunity retrieval, category filtering, AI similarity recommendations, and opportunity detail pages.



The current listings use fictional demonstration organizations and placeholder application links. They are not verified live opportunities.



## Future Enhancements



- Organization portal

- Verified opportunity data sources

- Improved eligibility verification

- Application tracking

- Explainable recommendations

- Privacy and fairness evaluation

- Public deployment



## Responsible AI



OpportunityAI is a decision-support prototype. AI recommendations do not replace human judgment or final selection decisions.



Student information should be handled with appropriate privacy and security safeguards.



## Project Stage



Hackathon prototype - under active development.


