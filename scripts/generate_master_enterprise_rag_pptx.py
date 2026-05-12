#!/usr/bin/env python3
"""
Generates Enterprise RAG ServiceNow master deck (22 slides).
Premium LIGHT theme. Run from repo root: .venv/bin/python scripts/generate_master_enterprise_rag_pptx.py
"""
from __future__ import annotations

from pathlib import Path

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

# --- Theme (premium light) ---
WHITE = RGBColor(255, 255, 255)
SURFACE = RGBColor(248, 250, 252)
INK = RGBColor(15, 23, 42)
MUTED = RGBColor(100, 116, 139)
CYAN = RGBColor(6, 182, 212)
BLUE = RGBColor(59, 130, 246)
LINE = RGBColor(226, 232, 240)


def _font(run, size: int, bold: bool = False, color: RGBColor = INK, name: str = "Inter"):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color


def slide_bg(slide, prs: Presentation):
    r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
    r.fill.solid()
    r.fill.fore_color.rgb = SURFACE
    r.line.fill.background()
    # subtle top gradient strip
    g = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, Inches(3.2))
    g.fill.solid()
    g.fill.fore_color.rgb = RGBColor(236, 254, 255)
    g.line.fill.background()


def header_bar(slide, prs: Presentation, title: str, subtitle: str | None = None):
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, Inches(0.62))
    bar.fill.solid()
    bar.fill.fore_color.rgb = WHITE
    bar.line.color.rgb = LINE
    tx = slide.shapes.add_textbox(Inches(0.55), Inches(0.12), prs.slide_width - Inches(1.1), Inches(0.45))
    tf = tx.text_frame
    tf.clear()
    p = tf.paragraphs[0]
    r = p.add_run()
    r.text = title
    _font(r, 22, True, INK)
    if subtitle:
        p2 = tf.add_paragraph()
        r2 = p2.add_run()
        r2.text = subtitle
        _font(r2, 11, False, MUTED)


def body_box(slide, prs, left, top, width, height, title: str, bullets: list[str], accent: RGBColor = CYAN):
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    box.fill.solid()
    box.fill.fore_color.rgb = WHITE
    box.line.color.rgb = LINE
    strip = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, Inches(0.06), height)
    strip.fill.solid()
    strip.fill.fore_color.rgb = accent
    strip.line.fill.background()
    tx = slide.shapes.add_textbox(left + Inches(0.2), top + Inches(0.14), width - Inches(0.35), height - Inches(0.28))
    tf = tx.text_frame
    tf.word_wrap = True
    tf.clear()
    p = tf.paragraphs[0]
    r = p.add_run()
    r.text = title
    _font(r, 13, True, INK)
    for b in bullets:
        bp = tf.add_paragraph()
        bp.text = b
        bp.level = 0
        bp.font.size = Pt(11)
        bp.font.color.rgb = MUTED
        bp.space_after = Pt(4)


def footer_note(slide, prs, text: str = "Enterprise RAG • ServiceNow • Confidential"):
    tx = slide.shapes.add_textbox(Inches(0.55), prs.slide_height - Inches(0.35), prs.slide_width - Inches(1.1), Inches(0.25))
    tf = tx.text_frame
    tf.clear()
    p = tf.paragraphs[0]
    r = p.add_run()
    r.text = text
    _font(r, 9, False, MUTED)


def notes(slide, text: str):
    slide.notes_slide.notes_text_frame.text = text


