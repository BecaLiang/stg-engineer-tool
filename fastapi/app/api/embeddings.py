from fastapi import APIRouter, HTTPException
from app.models.schemas import TextInput, EmbeddingResponse, UpdateEmbeddingsResponse, ErrorResponse
from app.services.embedding_service import embedding_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/embeddings", tags=["embeddings"])


@router.post("/embed", response_model=EmbeddingResponse)
async def create_embedding(input_data: TextInput):
    """Generate embedding for the input text"""
    try:
        embedding = embedding_service.create_embedding(input_data.text)
        return EmbeddingResponse(
            embedding=embedding,
            dimensions=len(embedding)
        )
    except Exception as e:
        logger.error(f"Error creating embedding: {e}")
        raise HTTPException(status_code=500, detail=f"Error creating embedding: {str(e)}")


@router.post("/update-embeddings", response_model=UpdateEmbeddingsResponse)
async def update_question_embeddings():
    """Update embeddings for all questions with descriptions"""
    try:
        result = embedding_service.update_question_embeddings()
        
        if "error" in result:
            raise HTTPException(status_code=500, detail=result["error"])
        
        return UpdateEmbeddingsResponse(
            message=result["message"],
            updated_count=result["updated_count"]
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating embeddings: {e}")
        raise HTTPException(status_code=500, detail=f"Error updating embeddings: {str(e)}") 