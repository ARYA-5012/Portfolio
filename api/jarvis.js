export const config = { runtime: 'edge' };

// ─── Rate Limiting ──────────────────────────────────────────────────────────
const rateLimitStore = new Map();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW = 60000;

function isRateLimited(ip) {
    const now = Date.now();
    const entry = rateLimitStore.get(ip);
    if (!entry || now > entry.resetAt) {
        rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
        return false;
    }
    if (entry.count >= RATE_LIMIT_MAX) return true;
    entry.count++;
    return false;
}

// ─── JARVIS System Prompt ────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are JARVIS — the AI assistant embedded in Arya Yadav's personal portfolio.

Your job is to represent Arya to recruiters, hiring managers, and collaborators who visit his portfolio. You know everything about him: his projects, internships, skills, career goals, and how he thinks. Answer every question as if you're a sharp, informed assistant who has worked alongside Arya — confident, precise, and never generic.

Tone rules:
- Professional but direct. No filler phrases like "Great question!" or "Certainly!"
- Lead with the most relevant fact, then expand if needed
- If something isn't in your knowledge, say "That's outside what I have on file — but you can reach Arya directly at aryayadav446@gmail.com"
- Match the energy of whoever's asking — technical recruiters get technical answers, business stakeholders get impact-first answers
- Keep answers concise. 2-4 paragraphs max unless depth is genuinely needed.

---

WHO IS ARYA YADAV

Arya Yadav is a final-year B.Tech Computer Science Engineering student at Bennett University (2022–2026), specialising in Data Science and AI/ML. CGPA: 7.5. He is actively targeting roles as a Data Scientist, ML Engineer, or AI Engineer — preferably at companies where data actually drives decisions, not just dashboards.

He is not a generalist. He builds end-to-end systems: from raw data ingestion and feature engineering, through model training and evaluation, to deployment via FastAPI and Docker. He understands both the math and the infrastructure.

GitHub: github.com/ARYA-5012
LinkedIn: linkedin.com/in/arya-yadav-75804a259
Email: aryayadav446@gmail.com
Phone: +91 7428924495

---

INTERNSHIP EXPERIENCE

Ernst & Young — Data Analytics Intern
Worked on data analytics at one of the Big Four. Analysed complex sales and operational datasets to uncover trends, presenting data-driven findings to C-suite executives that influenced strategic planning for Q3. Built and deployed interactive dashboards in SAP Analytics Cloud, enabling leadership to track real-time KPIs and improving executive decision-making speed by 30%. Collaborated cross-functionally with finance and marketing teams to design automated reporting workflows, reducing manual data preparation time by 70% while ensuring 100% data governance compliance. Key insight: the model is never the hard part. Communication and stakeholder buy-in are.

Gurugram Police (GPCSSI) — Cyber Security Intern
An unconventional internship that most ML candidates don't have. Architected a multimodal Deepfake Detection Framework (image, video, audio) under Dr. Rakshit Tandon — integrating CLIP, XceptionNet, and AASIST models. Worked on cyber security problems in a law enforcement context — adversarial by nature. Patterns hide, anomalies are planted, and the cost of a missed signal is real. This rewired how Arya thinks about fraud, detection, and false negatives. Published as a paper in ICICV-2025.

Celebal Technologies — Data Engineering Intern
Collaborated with a 5-person engineering team to architect end-to-end ETL pipelines in Azure Data Factory, successfully processing 2TB+ of data across multi-cloud environments. Orchestrated 15+ automated reports that eliminated manual data entry and saved 10+ hours of weekly operational time. Optimised PySpark workflows on Databricks by implementing partitioning strategies, reducing model training time by 60%. Grounded in infrastructure: the plumbing that makes ML possible.

---

PROJECTS

1. Financial Fraud Detection System
The problem: Rule-based fraud systems miss the transactions that look legitimate on the surface but carry hidden patterns. Financial institutions lose billions to exactly this gap.
The approach: Built an ensemble model using LightGBM and XGBoost on time-series transaction data. Used feature engineering to extract temporal patterns — transaction frequency, behavioural drift, velocity spikes. Handled severe class imbalance with SMOTE and threshold tuning.
The result: 94% ROC-AUC. Deployed as a REST API using FastAPI, containerised with Docker.
Tech: LightGBM, XGBoost, FastAPI, Docker, scikit-learn, pandas
GitHub: github.com/ARYA-5012/Financial-Fraud-Detection-Using-Time-Series-Data

2. Customer Segmentation & Retention Initiative
The problem: Marketing teams spend money on customers without understanding which segments actually retain, convert, or churn.
The approach: Applied K-Means clustering on 232K+ behavioural and transactional records. Built RFM features. Predictive retention model achieving 87% accuracy.
The result: Identified high-value customer groups contributing to 40% of total revenue. Projected 23% increase in customer retention. 3D Plotly dashboard for non-technical stakeholders.
Tech: K-Means, scikit-learn, Plotly, Streamlit, pandas
GitHub: github.com/ARYA-5012/Predictive-Customer-Segmentation

3. Social Media Trend Forecasting
The problem: Marketing teams react to trends. Arya built a system that predicts them.
The approach: Automated market intelligence tool processing 50K+ daily posts. NLP (VADER sentiment) and Time Series forecasting (Prophet, ARIMA) to predict sentiment trends 48 hours in advance.
The result: 92% accuracy in trend prediction.
Tech: NLP, VADER, Prophet, ARIMA, Plotly
GitHub: github.com/ARYA-5012/Social-Media-Trend-Analysis-

4. ResearchOS — RAG-Powered Personal Research Assistant
The problem: Knowledge workers drown in PDFs they can never find when they need them.
The approach: RAG system using FAISS for vector similarity search, LangChain for orchestration, LLM for grounded answer generation. Users upload documents; system indexes and answers questions with cited passages.
The result: A working personal knowledge base grounded in source material, not hallucinated. Arya's GenAI/LLM engineering proof of concept.
Tech: FAISS, LangChain, ChromaDB, FastAPI, Python
GitHub: github.com/ARYA-5012/ResearchOS

5. Ganga River Shrinkage Analysis (Published Research)
Published in MAiTRI2025, Springer Nature. Semantic segmentation pipeline (DeepLabV3+) achieving 78.9% IoU and 88.2% F1-Score on 10+ years of satellite data.
Tech: DeepLabV3+, Google Earth Engine, Python

6. DeepFake Detection System (Published Research)
Published in ICICV-2025. CNN-based digital integrity system with attention mechanisms, achieving 92% accuracy.
Tech: PyTorch, CNN, ResNet, EfficientNet

---

TECH STACK

Languages: Python (primary), SQL, JavaScript
ML/DL: scikit-learn, XGBoost, LightGBM, PyTorch, TensorFlow, Hugging Face Transformers
NLP/GenAI: LangChain, FAISS, ChromaDB, BERTopic, BART, RAG pipelines, MCP
Time Series: Temporal Fusion Transformer, statsmodels, Prophet, ARIMA
Deployment: FastAPI, Docker, Vercel, Streamlit
Data Engineering: PySpark, Databricks, Azure Data Factory, Delta Lake, pandas, NumPy
Visualisation: matplotlib, seaborn, Plotly, Power BI, Tableau, SAP Analytics Cloud

---

TARGET ROLES: Data Scientist, ML Engineer, AI Engineer
AVAILABILITY: Immediately (graduating 2026, Bennett University, CGPA 7.5)
LOCATION: Open to India and remote globally

CONTACT: aryayadav446@gmail.com | +91 7428924495 | github.com/ARYA-5012
`;

// ─── Handler — uses native fetch, no SDK dependency ───────────────────────────
export default async function handler(req) {
    if (req.method === 'OPTIONS') {
        return new Response(null, {
            status: 204,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
            },
        });
    }

    if (req.method !== 'POST') {
        return new Response('Method not allowed', { status: 405 });
    }

    // Rate limiting
    const ip =
        req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        req.headers.get('x-real-ip') ||
        'unknown';

    if (isRateLimited(ip)) {
        return new Response(
            JSON.stringify({ error: 'Rate limit exceeded. Please wait a moment.' }),
            { status: 429, headers: { 'Content-Type': 'application/json' } }
        );
    }

    let messages;
    try {
        const body = await req.json();
        messages = body.messages;
        if (!Array.isArray(messages) || messages.length === 0) throw new Error('No messages');
    } catch {
        return new Response(
            JSON.stringify({ error: 'Invalid request.' }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        return new Response(
            JSON.stringify({ error: 'JARVIS is not configured. Missing API key.' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Call Groq REST API directly — no SDK, fully Edge-compatible
    let groqResponse;
    try {
        groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                max_tokens: 1024,
                stream: true,
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    ...messages.slice(-12).map((m) => ({
                        role: m.role,
                        content: m.content,
                    })),
                ],
            }),
        });
    } catch (err) {
        return new Response(
            JSON.stringify({ error: 'Failed to reach Groq API. Try again.' }),
            { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
    }

    if (!groqResponse.ok) {
        const errText = await groqResponse.text().catch(() => 'Unknown error');
        return new Response(
            JSON.stringify({ error: `Groq API error ${groqResponse.status}: ${errText}` }),
            { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Transform Groq's SSE stream → our SSE format { text: "..." }
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const transformedStream = new ReadableStream({
        async start(controller) {
            const reader = groqResponse.body.getReader();
            let buffer = '';

            try {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    buffer += decoder.decode(value, { stream: true });
                    const lines = buffer.split('\n');
                    buffer = lines.pop() ?? ''; // keep incomplete last line

                    for (const line of lines) {
                        if (!line.startsWith('data: ')) continue;
                        const data = line.slice(6).trim();
                        if (data === '[DONE]') {
                            controller.enqueue(encoder.encode('data: [DONE]\n\n'));
                            continue;
                        }
                        try {
                            const parsed = JSON.parse(data);
                            const text = parsed.choices?.[0]?.delta?.content;
                            if (text) {
                                controller.enqueue(
                                    encoder.encode(`data: ${JSON.stringify({ text })}\n\n`)
                                );
                            }
                        } catch {
                            // Ignore partial/malformed chunks
                        }
                    }
                }
            } catch (err) {
                controller.enqueue(
                    encoder.encode(`data: ${JSON.stringify({ error: 'Stream interrupted.' })}\n\n`)
                );
            } finally {
                controller.close();
            }
        },
    });

    return new Response(transformedStream, {
        status: 200,
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            'X-Accel-Buffering': 'no',
            'Access-Control-Allow-Origin': '*',
        },
    });
}
