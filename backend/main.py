# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
from recommender import get_recommendations

app = FastAPI(title="CineVersa Recommender", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "cineversa-recommender"}


@app.post("/recommend")
def recommend(data: dict | None = None):
    if not isinstance(data, dict):
        data = {}

    genres = data.get("genres", [])
    if not isinstance(genres, list):
        genres = [str(genres)] if genres else []

    moods = data.get("moods", [])
    if not isinstance(moods, list):
        moods = [str(moods)] if moods else []

    genres = [genre.strip().lower() for genre in genres if str(genre).strip()]
    moods = [mood.strip().lower() for mood in moods if str(mood).strip()]

    return {"movies": get_recommendations(genres, moods)}