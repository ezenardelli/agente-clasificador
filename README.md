# RappiExpress Classifier

Clasificador de mensajes MVP con LangGraph — Workflow determinístico con routing condicional.

## Setup rápido

1. **Cloná el repo y copiá el .env:**
   ```bash
   cp .env.example .env
   ```

2. **Agregá tu API key de OpenRouter** en `.env`:
   ```
   OPENROUTER_API_KEY=sk-or-v1-tu-key-aqui
   ```

3. **Levantá con Docker:**
   ```bash
   docker compose up --build
   ```

4. **Abrí el playground:** [http://localhost:8000](http://localhost:8000)

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Chat playground |
| GET | `/health` | Health check |
| POST | `/chat` | Enviar mensaje al clasificador |

### Ejemplo POST /chat

```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "¿Quién ganó el último mundial?"}'
```

Respuesta:
```json
{
  "response": "...",
  "category": "futbol",
  "derive": null
}
```

## Categorías

- **futbol** — Preguntas sobre fútbol → respuesta de experto
- **soporte** — Problemas técnicos → deriva a humano
- **faq** — Preguntas del servicio → RAG sobre FAQs

## Arquitectura

```
START → guardrails_input → classify → [routing]
                                        ├── futbol  → guardrails_output → END
                                        ├── soporte → END
                                        └── faq     → guardrails_output → END
```

## Stack

- LangGraph (Workflow pattern)
- FastAPI + Pydantic
- OpenRouter (openai/gpt-5.4-nano)
- FAISS + sentence-transformers (RAG local)
- Docker
