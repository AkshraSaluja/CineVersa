# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
from analyzer import calculate_score

app = FastAPI()

# Configure CORS to allow frontend calls
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze")
def analyze(data: dict = None):
    if data is None:
        data = {}

    content = data.get("content", "")

    score, suggestions = calculate_score(content)

    return {
        "score": score,
        "suggestions": suggestions
    }