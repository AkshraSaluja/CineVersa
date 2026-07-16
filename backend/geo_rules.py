def evaluate_geo_rules(content):

    rules = {
        "word_count": 0,
        "paragraphs": 0,
        "average_sentence_length": 0,
        "keyword_density": 0
    }

    words = content.split()
    word_count = len(words)

    # Rule 1
    if word_count >= 300:
        rules["word_count"] = 25

    # Rule 2
    paragraphs = [p for p in content.split("\n\n") if p.strip()]
    if len(paragraphs) >= 3:
        rules["paragraphs"] = 25

    # Rule 3
    sentences = [s for s in content.split(".") if s.strip()]

    if len(sentences) > 0:
        avg = word_count / len(sentences)

        if avg <= 25:
            rules["average_sentence_length"] = 25

    # Rule 4
    if len(words) > 0:

        first = words[0].lower()

        density = words.count(first) / len(words)

        if density <= 0.05:
            rules["keyword_density"] = 25

    return rules