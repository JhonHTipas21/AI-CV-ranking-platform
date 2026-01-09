from pydantic import BaseModel

class Settings(BaseModel):
  app_name: str = "CV Parser IA – Plataforma de Vacantes"

settings = Settings()
