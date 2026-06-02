from pydantic import BaseModel
from typing import List, Optional


class TextInput(BaseModel):
    text: str


class ExcelGenerationRequest(BaseModel):
    customer_engineering_approval_id: str


class PopulateResponse(BaseModel):
    eq_id: str
    message: str
    template_type: str
    questions_count: int


class EmbeddingResponse(BaseModel):
    embedding: List[float]
    dimensions: int


class UpdateEmbeddingsResponse(BaseModel):
    message: str
    updated_count: int


class ErrorResponse(BaseModel):
    error: str 