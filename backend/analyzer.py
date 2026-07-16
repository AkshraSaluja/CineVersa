import re

def calculate_score(content):
    if not isinstance(content, str):
        content = ""
        
    content = content.strip()
    if not content:
        return 0, [
            "Incorporate specific statistical data points to support assertions.",
            "Add a structured FAQ section addressing common search intent queries.",
            "Include formal citations and links to authoritative source domains.",
            "Optimize headings to directly align with user search patterns."
        ]

    suggestions = []
    score_components = 0
    
    # 1. Statistics check: check for digits/percentages/numbers (e.g. 50%, 100, 2026)
    has_stats = bool(re.search(r'\b\d+%?\b', content))
    if has_stats:
        score_components += 25
    else:
        suggestions.append("Incorporate specific statistical data points to support assertions.")
        
    # 2. FAQ check: check for question marks/questions (e.g. "?")
    has_faq = '?' in content
    if has_faq:
        score_components += 25
    else:
        suggestions.append("Add a structured FAQ section addressing common search intent queries.")
        
    # 3. Citations check: check for links/citations (e.g. http://, https://, or bracketed citations like [1], [Source])
    has_citations = bool(re.search(r'https?://[^\s]+|\[\d+\]|\[[A-Za-z]+\]', content))
    if has_citations:
        score_components += 25
    else:
        suggestions.append("Include formal citations and links to authoritative source domains.")
        
    # 4. Headings check: check for Markdown headings (e.g. lines starting with #, ##, etc.)
    has_headings = bool(re.search(r'(?m)^#{1,6}\s+\w+', content))
    if has_headings:
        score_components += 25
    else:
        suggestions.append("Optimize headings to directly align with user search patterns.")

    # Scale score based on word count completion, up to a limit
    # The frontend recommended minimum 50 words.
    words = content.split()
    word_count = len(words)
    
    length_multiplier = min(word_count / 50.0, 1.0)
    
    final_score = int(score_components * length_multiplier)
    final_score = max(0, min(final_score, 100))
    
    return final_score, suggestions