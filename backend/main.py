from fastapi import FastAPI, HTTPException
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


@app.get("/works/{work_id}", response_model=Work)
def list_work(work_id: str) -> dict:
    """Return a single crochet project using the project ID"""
    for work in WORKS:
        if work.id == work_id:
            return work
    raise HTTPException(status_code=404, detail=f"Work '{work_id}' not found")
