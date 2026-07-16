import spacy

# Load the English model
nlp = spacy.load("en_core_web_sm")

def extract_entities(text):
    if not text:
        return []

    doc = nlp(text)

    entities = []

    for entity in doc.ents:
        entities.append(entity.text)

    # Remove duplicates while preserving order
    unique_entities = list(dict.fromkeys(entities))

    return unique_entities