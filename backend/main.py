from fastapi import FastAPI

app = FastAPI(
    title="Crochet Gallery API",
    description="API for crochet gallery site.",
    version="0.1.0",
)


@app.get("/health")
def health() -> dict[str, str]:
    """Used to check that the API is running."""
    return {"status": "ok"}