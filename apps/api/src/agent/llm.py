from langchain_openai import ChatOpenAI
from src.config.settings import settings


def get_llm(temperature: float | None = None) -> ChatOpenAI:
    return ChatOpenAI(
        model=settings.llm_model,
        openai_api_key=settings.openrouter_api_key,
        openai_api_base=settings.openrouter_base_url,
        temperature=temperature if temperature is not None else settings.llm_temperature,
    )
