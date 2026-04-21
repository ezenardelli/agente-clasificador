import logging

from langgraph.graph import StateGraph, END

from src.agent.state import ClassifierState
from src.agent.nodes.guardrails import guardrails_input_node, guardrails_output_node
from src.agent.nodes.classify import classify_node
from src.agent.nodes.futbol import futbol_node
from src.agent.nodes.soporte import soporte_node
from src.agent.nodes.faq import faq_node

logger = logging.getLogger(__name__)


def route_after_guardrails(state: ClassifierState) -> str:
    if state.get("category") == "blocked":
        return END
    return "classify"


def route_by_category(state: ClassifierState) -> str:
    category = state.get("category", "")
    if category == "futbol":
        return "futbol"
    elif category == "soporte":
        return "soporte"
    elif category == "faq":
        return "faq"
    return END


def build_graph() -> StateGraph:
    builder = StateGraph(ClassifierState)

    builder.add_node("guardrails_input", guardrails_input_node)
    builder.add_node("classify", classify_node)
    builder.add_node("futbol", futbol_node)
    builder.add_node("soporte", soporte_node)
    builder.add_node("faq", faq_node)
    builder.add_node("guardrails_output", guardrails_output_node)

    builder.set_entry_point("guardrails_input")

    builder.add_conditional_edges(
        "guardrails_input",
        route_after_guardrails,
        {"classify": "classify", END: END},
    )

    builder.add_conditional_edges(
        "classify",
        route_by_category,
        {"futbol": "futbol", "soporte": "soporte", "faq": "faq", END: END},
    )

    builder.add_edge("futbol", "guardrails_output")
    builder.add_edge("soporte", END)
    builder.add_edge("faq", "guardrails_output")
    builder.add_edge("guardrails_output", END)

    return builder.compile()


graph = build_graph()
