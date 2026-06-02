from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    # Database
    database_url: str
    
    # AWS S3
    aws_s3_access_key: str
    aws_s3_secret_key: str
    aws_s3_region: str
    aws_s3_bucket: str
    
    # CORS
    allowed_origins: str = "http://localhost:3000,http://localhost:3001"
    
    # App
    app_name: str = "EQ Management API"
    debug: bool = False
    
    @property
    def cors_origins(self) -> List[str]:
        """Parse CORS origins from comma-separated string"""
        origins = self.allowed_origins.split(',') if self.allowed_origins else []
        return [origin.strip() for origin in origins if origin.strip()]
    
    model_config = {
        "env_file": ".env",
        "case_sensitive": False,
        "extra": "ignore"  # Allow extra fields in environment
    }


# Global settings instance
settings = Settings() 