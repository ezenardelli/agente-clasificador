from typing import Annotated, Optional

from typing_extensions import TypedDict
from langgraph.graph.message import add_messages


class ClassifierState(TypedDict):
    messages: Annotated[list, add_messages]
    category: str
    derive: Optional[str]
    context: Optional[str]
    error: Optional[str]
