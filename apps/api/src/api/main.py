import logging
import uuid
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from langchain_core.messages import HumanMessage

from src.agent.graph import graph
from src.api.schemas import ChatRequest, ChatResponse
from src.config.settings import settings

logging.basicConfig(
    level=getattr(logging, settings.log_level.upper(), logging.INFO),
    format="%(asctime)s [%(name)s] %(levelname)s: %(message)s",
)
logger = logging.getLogger(__name__)

STATIC_DIR = Path(__file__).resolve().parent.parent / "static"


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"Starting {settings.app_name}")
    logger.info("Pre-loading FAISS vector store...")
    from src.agent.rag.store import get_vector_store
    get_vector_store()
    logger.info("Vector store ready")
    yield
    logger.info(f"Shutting down {settings.app_name}")


app = FastAPI(title=settings.app_name, lifespan=lifespan)

cors_origins = settings.cors_origins.split(",") if settings.cors_origins != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health() -> dict:
    checks = {
        "status": "ok",
        "version": settings.app_version,
        "checks": {
            "vector_store": False,
            "llm_configured": False,
        }
    }

    # Check FAISS
    try:
        from src.agent.rag.store import get_vector_store
        store = get_vector_store()
        checks["checks"]["vector_store"] = store is not None
    except Exception:
        checks["status"] = "degraded"

    # Check LLM config (no call, solo verificar que hay key)
    checks["checks"]["llm_configured"] = bool(settings.openrouter_api_key)
    if not checks["checks"]["llm_configured"]:
        checks["status"] = "degraded"

    return checks


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    request_id = str(uuid.uuid4())
    logger.info(f"[{request_id}] Chat request: {request.message[:80]}...")

    try:
        initial_state = {
            "messages": [HumanMessage(content=request.message)],
            "category": "",
            "derive": None,
            "context": None,
            "error": None,
        }

        result = await graph.ainvoke(initial_state)

        last_ai_message = ""
        for msg in reversed(result["messages"]):
            if hasattr(msg, "type") and msg.type == "ai":
                last_ai_message = msg.content
                break
            elif hasattr(msg, "role") and msg.role == "assistant":
                last_ai_message = msg.content
                break

        return ChatResponse(
            request_id=request_id,
            response=last_ai_message,
            category=result.get("category", ""),
            derive=result.get("derive"),
            error=result.get("error"),
        )
    except Exception as e:
        logger.error(f"[{request_id}] Unhandled error: {e}")
        raise HTTPException(status_code=500, detail="Error interno del servidor")


app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/")
async def root() -> FileResponse:
    return FileResponse(str(STATIC_DIR / "index.html"))
