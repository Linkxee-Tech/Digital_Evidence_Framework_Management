from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.core.config import settings
from app.core.database import create_tables
from app.api.router import api_router
from app.services.initial_data import create_initial_data
import logging
import os
import asyncio

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Define structured folders
BASE_DIR = "./data"
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
REPORTS_DIR = os.path.join(BASE_DIR, "reports")
LOGS_DIR = os.path.join(BASE_DIR, "logs")

# Ensure folders exist
for folder in [UPLOAD_DIR, REPORTS_DIR, LOGS_DIR]:
    os.makedirs(folder, exist_ok=True)

# Create FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="A comprehensive backend system for managing digital forensic evidence, chain of custody, and case management.",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(api_router, prefix="/api/v1")


@app.on_event("startup")
async def startup_event():
    """Initialize the application asynchronously."""
    logger.info("Starting Digital Evidence Framework Management (DEFM) Backend")

    # Create database tables asynchronously if needed
    loop = asyncio.get_event_loop()
    await loop.run_in_executor(None, create_tables)
    logger.info("Database tables created/verified")

    # Create initial data asynchronously if needed
    await loop.run_in_executor(None, create_initial_data)
    logger.info("Initial data created/verified")

    logger.info(f"Application started successfully on {settings.APP_NAME} v{settings.APP_VERSION}")
    logger.info(f"Upload directory: {UPLOAD_DIR}")
    logger.info(f"Reports directory: {REPORTS_DIR}")
    logger.info(f"Logs directory: {LOGS_DIR}")


@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on application shutdown."""
    logger.info("Shutting down Digital Evidence Framework Management Backend")


@app.get("/")
async def root():
    return {
        "message": "Welcome to Digital Evidence Framework Management (DEFM) API",
        "version": settings.APP_VERSION,
        "docs": "/docs",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": "2024-12-23T13:36:00Z",
        "version": settings.APP_VERSION
    }


@app.get("/cases")
async def get_cases():
    # Example response; replace with actual DB call
    return [{"id": 1, "title": "Case 1"}]


@app.exception_handler(404)
async def not_found_handler(request, exc):
    return JSONResponse(
        status_code=404,
        content={"detail": "Endpoint not found"}
    )


@app.exception_handler(500)
async def internal_error_handler(request, exc):
    logger.error(f"Internal server error: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )
