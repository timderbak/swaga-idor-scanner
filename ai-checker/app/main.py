"""AI watch authenticity checker — skeleton service.

This is a placeholder. In Foundation phase Dev3 wraps the existing
Telegram-bot algorithm here. For now it returns a stub verdict so
the main backend can integrate against a stable contract.
"""

from typing import Literal

from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel, Field

app = FastAPI(title="ai-checker", version="0.0.1-stub")


class CheckResponse(BaseModel):
    verdict: Literal["ok", "suspicious", "rejected", "error"] = "ok"
    confidence: float = Field(0.95, ge=0.0, le=1.0)
    brand_guess: str | None = None
    model_guess: str | None = None
    raw: dict = Field(default_factory=dict)


@app.get("/health")
async def health() -> dict:
    return {"status": "ok", "stub": True}


@app.post("/check", response_model=CheckResponse)
async def check(photo: UploadFile = File(...)) -> CheckResponse:
    # Stub: read bytes so upload works end-to-end, but ignore content.
    _ = await photo.read()
    return CheckResponse(
        verdict="ok",
        confidence=0.95,
        brand_guess=None,
        model_guess=None,
        raw={"stub": True, "filename": photo.filename},
    )
