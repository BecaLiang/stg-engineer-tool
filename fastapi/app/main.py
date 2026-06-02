from fastapi import FastAPI
from app.core.config import settings
from app.core.logging import setup_logging
from app.core.middleware import setup_middleware
from app.api.embeddings import router as embeddings_router
from app.api.excel import router as excel_router
import logging

# Setup logging first
setup_logging()
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title=settings.app_name,
    description="EQ Management API for handling embeddings and Excel generation",
    version="1.0.0",
    debug=settings.debug
)

# Setup middleware
setup_middleware(app)

# Include routers
app.include_router(embeddings_router)
app.include_router(excel_router)


@app.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "EQ Management API is running", "status": "healthy"}


@app.get("/health")
async def health_check():
    """Detailed health check endpoint"""
    return {
        "status": "healthy",
        "app_name": settings.app_name,
        "debug": settings.debug
    }


# Startup event
@app.on_event("startup")
async def startup_event():
    logger.info(f"Starting {settings.app_name}")
    logger.info(f"Debug mode: {settings.debug}")


# Shutdown event
@app.on_event("shutdown")
async def shutdown_event():
    logger.info(f"Shutting down {settings.app_name}")
    # Close database connection
    from app.database.connection import db
    db.close() 