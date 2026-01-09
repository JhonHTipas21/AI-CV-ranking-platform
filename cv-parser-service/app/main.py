from fastapi import FastAPI
from app.api.router import router as api_router
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    description="""
Microservicio de análisis de CV para reclutadores.

- Detecta el stack tecnológico del candidato.
- Estima años de experiencia.
- Calcula nivel de seniority (junior, mid, senior).
""",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    swagger_ui_parameters={
        "docExpansion": "none",
        "defaultModelsExpandDepth": -1
    }
)

app.include_router(api_router, prefix="/api", tags=["CV Parser"])
