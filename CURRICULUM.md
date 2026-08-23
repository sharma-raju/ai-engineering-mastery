# Detailed Curriculum & Andrew Ng AI Engineering Notes

## 🧠 Core Principles from Andrew Ng

### 1. Loop Engineering (The 3 Agentic Loops)
- **Agentic Coding Loop**: An AI agent writes code, runs evals/tests, catches errors, and iterates automatically without needing human intervention.
- **Developer Feedback Loop**: The human developer inspects agent progress every 15-60 minutes, steers feature specifications, and makes high-level UX/UI product decisions.
- **External Feedback Loop**: Gathering user analytics, customer feedback, and A/B test results to evolve product vision.

### 2. The Human Context Advantage
> *"So long as the human knows something the AI does not, human-in-the-loop is needed to inject that knowledge into the system."*
- AI handles speed and execution.
- Humans handle empathy, domain taste, ethics, and strategic direction.

### 3. Spec-Driven Development
- Writing clear, machine-readable specifications before generating code.
- Preventing "vibe coding" errors by locking in data schemas, edge cases, and eval criteria.

---

## 🔬 Hands-on Learning Path

### Phase 1: Foundations (Week 1)
- Tokenization, temperature, system vs user prompts.
- Enforcing structured JSON responses from LLMs.

### Phase 2: RAG & Knowledge Retrieval (Week 2)
- Vector space & high-dimensional embeddings.
- Cosine similarity, chunking strategies, and hybrid vector/keyword search.

### Phase 3: Agentic Workflows & Multi-Agent Swarms (Week 3)
- Tool calling (giving LLMs access to APIs, databases, terminal commands).
- Building supervisor-worker agent loops.
- Memory management (short-term context vs persistent vector memory).

### Phase 4: Evals & Human-in-the-Loop Security (Week 4)
- LLM-as-a-Judge evaluations.
- Guardrails, safety gates, and human approval loops.
