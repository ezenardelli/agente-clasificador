import logging

from langchain_core.messages import AIMessage

from src.agent.state import ClassifierState
from src.agent.prompts.system import FUTBOL_SYSTEM_PROMPT
from src.agent.llm import get_llm

logger = logging.getLogger(__name__)


async def futbol_node(state: ClassifierState) -> dict:
    try:
        llm = get_llm()

        last_user_msg = state["messages"][-1]
        user_text = last_user_msg.content if hasattr(last_user_msg, "content") else str(last_user_msg)

        logger.info(f"Futbol node processing: {user_text[:80]}...")

        response = await llm.ainvoke([
            {"role": "system", "content": FUTBOL_SYSTEM_PROMPT},
            {"role": "user", "content": user_text},
        ])

        return {"messages": [AIMessage(content=response.content)]}
    except Exception as e:
        logger.error(f"Futbol node failed: {e}")
        return {
            "error": f"Error en nodo fútbol: {str(e)}",
            "messages": [AIMessage(content="Hubo un error al procesar tu consulta de fútbol. Por favor intentá de nuevo.")],
        }
