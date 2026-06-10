from pydantic import BaseModel, Field
from typing import Optional


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)


class ChatResponse(BaseModel):
    request_id: str
    response: str
    category: str
    derive: Optional[str] = None
    error: Optional[str] = None
