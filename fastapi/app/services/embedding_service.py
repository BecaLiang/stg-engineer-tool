from sentence_transformers import SentenceTransformer
from app.database.connection import get_db_cursor
from typing import List
import logging

logger = logging.getLogger(__name__)


class EmbeddingService:
    def __init__(self):
        self.model = SentenceTransformer('all-mpnet-base-v2')
        logger.info("Sentence transformer model loaded")
    
    def create_embedding(self, text: str) -> List[float]:
        """Generate embedding for the input text"""
        try:
            embedding = self.model.encode(text)
            return embedding.tolist()
        except Exception as e:
            logger.error(f"Error creating embedding: {e}")
            raise
    
    def update_question_embeddings(self) -> dict:
        """Update embeddings for all questions with descriptions"""
        try:
            with get_db_cursor() as cursor:
                # Get all questions with descriptions that don't have embeddings
                cursor.execute("""
                    SELECT id, description 
                    FROM "Question" 
                    WHERE description IS NOT NULL 
                    AND description != ''
                    AND "descriptionEmbedding" IS NULL
                """)
                
                questions = cursor.fetchall()
                updated_count = 0
                
                for question in questions:
                    question_id = question['id']
                    description = question['description']
                    
                    # Generate embedding for the description
                    embedding = self.create_embedding(description)
                    
                    # Update the question with the embedding
                    cursor.execute("""
                        UPDATE "Question" 
                        SET "descriptionEmbedding" = %s 
                        WHERE id = %s
                    """, (embedding, question_id))
                    
                    updated_count += 1
                
                return {
                    "message": f"Successfully updated embeddings for {updated_count} questions",
                    "updated_count": updated_count
                }
                
        except Exception as e:
            logger.error(f"Failed to update embeddings: {e}")
            return {
                "error": f"Failed to update embeddings: {str(e)}"
            }


# Global embedding service instance
embedding_service = EmbeddingService() 