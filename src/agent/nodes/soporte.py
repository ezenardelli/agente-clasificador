import logging

from langchain_core.messages import AIMessage

from src.agent.state import ClassifierState

logger = logging.getLogger(__name__)

SOPORTE_MESSAGE = (
    "Tu consulta será derivada a un agente de soporte técnico. "
    "Un representante te contactará pronto."
)


async def soporte_node(state: ClassifierState) -> dict:
    logger.info("Soporte node: derivando a humano")
    return {
        "derive": "human",
        "messages": [AIMessage(content=SOPORTE_MESSAGE)],
    }