def build() -> Presentation:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    # 1 Title
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    tx = s.shapes.add_textbox(Inches(0.7), Inches(1.4), Inches(11.8), Inches(2.2))
    tf = tx.text_frame
    tf.clear()
    p = tf.paragraphs[0]
    r = p.add_run()
    r.text = "Enterprise AI Knowledge Intelligence Platform"
    _font(r, 36, True, INK)
    p2 = tf.add_paragraph()
    r2 = p2.add_run()
    r2.text = "Secure RAG Architecture for ServiceNow"
    _font(r2, 18, False, MUTED)
    tx2 = s.shapes.add_textbox(Inches(0.7), Inches(5.0), Inches(11.5), Inches(1.5))
    tf2 = tx2.text_frame
    tf2.clear()
    for label, val in [("Prepared for", "[Client Name]"), ("Prepared by", "[Your Organization]"), ("Date", "[Date]")]:
        row = tf2.add_paragraph()
        row.text = f"{label}:  {val}"
        row.font.size = Pt(12)
        row.font.color.rgb = MUTED
    notes(s, "Animation: Fade title; subtle motion on background. Use Morph transition to slide 2.")

    # 2 Executive
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Executive summary", "Operational challenges → RAG-powered transformation")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(6.1), Inches(3.2), "Enterprise pain", [
        "Knowledge fragmentation across INC, KB, CMDB, CHG",
        "Slow ticket resolution and repeated discovery",
        "Manual keyword search misses semantic intent",
        "No unified intelligence over ServiceNow data",
    ], RGBColor(244, 63, 94))
    body_box(s, prs, Inches(6.85), Inches(0.95), Inches(6.0), Inches(3.2), "How RAG solves it", [
        "One governed retrieval layer across approved sources",
        "Grounded answers with citations to SN records",
        "Hybrid retrieval for enterprise precision",
        "Foundation for agents and workflow automation",
    ], CYAN)
    body_box(s, prs, Inches(0.55), Inches(4.35), Inches(12.3), Inches(2.45), "Before → After (transformation)", [
        "From searching documents → to asking questions and receiving cited operational answers.",
    ], BLUE)
    footer_note(s, prs)
    notes(s, "Animation: Wipe left-to-right for Before/After columns.")

    # 3 What is RAG
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "What is Retrieval-Augmented Generation?", "LLM reasoning constrained by verified context")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(5.9), Inches(3.4), "Core concepts", [
        "Retrieval: fetch top-K relevant chunks from index",
        "Embeddings: dense vectors capturing semantic meaning",
        "Vector search: nearest neighbors in embedding space",
        "Grounding: only approved context enters the LLM",
        "Reasoning: synthesis, formatting, next-best-action",
    ], CYAN)
    body_box(s, prs, Inches(6.6), Inches(0.95), Inches(6.25), Inches(3.4), "Query → Answer flow", [
        "User Query → Retrieval → Context bundle → LLM → Grounded response",
        "AI memory = your permissioned corpus (not static model weights)",
    ], BLUE)
    body_box(s, prs, Inches(0.55), Inches(4.55), Inches(12.3), Inches(2.25), "Semantic understanding", [
        "Paraphrases and multilingual text map to similar vectors when policy allows.",
    ], RGBColor(99, 102, 241))
    footer_note(s, prs)
    notes(s, "Animation: Sequential reveal of the five pillars.")

    # 4 E2E journey
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "End-to-end system journey", "ServiceNow to grounded answer — full pipeline")
    steps = [
        "ServiceNow",
        "Data sync",
        "Processing",
        "Chunking",
        "Embeddings",
        "Vector DB",
        "Retrieval",
        "Reranker",
        "Prompt",
        "LLM",
        "Answer",
    ]
    x0 = Inches(0.45)
    y = Inches(1.15)
    w = Inches(1.12)
    h = Inches(0.62)
    for i, lab in enumerate(steps):
        bx = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x0 + i * (w + Inches(0.08)), y, w, h)
        bx.fill.solid()
        bx.fill.fore_color.rgb = WHITE
        bx.line.color.rgb = LINE
        tx = s.shapes.add_textbox(x0 + i * (w + Inches(0.08)), y + Inches(0.12), w, h)
        tf = tx.text_frame
        tf.clear()
        p = tf.paragraphs[0]
        r = p.add_run()
        r.text = lab
        _font(r, 9, True, INK)
        p.alignment = PP_ALIGN.CENTER
    body_box(s, prs, Inches(0.55), Inches(2.05), Inches(12.3), Inches(4.75), "Story", [
        "Each stage is observable, tunable, and governed (RBAC before retrieval).",
        "Incremental event-driven sync keeps embeddings fresh without full re-index.",
    ], CYAN)
    footer_note(s, prs)
    notes(s, "Animation: Fly-in each pipeline node with 0.1s stagger.")

    # 5 Ingestion
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "ServiceNow data ingestion", "Sources + sync strategies")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(6.0), Inches(3.0), "Enterprise streams", [
        "Incidents, work notes, KB, CMDB/CIs, change requests",
        "Optional: tasks, catalog, service portal content (policy-governed)",
    ], CYAN)
    body_box(s, prs, Inches(6.75), Inches(0.95), Inches(6.1), Inches(3.0), "Sync modes", [
        "Polling: simple, higher latency",
        "Webhooks / bus events: near real-time triggers",
        "Recommended: event-driven incremental sync (low cost, scalable)",
    ], BLUE)
    body_box(s, prs, Inches(0.55), Inches(4.1), Inches(12.3), Inches(2.7), "Batch vs Event-driven", [
        "Batch: periodic full re-index — higher embedding cost, stale windows",
        "Event-driven: queue + workers — upsert only changed records (recommended)",
    ], RGBColor(16, 185, 129))
    footer_note(s, prs)
    notes(s, "Highlight 'Recommended' row in spoken narrative.")

    # 6 Processing
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Data processing pipeline", "Raw ticket → AI-ready chunks")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "Stages", [
        "Cleaning & normalization (HTML, rich text, attachments policy)",
        "Deduplication across versions and clones",
        "PII / secret masking with allow-listed fields",
        "Metadata extraction: tenant, roles, region, service, timestamps",
        "Semantic enrichment: language, entities, links to parent records",
        "Output: versioned chunks ready for embedding + vector upsert",
    ], CYAN)
    footer_note(s, prs)

    # 7 Chunking
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Chunking strategy", "Quality of chunks = quality of retrieval")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(6.0), Inches(3.1), "Why it matters", [
        "Bad splits separate issue from resolution → weak embeddings",
        "Semantic chunking preserves logical sections (RCA, notes, fix)",
        "Overlap 10–20% for continuity; sizes tuned per artifact type",
    ], CYAN)
    body_box(s, prs, Inches(6.75), Inches(0.95), Inches(6.1), Inches(3.1), "Hierarchical chunking", [
        "Parent: record summary; child: sections for granular retrieval",
        "Improves both recall and explainability for citations",
    ], BLUE)
    body_box(s, prs, Inches(0.55), Inches(4.25), Inches(12.3), Inches(2.55), "Bad vs Good (visual in delivery)", [
        "Presenter: show side-by-side example of split mid-sentence vs preserved narrative.",
    ], MUTED)
    footer_note(s, prs)

    # 8 Embeddings
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Embeddings explained", "From text to semantic vectors")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(6.1), Inches(3.2), "Concept", [
        "Text → high-dimensional vector encoding meaning",
        "Similar intent → closer points in embedding space",
        "Enables semantic retrieval beyond keyword overlap",
    ], CYAN)
    body_box(s, prs, Inches(6.85), Inches(0.95), Inches(6.0), Inches(3.2), "Keyword vs Semantic", [
        "Keyword: exact tokens & SKUs — misses paraphrases",
        "Semantic: meaning match — needs hybrid for rare tokens",
    ], BLUE)
    body_box(s, prs, Inches(0.55), Inches(4.35), Inches(12.3), Inches(2.45), "3D embedding space (schematic)", [
        "Use a rotating 3D scatter in HTML deck; in PPT use iconography + short caption.",
    ], RGBColor(99, 102, 241))
    footer_note(s, prs)

    # 9 Vector DB
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Vector database architecture", "Storage, filters, and nearest-neighbor retrieval")
    for i, (name, desc) in enumerate(
        [
            ("Qdrant", "Filters + hybrid; strong OSS/managed story"),
            ("Pinecone", "Managed SaaS; fast operational start"),
            ("pgvector", "PostgreSQL extension; simpler footprint"),
        ]
    ):
        body_box(s, prs, Inches(0.55 + i * 4.15), Inches(0.95), Inches(3.95), Inches(2.8), name, [desc], CYAN if i == 0 else BLUE if i == 1 else RGBColor(16, 185, 129))
    body_box(s, prs, Inches(0.55), Inches(4.0), Inches(12.3), Inches(2.8), "Scalability", [
        "Partition by tenant/region; replicas for read QPS; HNSW parameters tuned per latency SLO",
    ], INK)
    footer_note(s, prs)

    # 10 Retrieval flow
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Query retrieval flow", "Flagship technical journey")
    flow = [
        "User query",
        "Query understanding",
        "Metadata filtering (RBAC)",
        "Hybrid search",
        "Vector similarity",
        "BM25",
        "Reranker",
        "Context assembly",
        "LLM",
    ]
    x0 = Inches(0.4)
    y = Inches(1.05)
    w = Inches(1.35)
    h = Inches(0.55)
    for i, lab in enumerate(flow):
        bx = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x0 + i * (w + Inches(0.05)), y, w, h)
        bx.fill.solid()
        bx.fill.fore_color.rgb = WHITE
        bx.line.color.rgb = LINE
        tx = s.shapes.add_textbox(x0 + i * (w + Inches(0.05)), y + Inches(0.1), w, h)
        tf = tx.text_frame
        tf.clear()
        p = tf.paragraphs[0]
        r = p.add_run()
        r.text = lab.replace(" ", "\n") if len(lab) > 12 else lab
        _font(r, 8, True, INK)
        p.alignment = PP_ALIGN.CENTER
    body_box(s, prs, Inches(0.55), Inches(1.85), Inches(12.3), Inches(5.35), "Design notes", [
        "Never rely on vector-only retrieval for enterprise precision",
        "Log every hop for audit: query id → doc ids → rerank scores → answer",
    ], CYAN)
    footer_note(s, prs)

    # 11 Hybrid
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Hybrid search", "Why vector-only fails in the enterprise")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(3.95), Inches(2.6), "Keyword", ["Exact matches", "IDs, SKUs, error codes", "Misses paraphrases"], MUTED)
    body_box(s, prs, Inches(4.65), Inches(0.95), Inches(3.95), Inches(2.6), "Vector", ["Semantic recall", "Conceptual similarity", "Can drift on rare tokens"], MUTED)
    body_box(s, prs, Inches(8.75), Inches(0.95), Inches(4.1), Inches(2.6), "Hybrid (recommended)", ["RRF / weighted fusion", "+ metadata filters", "Best enterprise precision"], CYAN)
    body_box(s, prs, Inches(0.55), Inches(3.75), Inches(12.3), Inches(3.45), "Accuracy narrative", [
        "Hybrid + rerank typically yields largest lift vs vector-only baselines in ITSM corpora.",
    ], BLUE)
    footer_note(s, prs)

    # 12 Reranking
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Reranking engine", "Cross-encoder precision before the LLM")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "How it helps", [
        "Re-score top-K candidates with a cross-encoder (query-passage interaction)",
        "Reduces noisy context → fewer tokens → lower cost + higher quality",
        "Pairs well with hybrid retrieval for 'needle in haystack' incidents",
    ], CYAN)
    footer_note(s, prs)

    # 13 Prompting
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Prompt engineering", "Grounding, citations, confidence")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "Enterprise template (summary)", [
        "Answer ONLY from provided context; cite INC/KB identifiers",
        "If insufficient context — say so explicitly (anti-hallucination)",
        "Include calibrated confidence; refuse policy-violating requests",
        "Version prompts in CI; evaluate on golden questions",
    ], CYAN)
    footer_note(s, prs)

    # 14 Security
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Security & compliance", "Enterprise trust architecture")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(6.0), Inches(3.25), "Controls", [
        "RBAC / ABAC; row-level security via metadata filters",
        "Encryption in transit & at rest; tenant isolation",
        "PII masking; prompt injection defenses at gateway",
        "Audit logging for retrieval and generation",
    ], CYAN)
    body_box(s, prs, Inches(6.75), Inches(0.95), Inches(6.1), Inches(3.25), "Compliance mapping (typical)", [
        "SOC 2: access controls, logging, change management",
        "GDPR: data minimization, retention, DSR workflows",
        "HIPAA-ready: PHI segmentation & BAA-aligned hosting (if applicable)",
        "ISO 27001: ISMS alignment for controls evidence",
    ], BLUE)
    body_box(s, prs, Inches(0.55), Inches(4.4), Inches(12.3), Inches(2.45), "Zero trust posture", [
        "Least privilege end-to-end; secrets in KMS; continuous monitoring",
    ], RGBColor(99, 102, 241))
    footer_note(s, prs)

    # 15 Leakage prevention
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "How data leakage is prevented", "Security BEFORE the LLM")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "Flow", [
        "User identity → mapped ACL scopes (roles, groups, region, service)",
        "Metadata filter applied to vector query (unauthorized chunks excluded)",
        "Only authorized chunks enter reranker and LLM context",
        "Never rely on prompt instructions alone to hide sensitive data",
    ], RGBColor(220, 38, 38))
    footer_note(s, prs)

    # 16 Cost — chart
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Cost estimation", "Assumptions: ~1M records, ~200 daily updates (indicative)")
    chart_data = CategoryChartData()
    chart_data.categories = ["Qdrant", "Pinecone", "pgvector", "Emb. OpenAI", "Emb. OSS", "LLM/mo"]
    chart_data.add_series("USD (indicative)", [380, 520, 180, 280, 120, 850])
    x, y, cw, ch = Inches(0.55), Inches(1.0), Inches(7.4), Inches(5.2)
    chart = s.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, cw, ch, chart_data).chart
    chart.has_legend = False
    plot = chart.plots[0]
    plot.has_data_labels = True
    plot.data_labels.position = XL_LABEL_POSITION.OUTSIDE_END
    body_box(s, prs, Inches(8.15), Inches(1.0), Inches(4.65), Inches(5.2), "Optimization levers", [
        "Incremental embeddings only on change",
        "Semantic chunking reduces vector count",
        "Hybrid + rerank shrinks LLM context",
        "Cache repeated queries; route simple intents to smaller models",
        "Typical platform band (PDF ref.): ~$450–$2,500 / month at moderate scale",
    ], CYAN)
    footer_note(s, prs)

    # 17 Performance
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Performance & scalability", "Horizontal scale-out architecture")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "Patterns", [
        "Queue-based ingestion (Kafka/SQS) with autoscaling workers",
        "Stateless API tier; connection pooling to vector DB",
        "Incremental indexing; back-pressure on embedding providers",
        "Regional deployments for latency + data residency",
    ], CYAN)
    footer_note(s, prs)

    # 18 Observability
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Observability & monitoring", "Measure quality, safety, and cost")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "Metrics", [
        "Retrieval precision / nDCG; empty retrieval rate",
        "Hallucination / groundedness violations",
        "Token usage & $ per tenant / per feature",
        "Latency p50/p95; saturation of workers & DB QPS",
        "Immutable audit trails tied to request IDs",
    ], CYAN)
    footer_note(s, prs)

    # 19 Roadmap
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Future roadmap", "Agents, automation, proactive intelligence")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(12.3), Inches(5.85), "Horizon", [
        "AI agents with human-in-the-loop write-backs to ServiceNow",
        "Workflow automation & orchestration across tools",
        "Auto RCA drafts from similar incidents + linked changes",
        "Intelligent recommendations & proactive anomaly insights",
        "Multi-agent routing (triage vs KB vs change-risk specialists)",
    ], RGBColor(99, 102, 241))
    footer_note(s, prs)

    # 20 ROI
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "ROI & business impact", "Outcome-oriented KPIs (illustrative ranges)")
    for i, (k, v) in enumerate(
        [
            ("MTTR reduction", "20–35%"),
            ("Ticket deflection", "15–30%"),
            ("Agent productivity", "+10–25%"),
            ("Knowledge centralization", "Single governed index"),
        ]
    ):
        body_box(s, prs, Inches(0.55 + i * 3.2), Inches(0.95), Inches(3.0), Inches(2.4), v, [k], CYAN)
    body_box(s, prs, Inches(0.55), Inches(3.55), Inches(12.3), Inches(3.25), "Financial story", [
        "Lower repeat work → reduced cost-per-ticket",
        "Faster onboarding → shorter time-to-competence for new agents",
        "Better KB hygiene → compounding deflection over quarters",
    ], BLUE)
    footer_note(s, prs)

    # 21 Final architecture
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Final recommended architecture", "Production blueprint")
    final = [
        "ServiceNow",
        "Event queue",
        "Workers",
        "Semantic chunking",
        "Embeddings",
        "Vector DB",
        "Hybrid retrieval",
        "Reranker",
        "GPT-4.x class",
        "API layer",
        "UI / Assistant",
    ]
    x0 = Inches(0.35)
    y = Inches(1.05)
    w = Inches(1.18)
    h = Inches(0.58)
    for i, lab in enumerate(final):
        bx = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x0 + i * (w + Inches(0.04)), y, w, h)
        bx.fill.solid()
        bx.fill.fore_color.rgb = WHITE
        bx.line.color.rgb = LINE
        tx = s.shapes.add_textbox(x0 + i * (w + Inches(0.04)), y + Inches(0.1), w, h)
        tf = tx.text_frame
        tf.clear()
        p = tf.paragraphs[0]
        r = p.add_run()
        r.text = lab
        _font(r, 9, True, INK)
        p.alignment = PP_ALIGN.CENTER
    body_box(s, prs, Inches(0.55), Inches(1.85), Inches(12.3), Inches(5.35), "Why this stack", [
        "Balances freshness, security, retrieval quality, and cost governance",
        "Extensible to agents and enterprise workflow automation",
    ], CYAN)
    footer_note(s, prs)

    # 22 Beyond Now Assist — gaps vs our platform
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "Beyond Now Assist", "Typical packaged-assistant gaps vs. what a custom RAG platform optimizes for")
    body_box(s, prs, Inches(0.55), Inches(0.95), Inches(6.1), Inches(5.85), "Typical limitations (teams often report)", [
        "Opaque retrieval — hard to evidence rank #1 for auditors",
        "Limited per-tenant tuning: chunking, hybrid fusion, rerank",
        "Vendor roadmap lock-in for models and connector depth",
        "Coarse spend / latency attribution by team or region",
        "Governance granularity — ABAC / field-level rules can be rigid",
        "Evaluation & CI gates for hallucination / retrieval quality not first-class",
    ], RGBColor(225, 29, 72))
    body_box(s, prs, Inches(6.85), Inches(0.95), Inches(6.0), Inches(5.85), "What we aim to integrate", [
        "End-to-end trace: query → ACL → scores → rerank → prompt → answer",
        "Semantic + hierarchical chunking per KB / INC / CHG",
        "Pluggable embeddings & LLMs — sovereign or A/B tested",
        "Agentic write-backs with human-in-the-loop + audit IDs",
        "Budgets, caches, model routing per tenant",
        "Golden-set eval in CI: nDCG, empty retrieval, groundedness",
        "Optional cross-system context when policy allows",
    ], CYAN)
    footer_note(s, prs)
    notes(s, "Capability-based positioning — align to customer SKU / contract.")

    # 23 User query → answer journey (8 steps)
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    header_bar(s, prs, "User query → fruitful result", "Eight observable steps from input to grounded answer")
    steps_user = [
        ("1 User input", "NL question via portal, widget, or API"),
        ("2 Identity & scope", "SSO / SN roles — allowed sources fixed"),
        ("3 Query understanding", "Intent + entities target right tables"),
        ("4 Metadata filter", "RBAC / ABAC on vectors before scoring"),
        ("5 Hybrid retrieval", "Dense + BM25 fusion for precision"),
        ("6 Reranking", "Cross-encoder prunes context for LLM"),
        ("7 Prompt + LLM", "Grounded template + citations"),
        ("8 Result", "Answer + confidence + links to INC/KB/CHG"),
    ]
    row_h = Inches(0.92)
    box_h = Inches(0.86)
    for i, (title, desc) in enumerate(steps_user):
        row = i // 2
        col = i % 2
        left = Inches(0.55) + col * Inches(6.4)
        top = Inches(1.0) + row * row_h
        body_box(s, prs, left, top, Inches(6.15), box_h, title, [desc], CYAN if i % 2 == 0 else BLUE)
    body_box(s, prs, Inches(0.55), Inches(4.78), Inches(12.3), Inches(1.95), "Outcome", [
        "Fewer dead ends: explicit insufficient-context responses instead of guesses; every claim traceable to an allowed record.",
    ], RGBColor(16, 185, 129))
    footer_note(s, prs)
    notes(s, "Walk each box left-to-right, top then bottom row.")

    # 24 Closing — thank you + credit
    s = prs.slides.add_slide(blank)
    slide_bg(s, prs)
    tx = s.shapes.add_textbox(Inches(0.9), Inches(1.35), Inches(11.5), Inches(5.2))
    tf = tx.text_frame
    tf.word_wrap = True
    tf.clear()
    p0 = tf.paragraphs[0]
    r0 = p0.add_run()
    r0.text = "Thank you"
    _font(r0, 44, False, INK)
    p_thanks = tf.add_paragraph()
    r_thanks = p_thanks.add_run()
    r_thanks.text = "\nWe appreciate your time and consideration."
    _font(r_thanks, 14, False, MUTED)

    p = tf.add_paragraph()
    r = p.add_run()
    r.text = "\nWhy this approach wins"
    _font(r, 26, True, INK)
    bullets = tf.add_paragraph()
    bullets.text = "Enterprise security • Scalability • AI readiness • Cost efficiency • Governance • Extensibility"
    bullets.font.size = Pt(13)
    bullets.font.color.rgb = MUTED
    p2 = tf.add_paragraph()
    r3 = p2.add_run()
    r3.text = "\nBuilding the Future of Enterprise Knowledge Intelligence"
    _font(r3, 20, True, CYAN)
    p2.alignment = PP_ALIGN.LEFT

    p_cred = tf.add_paragraph()
    r_cred = p_cred.add_run()
    r_cred.text = "\n\nApproach suggested and designed by"
    _font(r_cred, 12, False, MUTED)
    p_name = tf.add_paragraph()
    r_name = p_name.add_run()
    r_name.text = "Sarthak Gupta"
    _font(r_name, 22, True, INK)

    footer_note(s, prs)
    notes(s, "Thank the audience; credit Sarthak Gupta; open Q&A.")

    return prs


def main():
    root = Path(__file__).resolve().parents[1]
    out = root / "slides" / "Enterprise_RAG_ServiceNow_Master_Deck.pptx"
    out.parent.mkdir(parents=True, exist_ok=True)
    prs = build()
    prs.save(out)
    print(f"Saved: {out}")


if __name__ == "__main__":
    main()
