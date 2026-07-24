import re

try:
    import spacy
except ImportError:  # pragma: no cover - dependency may be missing
    spacy = None

_nlp = None


def _load_nlp():
    global _nlp
    if _nlp is not None:
        return _nlp
    if spacy is None:
        return None

    try:
        _nlp = spacy.load("en_core_web_sm")
    except OSError:
        _nlp = None

    return _nlp


def extract_entities(text):
    if not text:
        return []

    nlp = _load_nlp()
    if nlp is None:
        return list(dict.fromkeys(re.findall(r"\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b", text)))

    doc = nlp(text)
    entities = [entity.text for entity in doc.ents]
    return list(dict.fromkeys(entities))