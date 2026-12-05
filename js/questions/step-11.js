/* Step 11 — Learn When You Need It. Know-level questions (conceptual awareness). */
window.QUESTIONS = window.QUESTIONS || {};
Object.assign(window.QUESTIONS, {

  "s11-1-1": [
    { q: "What is LangChain, essentially?", t: "t", o: ["A framework of abstractions and integrations for chaining LLM calls, retrievers, tools and memory", "A model from OpenAI", "A vector database", "A fine-tuning library"], a: 0, e: "LangChain = composition framework with many connectors. Useful for prototyping; many teams keep it thin in production." },
    { q: "How does LlamaIndex differ in emphasis from LangChain?", t: "t", o: ["LlamaIndex focuses on data ingestion/indexing/retrieval structures for RAG; LangChain is broader orchestration", "LlamaIndex is for images", "They are the same thing", "LangChain only does memory"], a: 0, e: "LlamaIndex = data framework for LLMs (indexes, query engines); LangChain = general LLM app framework. Overlap is large." },
    { q: "What's a common production criticism of heavyweight framework abstractions?", t: "t", o: ["Deep abstractions hide prompts/control flow, making debugging and fine control harder than direct SDK usage", "Frameworks are slower at inference", "They cost more per token", "They don't support Python"], a: 0, e: "When behavior is 90% of quality, opaque abstractions hurt debugging. Many teams use frameworks for glue, not for core loops." }
  ],

  "s11-1-2": [
    { q: "What is the OpenAI Agents SDK's core offering?", t: "t", o: ["A lightweight agent loop with tools, hand-offs between agents, and guardrails, native to OpenAI's API", "A fine-tuning service", "A vector store", "A UI kit"], a: 0, e: "Agents SDK = minimal agent runtime: loop + tools + hand-offs + tracing. Know the concept; the skill transfers to any runtime." },
    { q: "What is PydanticAI's selling point?", t: "t", o: ["Type-safe agents where tool inputs/outputs are validated Pydantic models — FastAPI-like ergonomics for agents", "It trains models", "It's a frontend framework", "It only works with Gemini"], a: 0, e: "PydanticAI brings FastAPI-style typed dependency injection to agent tools — validation-first agent code." },
    { q: "Why would a team adopt Google's ADK?", t: "t", o: ["First-class integration with Gemini models and Google Cloud ecosystem for building/evaluating agents", "It's the only agent framework", "It avoids all vendor lock-in", "It's a database"], a: 0, e: "ADK is Google's agent development kit — the reason to choose it is ecosystem alignment with Gemini/GCP." }
  ],

  "s11-1-3": [
    { q: "What is CrewAI's core model?", t: "t", o: ["Role-based multi-agent crews: agents with roles/goals/tools collaborating on tasks", "A deployment platform", "A prompt marketplace", "A vector DB with agents"], a: 0, e: "CrewAI = role-play-style collaboration (crew of agents). Know it as the role-orchestration option." },
    { q: "What is AutoGen's distinctive capability?", t: "t", o: ["Conversational multi-agent patterns where agents (including humans) talk to each other to solve tasks", "Fastest single-agent runtime", "A dataset library", "Speech synthesis"], a: 0, e: "AutoGen (Microsoft) = conversation-driven agent cooperation, including human-in-the-loop agents." },
    { q: "Why 'just know' CrewAI/AutoGen rather than deep-dive both?", t: "t", o: ["They solve overlapping multi-agent problems — awareness lets you pick or explain one; deep mastery is only needed when a project actually uses it", "They are deprecated", "They are identical libraries", "Interviews never mention them"], a: 0, e: "Per your roadmap: learn on demand. Conceptual map now, depth when a real task requires it." }
  ],

  "s11-1-4": [
    { q: "What is Chroma?", t: "t", o: ["An open-source embedding database designed for developer-friendly local/prototype use", "A rendering engine", "A chat UI", "An OpenAI model"], a: 0, e: "Chroma = simple embedded vector store, great for prototypes and small scale." },
    { q: "When would you pick a managed vector DB (Pinecone) over pgvector?", t: "t", o: ["When you want managed scaling/ops of vector search without running the infrastructure yourself — at the cost of another vendor and per-use pricing", "Managed DBs are always cheaper", "pgvector cannot store vectors", "Pinecone supports SQL joins"], a: 0, e: "Trade-off: managed ops/scale vs control, cost and consolidating on your existing Postgres." },
    { q: "What is FAISS?", t: "t", o: ["A library (not a server) of fast similarity search algorithms for in-memory/disk vector indexes", "A cloud database", "An embedding model", "A tokenizer"], a: 0, e: "FAISS = Meta's similarity-search library — you build the service around it. Also the home of classic ANN algorithms." }
  ],

  "s11-2-1": [
    { q: "What is the supervisor-worker agent pattern?", t: "t", o: ["A supervisor agent plans/delegates to specialized worker agents and integrates their results", "Workers supervise the supervisor", "One agent with many tools", "A queueing system"], a: 0, e: "Supervisor = planner/router; workers = executors with scoped tools/context. The standard multi-agent topology." },
    { q: "Why does the supervisor pattern improve context hygiene?", t: "t", o: ["Each worker keeps a small focused context for its subtask, instead of one agent drowning in everything", "Workers are smaller models", "It reduces tool definitions", "It caches prompts"], a: 0, e: "Context isolation is the main multi-agent win: workers see only what their task needs." },
    { q: "What's the failure mode to watch in supervisor-worker systems?", t: "t", o: ["Delegation quality — a supervisor that mis-scopes tasks or mis-merges results fails the whole run", "Workers gaining sentience", "Tool APIs rate limiting", "The UI freezing"], a: 0, e: "The supervisor's prompts (delegation, integration) are the critical surface — evaluate them like any core component." }
  ],

  "s11-2-2": [
    { q: "What does 'agent hand-off' mean?", t: "t", o: ["Transferring control (and relevant state) from one agent to another mid-task, e.g. support → billing specialist", "Restarting a failed agent", "Exporting chat logs", "Model version upgrades"], a: 0, e: "Hand-offs are structured control transfer: state subset + intent. Cleaner than free-form agent-to-agent chat." },
    { q: "What must accompany a hand-off for the receiving agent to succeed?", t: "t", o: ["The relevant state/context subset and a clear task definition — not the entire raw transcript", "Nothing — agents read minds", "Only the user's name", "A bigger model"], a: 0, e: "Hand-off quality = context curation. Too little loses information; everything drowns the receiver." },
    { q: "How does shared state differ from hand-offs?", t: "t", o: ["Shared state = a common store all agents read/write (blackboard); hand-offs = control+context transfer between pairs", "They are identical", "Shared state means sharing passwords", "Hand-offs replace tools"], a: 0, e: "Blackboard vs relay: shared state for loose coordination, hand-offs for explicit control transfer." }
  ],

  "s11-2-3": [
    { q: "When is one agent with good tools enough (over multi-agent)?", t: "t", o: ["When the task fits in one context and the tool set is manageable — most cases; add agents only for real parallelism/context isolation needs", "Never — multi-agent is always better", "When the task is long", "When using open models"], a: 0, e: "Default to one agent. Multi-agent buys isolation/parallelism at coordination cost — pay only when measured." },
    { q: "What measurable signal justifies splitting into multiple agents?", t: "t", o: ["Trace analysis showing context overflow/tool confusion a focused sub-agent would avoid — not aesthetics", "The demo looks cooler", "More agents in the diagram", "A blog post recommends it"], a: 0, e: "Split on evidence: overflowing contexts, tool-selection errors, clear role boundaries. Not on vibes." },
    { q: "What's the simplest 'multi-agent' upgrade that often suffices?", t: "t", o: ["Phases with checkpointing (plan → execute → verify) in one agent, rather than separate agents", "Doubling the model size", "Adding 20 tools", "Removing all stop conditions"], a: 0, e: "Sequential phases inside one agent capture most structure benefits without coordination overhead." }
  ],

  "s11-3-1": [
    { q: "When is fine-tuning the right choice vs RAG?", t: "t", o: ["Fine-tuning for behavior/style/format skills; RAG for knowledge that changes or must be cited — they solve different problems", "Fine-tuning replaces RAG entirely", "RAG is only for images", "Fine-tuning is always cheaper"], a: 0, e: "Tune for how the model acts; retrieve for what it knows. Knowledge that changes weekly belongs in retrieval, not weights." },
    { q: "Why can't fine-tuning reliably 'teach' a model new factual knowledge?", t: "t", o: ["Knowledge injected via fine-tuning is prone to incomplete/conflicting recall and has no citation trail — retrieval grounds facts verifiably", "Fine-tuning is too expensive", "Models refuse new knowledge", "It only works for small models"], a: 0, e: "Weights are a lossy store for facts. RAG gives freshness + provenance; fine-tuning gives behavior." },
    { q: "What's the hybrid pattern many production teams use?", t: "t", o: ["Fine-tune for format/tone/tool-use behavior, retrieve for domain knowledge — each mechanism doing its job", "Fine-tune only", "Retrieve only", "Neither — prompt harder"], a: 0, e: "Behavior in weights, knowledge in context. That split is the standard answer to 'fine-tune or RAG?'." }
  ],

  "s11-3-2": [
    { q: "What does good fine-tuning dataset preparation involve?", t: "t", o: ["Diverse, high-quality, correctly formatted examples matching the target task/format (often 100s-1000s), with held-out validation", "One perfect example", "Whatever text is on hand", "Only the failures"], a: 0, e: "Quality/diversity/consistency of format dominate; quantity matters less than fit to the target behavior." },
    { q: "Why must training examples match the deployment-time format exactly (chat template)?", t: "t", o: ["Models learn the format they're trained in — mismatched formats at inference silently degrade the fine-tuning gains", "Format affects billing", "Tokenizers reject mismatches", "It's a stylistic preference"], a: 0, e: "Train and serve in the same template. This is the fine-tuning analog of 'same tokenizer both sides'." },
    { q: "How do you curate examples from production logs?", t: "t", o: ["Select representative successes (and corrected failures), dedupe, strip PII, and balance across task variants", "Use all logs verbatim", "Only pick the shortest", "Include user PII for realism"], a: 0, e: "Logs are gold but raw: clean, balance, anonymize. Corrected failures are especially valuable — they show the desired behavior." }
  ],

  "s11-3-3": [
    { q: "What is supervised fine-tuning (SFT)?", t: "t", o: ["Continuing training on input→target pairs so the model imitates demonstrated behavior", "Training from random weights", "RL from human feedback", "Quantization"], a: 0, e: "SFT = imitation learning on demonstrations. The base of most customization before preference methods." },
    { q: "What does LoRA actually train?", t: "t", o: ["Small low-rank adapter matrices added to frozen base weights — a fraction of trainable parameters, mergeable at inference", "All model weights", "Only the tokenizer", "The attention mask"], a: 0, e: "LoRA freezes the base and trains compact adapters (often <1% of params) — cheap, modular, swap-friendly." },
    { q: "What does QLoRA add?", t: "t", o: ["Quantizing the frozen base model (e.g. 4-bit) so LoRA fine-tuning fits on much smaller GPUs", "It improves accuracy over LoRA always", "It trains on CPUs", "It removes the need for data"], a: 0, e: "QLoRA = 4-bit frozen base + LoRA adapters: fine-tuning 7B-70B models on a single consumer/prosumer GPU." }
  ],

  "s11-3-4": [
    { q: "What does Hugging Face's Trainer handle for you?", t: "t", o: ["Training loop mechanics: batching, optimization, checkpointing, logging, evaluation hooks — given a model, data and TrainingArguments", "Dataset labeling", "GPU purchasing", "Prompt engineering"], a: 0, e: "Trainer = the loop you'd otherwise write, battle-tested. Configure via TrainingArguments; customize with callbacks." },
    { q: "What is TRL?", t: "t", o: ["HF's library for training with reinforcement learning and alignment methods (SFT, DPO, RLHF trainers)", "A tokenizer library", "A serving framework", "A dataset format"], a: 0, e: "TRL = Transformer Reinforcement Learning: the alignment post-training stack on top of Transformers." },
    { q: "Why do people use Unsloth?", t: "t", o: ["Heavily optimized fine-tuning kernels that make LoRA/QLoRA training much faster and more memory-efficient on limited GPUs", "It's a model zoo", "It provides free GPUs", "It generates datasets"], a: 0, e: "Unsloth = speed/memory-focused fine-tuning implementation. Practical for small-GPU fine-tuning work." }
  ],

  "s11-3-5": [
    { q: "Why must you evaluate a fine-tuned model before AND after training?", t: "t", o: ["To know the baseline you must beat, and to catch regressions (catastrophic forgetting of other abilities)", "Evaluation is only needed once", "The model reports its own scores", "To satisfy the license"], a: 0, e: "Baseline first: maybe prompting already solves it. After: did the target skill improve without breaking others?" },
    { q: "What is catastrophic forgetting, and how do you detect it?", t: "t", o: ["Fine-tuning degrading previously-capable abilities — detected by re-running broader eval sets after training", "The model forgets its license", "Data disappearing from disk", "It cannot happen with LoRA"], a: 0, e: "Narrow training data narrows the model. Broad regression evals catch the collateral damage." },
    { q: "Your fine-tuned model matches the baseline on your test set. What does that mean?", t: "t", o: ["The fine-tune added cost/complexity without benefit — either improve the data or ship the prompting solution", "Ship it anyway — fine-tuning is impressive", "The eval is broken", "Train for more epochs"], a: 0, e: "No improvement = no reason to take on serving/maintenance complexity. This is why you evaluate before committing." }
  ],

  "s11-3-6": [
    { q: "What does Weights & Biases/MLflow track in experiments?", t: "t", o: ["Hyperparameters, metrics over time, artifacts (models), and comparisons across runs", "Only final accuracy", "User feedback", "API billing"], a: 0, e: "Experiment tracking = the lab notebook: config + metrics + artifacts per run, comparable side by side." },
    { q: "Why track experiments even for small fine-tunes?", t: "t", o: ["Without recorded config/results you can't reproduce what worked — 'which learning rate was that good run?' becomes unanswerable", "Tracking is legally required", "It speeds up GPUs", "Providers demand it"], a: 0, e: "Memory is not a system of record. Even 3 runs benefit; by run 20 it's essential." },
    { q: "What's the relationship between experiment tracking and model versioning?", t: "t", o: ["Tracking records how a model was produced; versioning (registry) manages which artifact is promoted/deployed", "They are the same feature", "Versioning replaces tracking", "Tracking is only for datasets"], a: 0, e: "Provenance (tracking) + lifecycle (registry/versioning) together — lineage from data → run → promoted model." }
  ],

  "s11-3-7": [
    { q: "What does experiment tracking record per fine-tuning run?", t: "t", o: ["Config (model, LoRA rank, LR, epochs, data version), metrics over steps, and artifacts — comparable across runs", "Only the final loss", "GPU temperatures", "Nothing — logs are enough"], a: 0, e: "Config + metrics + artifacts per run. The point: 'run 14 beat run 9 because of X' must be answerable later." },
    { q: "W&B vs MLflow — how do they differ in practice?", t: "t", o: ["Similar capabilities; W&B is SaaS-first with strong UX, MLflow is open-source/self-hostable with a registry emphasis", "W&B is for images only", "MLflow cannot track metrics", "They compete in a different domain"], a: 0, e: "Pick by hosting/privacy needs and team preference — the concepts (runs, params, metrics, artifacts) transfer between them." },
    { q: "How does experiment tracking connect to your eval suite?", t: "t", o: ["Log eval scores as metrics on the training run — one place answers 'which checkpoint actually behaves best?'", "They are separate worlds", "Evals replace tracking", "Only for large teams"], a: 0, e: "Track both training loss and downstream eval scores per run/checkpoint. Training loss alone lies about real quality." }
  ],

  "s11-4-1": [
    { q: "What is Ollama?", t: "t", o: ["A tool for easily running open models locally with a simple CLI and OpenAI-compatible API", "A cloud GPU provider", "A dataset hub", "A fine-tuning service"], a: 0, e: "Ollama = local model runtime (pull, run, serve). The fastest path to 'LLM on my laptop'." },
    { q: "Why run models locally (privacy/cost/offline) — and what's the trade-off?", t: "t", o: ["Data stays with you, no per-token cost, works offline — trade-off: smaller models, your own hardware limits, self-managed ops", "Local models are smarter", "There are no trade-offs", "Local models have no rate limits because there is no usage"], a: 0, e: "Local = control over cost/privacy; you give up frontier quality and inherit ops." },
    { q: "What does Ollama's OpenAI-compatible endpoint let you do?", t: "t", o: ["Point existing OpenAI-SDK-based code at the local model with minimal changes", "Convert models to OpenAI's weights", "Fine-tune on OpenAI", "Bypass token limits"], a: 0, e: "Compatibility endpoints = switch base_url, keep the client code. Standard trick across local runtimes." }
  ],

  "s11-4-2": [
    { q: "What is vLLM known for?", t: "t", o: ["High-throughput LLM serving with PagedAttention (efficient KV memory) and continuous batching", "Model training", "Dataset streaming", "Prompt design"], a: 0, e: "vLLM = the production self-hosting default: paged KV memory + continuous batching = many concurrent requests efficiently." },
    { q: "Why is continuous batching important for serving throughput?", t: "t", o: ["New requests join/leave the batch at token boundaries, keeping the GPU saturated instead of waiting for slow stragglers", "It compresses prompts", "It disables attention", "It reduces accuracy"], a: 0, e: "Static batching wastes GPU on stragglers. Continuous batching keeps utilization high — a core serving throughput trick." },
    { q: "Why does an OpenAI-compatible API on your own server matter?", t: "t", o: ["Your existing client code/tools work unchanged against self-hosted models — swap base URLs, keep the app", "It converts local models to GPT-4", "It removes the need for GPUs", "It's a legal requirement"], a: 0, e: "The compatibility layer decouples app code from model location: local ↔ cloud switching without rewrites." }
  ],

  "s11-4-3": [
    { q: "What is quantization?", t: "t", o: ["Representing model weights with fewer bits (8/4-bit) to shrink memory and speed up inference, at some quality cost", "Sorting weights", "Compressing the dataset", "Removing layers"], a: 0, e: "Weights at 4 bits instead of 16 = 4x memory reduction. Modern methods (GPTQ/AWQ/GGUF) keep quality surprisingly close." },
    { q: "What is GGUF?", t: "t", o: ["A file format for quantized models used by llama.cpp/Ollama runtimes", "A training framework", "An embedding model", "A GPU driver"], a: 0, e: "GGUF = the packaging of quantized weights + metadata for CPU/hybrid inference runtimes." },
    { q: "How do you decide the quantization level for a production local model?", t: "t", o: ["Measure quality (your evals) at each level vs memory/speed gains — pick the lowest bit-depth that passes your quality floor", "Always 4-bit", "Always 8-bit", "The highest bits possible"], a: 0, e: "Same discipline as any optimization: measure the quality/size curve on your tasks, choose the knee point." }
  ],

  "s11-4-4": [
    { q: "Roughly how is GPU memory consumed when serving an LLM?", t: "t", o: ["Weights (size × precision) + KV cache (grows with context × concurrency) + activations/overhead", "Only weights", "Only the context length", "Only the dataset"], a: 0, e: "Weights are fixed; KV cache is the variable that concurrency multiplies — the memory budgeting insight." },
    { q: "Why does the KV cache limit how many users a GPU can serve?", t: "t", o: ["Each concurrent request holds its attention key/values in memory — more concurrency = more KV memory, competing with everything else", "KV cache grows with model size only", "It doesn't affect capacity", "It applies only to vision models"], a: 0, e: "KV cache = concurrency's memory bill. Paged attention (vLLM) exists to pack it efficiently." },
    { q: "A 7B model at 4-bit ≈ 4GB weights. What else must fit on the GPU to serve it?", t: "t", o: ["KV cache for the context length × concurrent requests, plus activations — realistic serving needs headroom beyond weights", "Nothing — weights are enough", "The training dataset", "The tokenizer only"], a: 0, e: "Weights are the floor, not the budget. Plan KV/concurrency headroom or OOM at load." }
  ],

  "s11-4-5": [
    { q: "What is batch inference?", t: "t", o: ["Processing many inputs in one organized pass (offline) — cheaper and more efficient than one-off interactive calls", "Batching HTTP requests in the browser", "Training on batches", "Caching responses"], a: 0, e: "Offline batch = scheduling-friendly, often discounted, and throughput-optimized vs interactive latency-optimized." },
    { q: "Why does batch inference cost less per token than interactive calls?", t: "t", o: ["Providers can schedule/compact batch work efficiently (some offer discounted batch APIs), and batching amortizes overhead", "Batch tokens are smaller", "Batching skips attention", "It's marketing only"], a: 0, e: "Providers trade latency for throughput (batch APIs at ~50% price). Self-hosting: batching maximizes GPU utilization." },
    { q: "When should interactive features NOT be built on batch inference?", t: "t", o: ["Anything needing immediate response — batch trades latency for cost; interactive paths need streaming/low-latency serving", "Never — batch is universal", "When using local models", "For long documents"], a: 0, e: "Batch is for the backlog (evals, ingestion, reports). User-facing paths pay the interactive premium." }
  ],

  "s11-4-6": [
    { q: "What is time-to-first-token (TTFT) and why do users care?", t: "t", o: ["The delay before the first output token appears — with streaming, it dominates perceived responsiveness", "The total generation time", "The prompt processing fee", "The model download time"], a: 0, e: "Streaming UIs make TTFT the 'snappiness' metric. Prefill size (input length) and server queueing drive it." },
    { q: "What is tokens-per-second throughput, and what does it depend on?", t: "t", o: ["Generation speed once started — depends on model size, hardware, batch load, and output structure", "Only the user's internet speed", "Only context length", "The tokenizer only"], a: 0, e: "TPS = decode speed: model/hardware bound, degraded by high concurrency. Both TTFT and TPS need monitoring." },
    { q: "How do you load-test an LLM endpoint meaningfully?", t: "t", o: ["Simulate realistic concurrent sessions measuring TTFT/TPS/error rates at target load — find where latency or saturation breaks", "Send one request and time it", "Test with the shortest prompts only", "Trust provider SLAs"], a: 0, e: "Realistic concurrency + percentile metrics. Single-request timings hide the saturation behavior users actually experience." }
  ],

  "s11-5-1": [
    { q: "What is MLflow used for?", t: "t", o: ["Tracking experiments, packaging models, and a registry for model lifecycle management", "Frontend analytics", "Prompt writing", "Serving GPUs"], a: 0, e: "MLflow = open-source experiment tracking + model registry. W&B is the popular alternative with great UX." },
    { q: "What is a model registry's role?", t: "t", o: ["Governed lifecycle: versions, stages (staging/production), approvals and lineage from run → deployable artifact", "A folder of files", "A dataset store", "A GPU scheduler"], a: 0, e: "Registry = 'which model is in prod, who approved it, from which run' — the governance layer for ML artifacts." },
    { q: "Why link model versions to training runs/data versions?", t: "t", o: ["Lineage: to reproduce, audit and debug ('which data produced the model that misbehaved?')", "It looks professional", "It reduces storage", "Legal requirement in all countries"], a: 0, e: "Lineage closes the loop: incident → model version → run → data snapshot. Without it, forensics is guesswork." }
  ],

  "s11-5-2": [
    { q: "Why version datasets like code?", t: "t", o: ["Training/eval reproducibility and rollback depend on knowing exactly which data produced which result", "Datasets are too large otherwise", "Versioning compresses data", "It's only for compliance"], a: 0, e: "Data changes are model changes. DVC/lakeFS-style versioning ties data snapshots to runs." },
    { q: "What breaks when you can't version your eval dataset?", t: "t", o: ["Score comparisons become meaningless over time — you can't tell model improvement from dataset drift", "Nothing significant", "Only storage costs", "The model weights corrupt"], a: 0, e: "Evals need stable references. Unversioned eval data makes every trend line questionable." },
    { q: "How do you version a corpus that updates daily (for RAG)?", t: "t", o: ["Content-hash + timestamp versioning per document, with re-index events tracked — the index state becomes replayable", "Overwrite everything daily", "Keep no history", "Version only the code"], a: 0, e: "Corpus versioning = per-document content hashes + index build logs. Enables diffs, rollback and drift analysis." }
  ],

  "s11-5-3": [
    { q: "What is model drift?", t: "t", o: ["Production model performance degrading over time as inputs or the world change relative to training", "Models gaining capabilities over time", "File corruption", "Learning rate decay"], a: 0, e: "Drift = the world moved (data/concepts) while the model stayed fixed. Monitoring + retraining cadence is the answer." },
    { q: "What is data drift vs concept drift?", t: "t", o: ["Data drift: input distribution changes (new phrasings/topics); concept drift: the same inputs now map to different outputs", "They are identical", "Concept drift is about hardware", "Data drift only affects images"], a: 0, e: "Input distribution shifts vs meaning shifts. LLM apps: new query styles (data) vs changed company policies (concept)." },
    { q: "How would you detect drift in an LLM app concretely?", t: "t", o: ["Monitor input distributions (topics/languages/lengths), quality metrics (judge scores/feedback rates) and retrieval health over time", "Compare model file hashes", "Wait for user complaints", "Check GPU temperature"], a: 0, e: "Drift detection = tracked distributions + quality trends. For LLM apps: query topic mix + sampled judge scores." }
  ],

  "s11-5-4": [
    { q: "What problem does Kubernetes solve for ML/LLM services?", t: "t", o: ["Declarative orchestration of containers: scaling, self-healing, rollouts, and resource scheduling across machines", "It trains models faster", "It stores datasets", "It writes prompts"], a: 0, e: "K8s = the operating layer for many services. Powerful at scale, heavy for small teams — adopt when operational complexity is real." },
    { q: "Why is Kubernetes especially relevant for GPU workloads?", t: "t", o: ["Scheduling GPU resources, node pools and model-serving autoscaling across a cluster — scarce GPUs need orchestration", "GPUs require Kubernetes drivers", "It converts CPUs to GPUs", "It's the only way to run PyTorch"], a: 0, e: "GPU scheduling/bin-packing is a real K8s strength for serving fleets. Small scale? Simpler platforms first." },
    { q: "When is Kubernetes the wrong choice for your project?", t: "t", o: ["Early-stage or small teams without platform expertise — managed container platforms give 80% of the benefit at 10% of the ops", "Never — always use K8s", "When using open models", "When you have one service"], a: 0, e: "Honest scoping: K8s is an operations investment. Managed platforms first; K8s when scale/team justifies it." }
  ],

  "s11-5-5": [
    { q: "What is Terraform for?", t: "t", o: ["Infrastructure as code: declaring cloud resources (networks, DBs, clusters) in files that can be planned, applied and versioned", "Frontend styling", "Database queries", "Model training"], a: 0, e: "IaC = infra as reviewable, reproducible code. Click-ops doesn't survive teams or audits." },
    { q: "Why is IaC valuable for AI projects specifically?", t: "t", o: ["AI stacks have many moving parts (GPU nodes, vector DBs, queues, buckets) that need reproducible environments across dev/stage/prod", "AI models require Terraform licenses", "IaC reduces token costs", "It's faster to click"], a: 0, e: "Reproducible environments matter more as infrastructure grows: GPU pools, storage, queues — declared once, deployed anywhere." },
    { q: "What does `terraform plan` before `apply` protect you from?", t: "t", o: ["Surprising destructive changes — plan shows exactly what will be created/changed/destroyed before execution", "Nothing — they're the same", "Only syntax errors", "Cost overruns automatically"], a: 0, e: "Plan = the diff preview. The 'destroy 12 resources' surprise is caught in review, not in production." }
  ],

  "s11-5-6": [
    { q: "What is Airflow used for?", t: "t", o: ["Scheduling and orchestrating workflow DAGs (pipelines with dependencies, retries, monitoring)", "Real-time chat serving", "Model inference", "UI prototyping"], a: 0, e: "Airflow = batch workflow orchestration: scheduled DAGs with dependencies/retries/backfills." },
    { q: "What is Temporal's model versus Airflow's?", t: "t", o: ["Temporal = durable code-first execution (long-running functions with guaranteed state/retries); Airflow = scheduled data pipelines", "They are the same tool", "Temporal is for dashboards", "Airflow runs code continuously"], a: 0, e: "Airflow = cron-like DAGs for data; Temporal = durable execution for business processes (agent runs!). Different shapes." },
    { q: "Why might a long-running agent system use Temporal?", t: "t", o: ["Durable execution gives crash-safe, resumable long runs with retries and state — exactly the agent-runtime problem", "Temporal trains agents", "It provides GPUs", "It's a chat framework"], a: 0, e: "Agent durability is Temporal's sweet spot: steps survive crashes, retries are managed, state is durable." }
  ],

  "s11-6-1": [
    { q: "What is a vision-language model (VLM)?", t: "t", o: ["A model that takes images and text together and reasons/answers about the visual content", "A text-only model with a vision API key", "An image generator", "An OCR engine only"], a: 0, e: "VLMs (GPT-4V-class, Gemini, Qwen-VL) accept images + text — describing, comparing, extracting, reasoning over visuals." },
    { q: "What RAG-relevant use do VLMs unlock?", t: "t", o: ["Describing charts/scanned pages into text so visual knowledge becomes retrievable in text indexes", "Generating images for documents", "Replacing embeddings", "Faster PDF loading"], a: 0, e: "VLM as ingestion step: image → rich text description → normal text RAG. Knowledge locked in visuals becomes searchable." },
    { q: "What are the cost/latency implications of using VLMs in a pipeline?", t: "t", o: ["Images are token-expensive (many tokens per image) and slower — use selectively (ingestion-time, not per-query) where visual info matters", "VLMs are free", "Images cost less than text", "There are no latency effects"], a: 0, e: "Image tokens are pricey. Architecturally: pay at ingestion once, not at every query." }
  ],

  "s11-6-2": [
    { q: "What is OCR and when does it beat VLM-based extraction?", t: "t", o: ["Optical character recognition — converting text images to text; beats VLMs for high-volume plain text on cost/speed", "OCR is always better", "They're the same", "VLMs cannot read text"], a: 0, e: "OCR is cheap/fast for straightforward text; VLMs win on complex layouts/handwriting/understanding. Pipeline: detect need, choose tool." },
    { q: "Why do modern OCR pipelines often combine both (OCR + VLM)?", t: "t", o: ["OCR extracts text efficiently; VLMs fix structure/ambiguity and describe complex elements (tables, diagrams)", "VLMs verify spelling only", "OCR cannot run in the cloud", "Combination halves cost"], a: 0, e: "Hybrid: cheap text layer + VLM for the hard parts. Cost-aware routing between them." },
    { q: "What quality checks belong after OCR in a document pipeline?", t: "t", o: ["Confidence thresholds, number-format validation, spot-check sampling — corrupt digits in contracts/finance are catastrophic", "None — OCR is reliable", "Only spell-check", "Manual review of every page forever"], a: 0, e: "Trust but verify: confidence scores + domain validations (amounts, dates) + sampled human review on low confidence." }
  ],

  "s11-6-3": [
    { q: "What are the standard components of a speech-to-text (STT) pipeline?", t: "t", o: ["Audio capture → preprocessing → ASR model (e.g. Whisper) → transcript with timestamps/confidence", "Text → tokens", "Only a microphone", "Video encoding"], a: 0, e: "STT = ASR model over audio; modern defaults (Whisper-class) handle multilingual, noisy, long audio with word timestamps." },
    { q: "What does text-to-speech (TTS) quality depend on today?", t: "t", o: ["Naturalness models (neural TTS), prosody control, latency for interactive use, and voice consistency", "Only the speaker's microphone", "Text length only", "The operating system"], a: 0, e: "Neural TTS is near-human for many voices; interactive use adds the latency constraint — different models for real-time vs pre-rendered." },
    { q: "Why do voice agents need latency budgets under ~1 second?", t: "t", o: ["Human conversation tolerates sub-second turn-taking — longer delays break the illusion and cause talking over each other", "Latency doesn't matter for voice", "Networks are too slow anyway", "Only STT has latency"], a: 0, e: "The full loop (STT → LLM → TTS) must fit conversational rhythm: streaming STT + fast LLM TTFT + streaming TTS." }
  ],

  "s11-6-4": [
    { q: "What defines a voice agent (vs a chatbot)?", t: "t", o: ["Real-time audio loop: streaming STT → LLM → streaming TTS with turn-taking, interruption handling and barge-in support", "A chatbot with an audio attachment feature", "A TTS reader of static text", "A phone menu"], a: 0, e: "Voice agents are real-time systems: interruption (barge-in) and turn-taking are the hard, defining parts." },
    { q: "What is barge-in and why is it hard?", t: "t", o: ["The user interrupting the agent mid-speech — requires detecting speech while TTS plays, cancelling generation, and managing state cleanly", "A doorbell feature", "Speaking louder", "A recording flag"], a: 0, e: "Barge-in = echo cancellation + speech detection during playback + instant cancellation of the response pipeline." },
    { q: "What latency optimization is typical in voice agent stacks?", t: "t", o: ["Streaming every stage (STT partials, LLM token streaming, TTS sentence-level start) and predicting turn end", "Caching whole answers", "Skipping STT", "Recording and replaying"], a: 0, e: "Every stage streams and the pipeline starts before the user finishes — first audio out while STT is still finishing." }
  ],

  "s11-6-5": [
    { q: "What does real-time audio handling require beyond normal request/response APIs?", t: "t", o: ["Persistent connections (WebRTC/WebSocket), jitter/echo handling, streaming codecs and strict latency management", "Larger context windows", "Batch processing", "Higher temperature"], a: 0, e: "Real-time audio = continuous bidirectional media plumbing, not HTTP request/response. WebRTC/WebSocket + stream-aware LLM endpoints." },
    { q: "What are the practical providers for real-time voice AI today?", t: "t", o: ["Managed realtime voice APIs (OpenAI Realtime-class), or self-assembled stacks: STT + LLM + TTS with streaming glue", "Only traditional IVR systems", "Batch transcription only", "There are no options"], a: 0, e: "Two paths: integrated realtime APIs (fast to build) or best-of-breed assembled stacks (more control, more plumbing)." },
    { q: "What quality metric matters most for a real-time voice assistant?", t: "t", o: ["End-to-end conversational latency (turn-taking feel) plus accuracy under real conditions (noise, accents)", "The model's parameter count", "File size of recordings", "The voice's pitch"], a: 0, e: "Conversation feel = end-to-end latency + interruption correctness. Lab-quality metrics matter less than in-the-wild turn-taking." }
  ],

  "s11-7-1": [
    { q: "What is RLHF in one sentence?", t: "t", o: ["Reinforcement Learning from Human Feedback: training models to prefer outputs humans rate higher, via reward models and policy optimization", "A chatbot framework", "Fine-tuning on labeled text only", "A data labeling tool"], a: 0, e: "RLHF = the alignment pipeline that turned base models into assistants: human preferences → reward model → RL optimization." },
    { q: "What is DPO and why did it become popular?", t: "t", o: ["Direct Preference Optimization: aligning models directly from preference pairs without a separate reward model or RL loop — simpler and more stable", "A data preprocessing step", "A quantization method", "An embedding technique"], a: 0, e: "DPO = preference tuning without RL machinery: pairwise comparisons directly update the policy. The pragmatic alignment default." },
    { q: "What are PPO and GRPO known for?", t: "t", o: ["RL optimization algorithms: PPO = stable policy-gradient standard; GRPO = group-relative variant popular for reasoning models (DeepSeek-style)", "Tokenization schemes", "Serving frameworks", "Vector indexes"], a: 0, e: "PPO = the classic RL workhorse; GRPO = variant that compares within response groups, popularized for reasoning post-training." },
    { q: "What is a reward model?", t: "t", o: ["A model trained to score outputs by human preference, used as the optimization signal in RLHF", "The final chat model", "A loss function", "A moderation filter"], a: 0, e: "The reward model is the learned proxy for human judgment — RLHF optimizes against it (and inherits its blind spots)." }
  ],

  "s11-7-2": [
    { q: "What is reinforcement learning, in the ML sense?", t: "t", o: ["Learning by acting in an environment and receiving rewards, optimizing long-term behavior rather than mimicking labels", "Learning from static labeled pairs", " memorizing examples", "Unsupervised clustering"], a: 0, e: "RL = trial-and-error optimization toward rewards. Different from supervised imitation: the model explores and optimizes outcomes." },
    { q: "Where does RL show up in LLM engineering practice?", t: "t", o: ["Alignment post-training (RLHF/DPO variants) and training reasoning behaviors (RL on verifiable tasks like math/code)", "Prompt formatting", "Vector search", "Caching"], a: 0, e: "Practical touchpoints: preference alignment and outcome-rewarded reasoning training. Most engineers consume, few train." },
    { q: "Why 'only know what it is' for RL as an AI engineer?", t: "t", o: ["Depth matters when training pipelines/model development is your job; application engineers mostly need vocabulary to collaborate", "RL is obsolete", "It's illegal to learn more", "It only applies to games"], a: 0, e: "Know the concepts to converse and choose tools; go deep only if you enter model training work." }
  ],

  "s11-7-3": [
    { q: "What is GraphRAG?", t: "t", o: ["RAG over a knowledge graph: entities/relations extracted from documents enable multi-hop, relational questions plain vector RAG misses", "A graph database company", "Vector search with more dimensions", "A UI library"], a: 0, e: "GraphRAG adds structure: 'who influences whom across these documents' needs entity-relation traversal, not just similar chunks." },
    { q: "When does GraphRAG pay off over plain vector RAG?", t: "t", o: ["Relational/multi-hop questions and corpus-level summarization — where evidence is scattered across many connected facts", "Always — graphs are better", "Never", "Only for small corpora"], a: 0, e: "Vector RAG finds similar passages; graphs connect facts. Use graphs when questions are relational/aggregating." },
    { q: "What's the cost trade-off of GraphRAG?", t: "t", o: ["Expensive ingestion (LLM extraction of entities/relations, community building) in exchange for better relational answering", "It's free but slow to query", "It doubles storage only", "No trade-offs"], a: 0, e: "The cost moves to ingestion-time extraction (LLM-heavy). Worth it for relational question loads, overkill otherwise." }
  ],

  "s11-7-4": [
    { q: "What is model distillation?", t: "t", o: ["Training a smaller model to imitate a larger model's outputs (or internals) — capturing much of the capability at a fraction of cost/size", "Compressing model files with zip", "Removing layers randomly", "Quantization"], a: 0, e: "Teacher → student knowledge transfer: deploy cheaper/faster models with most of the teacher's task quality." },
    { q: "How does distillation complement quantization for deployment?", t: "t", o: ["Distillation shrinks the model itself (capability per size); quantization shrinks the representation — they combine for maximum efficiency", "They are alternatives that can't combine", "Both only reduce file size", "Quantization trains students"], a: 0, e: "Different levers: architecture/capability (distill) vs precision (quantize). Combined = small, fast, still-good models." },
    { q: "Why do providers offer 'distilled' or 'mini' models as products?", t: "t", o: ["Distilled models serve high-volume simple tasks at a fraction of the price/latency of the flagship", "They are more accurate", "They use less energy only", "Marketing only"], a: 0, e: "The economics: mini models win the cost/quality curve for easy tasks — the same routing logic you'd build yourself." }
  ],

  "s11-7-5": [
    { q: "What is the KV cache?", t: "t", o: ["Stored attention keys/values for already-processed tokens, so generation doesn't recompute them each step", "A cache of model weights", "A database cache", "Prompt storage in the cloud"], a: 0, e: "Autoregressive generation reuses past attention state: KV cache makes each new token cheap instead of O(n) recompute." },
    { q: "How does KV cache relate to prompt caching (provider-side)?", t: "t", o: ["Provider prompt caching preserves the computed KV state for a prompt prefix across requests, making repeated prefixes cheap/fast", "They are unrelated", "Prompt caching stores outputs", "KV cache is only for images"], a: 0, e: "Same principle at different levels: KV reuse within a generation; prefix caching reuses that state across requests." },
    { q: "Why does KV cache memory grow with context length and concurrency?", t: "t", o: ["Every token's keys/values are held per layer per head — long contexts × many concurrent requests multiply the memory bill", "It grows only with model size", "KV cache is constant", "Only long prompts affect it"], a: 0, e: "KV = layers × heads × tokens × concurrency. That's why serving memory budgeting centers on the cache, not just weights." }
  ],

  "s11-7-6": [
    { q: "What is model drift in production ML monitoring?", t: "t", o: ["Declining model performance as real-world data/behavior diverges from training assumptions", "Model weights corrupting on disk", "Version number changes", "GPU aging"], a: 0, e: "Same concept as earlier in MLOps: the world moves, models don't. Detection via monitored distributions + quality metrics." },
    { q: "How does data drift differ from model drift?", t: "t", o: ["Data drift = inputs change; model drift (performance drift) = the resulting quality decline — data drift is a common cause", "They're unrelated terms", "Model drift affects data", "Data drift only affects images"], a: 0, e: "Cause (data/concept shift) vs effect (quality decline). Monitor both: input distributions AND outcome quality." },
    { q: "What's the standard response playbook once drift is detected?", t: "t", o: ["Investigate the shifted segment, retrain/re-index/re-prompt as appropriate, and add the failure cases to your eval sets", "Ignore — drift is temporary", "Immediately retrain from scratch", "Roll back the data"], a: 0, e: "Diagnose → targeted fix (data, index, prompt or model) → fold the case into evals so the fix is verified and permanent." }
  ],

  "s11-7-7": [
    { q: "What is a CNN best known for?", t: "t", o: ["Convolutional Neural Networks for spatial data (images): local filters + pooling → translation-tolerant visual features", "Processing sequences of text", "Storing vectors", "Serving models"], a: 0, e: "CNNs = the vision workhorse before transformers: sliding filters capture local patterns, hierarchies build up to objects." },
    { q: "What is an RNN and why did transformers largely replace it?", t: "t", o: ["Recurrent networks process sequences step-by-step carrying hidden state; transformers replaced them because attention parallelizes and handles long-range dependencies better", "RNNs are faster", "RNNs are more accurate today", "Transformers cannot handle sequences"], a: 0, e: "Sequential recurrence vs parallel attention: transformers won on training efficiency and long-range modeling." },
    { q: "Why does an AI engineer still 'know what they are' for CNN/RNN?", t: "t", o: ["You'll meet them in docs, papers, interview questions and specialized domains (vision pipelines, audio) — vocabulary keeps you oriented", "They are deprecated everywhere", "They have no modern uses", "They are LLM competitors"], a: 0, e: "Conceptual literacy: CNNs = spatial feature extractors (still used in vision), RNNs = sequential legacy (and some niche streaming uses)." }
  ]
});
