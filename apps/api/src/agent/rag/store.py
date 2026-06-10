import logging

from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings

from src.agent.rag.loader import load_faqs
from src.config.settings import settings

logger = logging.getLogger(__name__)

_vector_store: FAISS | None = None


def _get_embeddings() -> HuggingFaceEmbeddings:
    return HuggingFaceEmbeddings(model_name=settings.embedding_model)


def get_vector_store() -> FAISS:
    global _vector_store

    if _vector_store is not None:
        return _vector_store

    logger.info("Initializing FAISS vector store...")
    docs = load_faqs()

    if not docs:
        raise RuntimeError("No FAQ documents loaded — cannot initialize vector store")

    embeddings = _get_embeddings()
    _vector_store = FAISS.from_documents(docs, embeddings)
    logger.info(f"FAISS store ready with {len(docs)} documents")

    return _vector_store
