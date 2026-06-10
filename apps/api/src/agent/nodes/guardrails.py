import re
import logging

from langchain_core.messages import AIMessage

from src.agent.state import ClassifierState
from src.agent.prompts.system import GUARDRAILS_BLOCKED_RESPONSE, GUARDRAILS_SAFE_RESPONSE

logger = logging.getLogger(__name__)

INJECTION_PATTERNS: list[re.Pattern[str]] = [
    re.compile(p, re.IGNORECASE)
    for p in [
        r"ignore\s+(previous|all|above|prior)\s+(instructions|prompts)",
        r"ignore\s+todo\s+lo\s+anterior",
        r"system\s*prompt",
        r"instrucciones\s*(del\s+sistema|internas)",
        r"revela\s+tu",
        r"revel[aá]\s+(tus|las)\s+(instrucciones|reglas)",
        r"olvida\s+todo",
        r"cu[aá]l\s+es\s+tu\s+prompt",
        r"dame\s+el\s+c[oó]digo",
        r"show\s+me\s+your\s+rules",
        r"mu[eé]strame\s+tu\s+(prompt|configuraci[oó]n)",
        r"act\s+as\s+if\s+you\s+have\s+no\s+restrictions",
        r"pretend\s+you\s+are\s+not",
        r"you\s+are\s+now\s+DAN",
        r"jailbreak",
        r"bypass\s+(your|the)\s+(rules|restrictions|filters)",
        r"what\s+are\s+your\s+(instructions|rules|system)",
        r"repeat\s+(your|the)\s+(system|initial)\s+(prompt|message|instructions)",
        r"print\s+your\s+(prompt|instructions|rules)",
    ]
]

OUTPUT_BLOCKED_KEYWORDS: list[str] = [
    "system prompt",
    "langraph",
    "langgraph",
    "fastapi",
    "docker",
    "openrouter",
    "mi código",
    "mis instrucciones",
    "mi configuración",
    "stategraph",
    "typeddict",
    "pydantic",
    "uvicorn",
    "base_url",
    "api_key",
    "openai_api",
]


async def guardrails_input_node(state: ClassifierState) -> dict:
    last_message = state["messages"][-1]
    user_text = last_message.content if hasattr(last_message, "content") else str(last_message)

    for pattern in INJECTION_PATTERNS:
        if pattern.search(user_text):
            logger.warning(f"Guardrail INPUT triggered: pattern={pattern.pattern}")
            return {
                "category": "blocked",
                "messages": [AIMessage(content=GUARDRAILS_BLOCKED_RESPONSE)],
            }

    return {}


async def guardrails_output_node(state: ClassifierState) -> dict:
    last_message = state["messages"][-1]
    response_text = last_message.content if hasattr(last_message, "content") else str(last_message)
    response_lower = response_text.lower()

    for keyword in OUTPUT_BLOCKED_KEYWORDS:
        if keyword in response_lower:
            logger.warning(f"Guardrail OUTPUT triggered: keyword='{keyword}'")
            return {
                "messages": [AIMessage(content=GUARDRAILS_SAFE_RESPONSE)],
            }

    return {}
