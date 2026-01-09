from typing import List
import spacy

nlp = spacy.load("en_core_web_sm")

TECH_STACK_KEYWORDS = {
    "python": ["python", "django", "fastapi", "flask"],
    "javascript": ["javascript", "node", "node.js", "react", "next.js", "vue"],
    "java": ["java", "spring"],
    "dotnet": [".net", "c#", "asp.net"],
    "devops": ["docker", "kubernetes", "k8s", "aws", "azure", "gcp", "ci/cd"],
}

def extract_stack(text: str) -> List[str]:
    text_lower = text.lower()
    stack = []
    for tech, keywords in TECH_STACK_KEYWORDS.items():
        if any(k in text_lower for k in keywords):
            stack.append(tech)
    return stack

def estimate_experience(text: str) -> int:
    doc = nlp(text)
    years = 0
    for ent in doc.ents:
        if ent.label_ == "DATE":
            if any(word in ent.text.lower() for word in ["years", "años", "year"]):
                for token in ent:
                    if token.like_num:
                        try:
                            years = max(years, int(token.text))
                        except ValueError:
                            pass
    lower = text.lower()
    if years == 0:
        if "junior" in lower:
            years = 1
        elif "senior" in lower:
            years = 5
        elif "mid" in lower or "semi-senior" in lower:
            years = 3
    return years

def estimate_seniority(years: int) -> str:
    if years < 2:
        return "junior"
    if years < 5:
        return "mid"
    return "senior"
