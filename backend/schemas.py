from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class Work(BaseModel):
    """One crochet project, as sent to and from the API."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)

    id: str
    project_name: str
    project_description: str
    pattern: str | None = None
    images: list[str]
    tools_used: str
    tags: list[str]
