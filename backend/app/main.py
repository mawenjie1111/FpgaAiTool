from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api import drafts_router
from .config import DEFAULT_FRONTEND_ORIGINS
from .schemas import HealthResponse

app = FastAPI(title="FPGA Requirement Backend", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=DEFAULT_FRONTEND_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", response_model=HealthResponse, tags=["health"])
def health() -> HealthResponse:
    return HealthResponse()


app.include_router(drafts_router)
