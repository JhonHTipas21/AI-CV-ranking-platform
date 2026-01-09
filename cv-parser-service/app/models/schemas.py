from typing import List
from pydantic import BaseModel

class AnalyzeRequest(BaseModel):
    text: str

class AnalyzeResponse(BaseModel):
    stack: List[str]
    experienciaTotal: int
    seniority: str
