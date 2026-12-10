from fastapi import FastAPI
from schemas import Work

from data import WORKS

app = FastAPI(
    title="Crochet Gallery API",
    description="API for crochet gallery site.",
    version="0.1.0",
)


@app.get("/health")
def health() -> dict[str, str]:
    """Used to check that the API is running."""
    return {"status": "ok"}


@app.get("/works", response_model=list[Work])
def list_works() -> list[Work]:
    """Return every crochet project."""
    return WORKS
