MOVIES = [
    {"title": "Inception", "genre": "sci-fi", "year": 2010, "rating": 8.8, "moods": ["mind-bending", "intense"], "description": "A mind-bending thriller about dreams and reality."},
    {"title": "The Matrix", "genre": "sci-fi", "year": 1999, "rating": 8.7, "moods": ["stylish", "action-packed"], "description": "A cyberpunk classic with action and philosophy."},
    {"title": "Interstellar", "genre": "sci-fi", "year": 2014, "rating": 8.7, "moods": ["emotional", "epic"], "description": "A sweeping space epic about love, time, and survival."},
    {"title": "The Dark Knight", "genre": "action", "year": 2008, "rating": 9.0, "moods": ["dark", "intense"], "description": "A gritty superhero drama with sharp tension and moral conflict."},
    {"title": "Mad Max: Fury Road", "genre": "action", "year": 2015, "rating": 8.1, "moods": ["fast-paced", "adrenaline"], "description": "A high-energy post-apocalyptic chase film."},
    {"title": "The Shawshank Redemption", "genre": "drama", "year": 1994, "rating": 9.3, "moods": ["hopeful", "moving"], "description": "A moving story of hope, friendship, and perseverance."},
    {"title": "Parasite", "genre": "thriller", "year": 2019, "rating": 8.5, "moods": ["dark", "twisty"], "description": "A darkly comic thriller about class and ambition."},
    {"title": "Get Out", "genre": "thriller", "year": 2017, "rating": 7.8, "moods": ["twisty", "thought-provoking"], "description": "A clever horror-thriller with social commentary."},
    {"title": "La La Land", "genre": "romance", "year": 2016, "rating": 8.0, "moods": ["heartfelt", "dreamy"], "description": "A stylish musical about love and ambition."},
    {"title": "The Notebook", "genre": "romance", "year": 2004, "rating": 7.8, "moods": ["heartfelt", "emotional"], "description": "A heartfelt romance with emotional depth."},
    {"title": "Spirited Away", "genre": "animation", "year": 2001, "rating": 8.6, "moods": ["magical", "dreamy"], "description": "A magical animated film with wonder and heart."},
    {"title": "Coco", "genre": "animation", "year": 2017, "rating": 8.4, "moods": ["heartfelt", "joyful"], "description": "A colorful family film about memory and music."},
]


def get_recommendations(genres, moods=None):
    if not genres and not moods:
        return [
            {"title": "The Matrix", "genre": "sci-fi", "year": 1999, "rating": 8.7, "moods": ["stylish", "action-packed"], "description": "A great default pick for a first recommendation."},
            {"title": "The Shawshank Redemption", "genre": "drama", "year": 1994, "rating": 9.3, "moods": ["hopeful", "moving"], "description": "A timeless drama with emotional depth."},
        ]

    scored = []
    for movie in MOVIES:
        score = 0
        if movie["genre"] in genres:
            score += 3
        if genres and movie["genre"] not in genres:
            score -= 1
        if moods:
            matching_moods = sum(1 for mood in moods if mood in movie["moods"])
            score += matching_moods
        scored.append((score, movie))

    scored.sort(key=lambda item: item[0], reverse=True)
    ranked = [movie for _, movie in scored if _ >= 0]

    if not ranked:
        return [
            {"title": "The Matrix", "genre": "sci-fi", "year": 1999, "rating": 8.7, "moods": ["stylish", "action-packed"], "description": "No exact match found, so here is a strong fallback recommendation."}
        ]

    return ranked[:4]