import logging
from typing import Literal

from langchain_core.messages import AIMessage
from pydantic import BaseModel, Field

from src.agent.state import ClassifierState
from src.agent.prompts.system import CLASSIFY_SYSTEM_PROMPT
from src.agent.llm import get_llm

logger = logging.getLogger(__name__)


class ClassificationResult(BaseModel):
    category: Literal["futbol", "soporte", "faq"] = Field(
        description="Categoría del mensaje: futbol, soporte o faq"
    )


async def classify_node(state: ClassifierState) -> dict:
    try:
        llm = get_llm(temperature=0).with_structured_output(ClassificationResult)

        last_message = state["messages"][-1]
        user_text = last_message.content if hasattr(last_message, "content") else str(last_message)

        logger.info(f"Classifying message: {user_text[:80]}...")

        result = await llm.ainvoke([
            {"role": "system", "content": CLASSIFY_SYSTEM_PROMPT},
            {"role": "user", "content": user_text},
        ])

        logger.info(f"Classification result: {result.category}")
        return {"category": result.category}
    except Exception as e:
        logger.error(f"Classification failed: {e}")
        return {
            "category": "",
            "error": f"Error en clasificación: {str(e)}",
            "messages": [AIMessage(content="Hubo un error al procesar tu mensaje. Por favor intentá de nuevo.")],
        }
