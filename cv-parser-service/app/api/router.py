from fastapi import APIRouter
from app.models.schemas import AnalyzeRequest, AnalyzeResponse
from app.services.parser_service import (
    extract_stack,
    estimate_experience,
    estimate_seniority,
)

router = APIRouter()

@router.post("/analyze", response_model=AnalyzeResponse, summary="Analizar CV de candidato")
def analyze_cv(req: AnalyzeRequest):
    """
    Recibe el texto completo de un CV y devuelve:
    - stack tecnológico principal.
    - años de experiencia estimados.
    - nivel de seniority.
    """
    stack = extract_stack(req.text)
    years = estimate_experience(req.text)
    seniority = estimate_seniority(years)
    return AnalyzeResponse(
        stack=stack,
        experienciaTotal=years,
        seniority=seniority,
    )
