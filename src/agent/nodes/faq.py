import logging

from langchain_core.messages import AIMessage

from src.agent.state import ClassifierState
from src.agent.prompts.system import FAQ_SYSTEM_PROMPT
from src.agent.rag.store import get_vector_store
from src.agent.llm import get_llm
from src.config.settings import settings

logger = logging.getLogger(__name__)


async def faq_node(state: ClassifierState) -> dict:
    try:
        llm = get_llm()

        last_user_msg = state["messages"][-1]
        user_text = last_user_msg.content if hasattr(last_user_msg, "content") else str(last_user_msg)

        logger.info(f"FAQ node processing: {user_text[:80]}...")

        store = get_vector_store()
        docs = store.similarity_search(user_text, k=settings.faiss_search_k)
        context = "\n\n".join(doc.page_content for doc in docs)

        system_prompt = FAQ_SYSTEM_PROMPT.format(context=context)

        response = await llm.ainvoke([
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_text},
        ])

        return {
            "context": context,
            "messages": [AIMessage(content=response.content)],
        }
    except Exception as e:
        logger.error(f"FAQ node failed: {e}")
        return {
            "error": f"Error en nodo FAQ: {str(e)}",
            "messages": [AIMessage(content="Hubo un error al buscar en las preguntas frecuentes. Por favor intentá de nuevo.")],
        }
