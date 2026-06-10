import logging
from pathlib import Path

from langchain_core.documents import Document

logger = logging.getLogger(__name__)

FAQ_FILE_PATH = Path(__file__).resolve().parent.parent.parent / "data" / "faqs.md"


def load_faqs(file_path: Path | None = None) -> list[Document]:
    path = file_path or FAQ_FILE_PATH

    if not path.exists():
        logger.error(f"FAQ file not found: {path}")
        return []

    text = path.read_text(encoding="utf-8")
    sections = _split_by_sections(text)

    logger.info(f"Loaded {len(sections)} FAQ sections from {path}")
    return sections


def _split_by_sections(text: str) -> list[Document]:
    docs: list[Document] = []
    current_title = ""
    current_content: list[str] = []

    for line in text.split("\n"):
        if line.startswith("## "):
            if current_title and current_content:
                docs.append(Document(
                    page_content=f"{current_title}\n{''.join(current_content).strip()}",
                    metadata={"source": "faqs.md", "section": current_title},
                ))
            current_title = line.strip()
            current_content = []
        else:
            current_content.append(line + "\n")

    if current_title and current_content:
        docs.append(Document(
            page_content=f"{current_title}\n{''.join(current_content).strip()}",
            metadata={"source": "faqs.md", "section": current_title},
        ))

    return docs
