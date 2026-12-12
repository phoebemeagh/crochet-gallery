from typing import Annotated

from fastapi import FastAPI, HTTPException, Query
from filtering_works import get_filtered_projects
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


@app.get("/works")
def list_works(
    tag: Annotated[
        list[str] | None,
        Query(
            description="Optional tag filters passed as repeated query parameters (?tag=a&tag=b). A project must include ALL specified tags.",
            examples=[["paid", "amigurumi"]],
        ),
    ] = None,
) -> list[Work]:
    """Return crochet projects, optionally filtered by one or more tags."""
    if tag is None:
        return WORKS
    else:
        return get_filtered_projects(WORKS, tag)


@app.get("/works/{work_id}", response_model=Work)
def list_work(work_id: str) -> dict:
    """Return a single crochet project using the project ID"""
    for work in WORKS:
        if work.id == work_id:
            return work
    raise HTTPException(status_code=404, detail=f"Work '{work_id}' not found")
