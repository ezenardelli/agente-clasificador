from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # LLM
    openrouter_api_key: str = ""
    llm_model: str = "openai/gpt-5.4-nano"
    llm_temperature: float = 0.3
    openrouter_base_url: str = "https://openrouter.ai/api/v1"

    # Embeddings
    embedding_model: str = "all-MiniLM-L6-v2"

    # RAG
    faiss_search_k: int = 3

    # App
    app_name: str = "rappi-classifier"
    app_version: str = "0.1.0"
    app_port: int = 8000
    app_host: str = "0.0.0.0"
    log_level: str = "INFO"
    debug: bool = False

    # CORS
    cors_origins: str = "*"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
