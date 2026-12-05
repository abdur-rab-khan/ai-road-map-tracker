/* AI Engineer Learning Roadmap 2026 — structured data.
   Order matters. Do not reorder topics; progress is keyed by position (s<step>-<section>-<topic>). */
window.ROADMAP = {
  title: "AI Engineer Learning Roadmap 2026",
  tagline: "Follow the steps in order. Finish the \u201cMove on when\u201d line of a step before you start the next one. Expert means you can build it alone, debug it and explain it. Know means you understand it and can use it in a project.",
  steps: [
    {
      num: 1,
      title: "Python and Engineering Basics",
      level: "Expert",
      sections: [
        {
          title: "Python for Production",
          topics: [
            ["Python fundamentals", "Data types, lists, dictionaries, sets, loops, comprehensions, file handling"],
            ["Functions, classes, OOP", "Arguments, lambda, inheritance, dunder methods, dataclasses"],
            ["Type hints", "Optional, Union, generics, TypedDict, mypy or pyright"],
            ["Modules, packages, project structure", "Imports, __init__.py, pyproject.toml, real project layout"],
            ["Iterators, generators, decorators, context managers", "yield, custom decorators, with, contextlib"],
            ["Exception handling", "try/except/finally, custom exceptions, retry logic"],
            ["Logging", "Log levels, JSON logs, handlers"],
            ["Testing with pytest", "Fixtures, parametrize, mocking, test coverage"],
            ["Pydantic", "BaseModel, validators, nested models, pydantic-settings"],
            ["Package management with uv", "Virtual environments, lock files, run scripts"],
            ["Environment variables and secrets", ".env files, never commit keys"]
          ]
        },
        {
          title: "Git and GitHub",
          topics: [
            ["Branches and pull requests"],
            ["Merge, rebase, resolve conflicts"]
          ]
        },
        {
          title: "Python Data Tools (Know)",
          topics: [
            ["NumPy", "Arrays, shapes, indexing, broadcasting, math functions, reshape"],
            ["Pandas", "DataFrame, read CSV or JSON, filter, groupby, merge, missing values"],
            ["Jupyter Notebook", "Cells, markdown cells, notebook vs script"],
            ["Matplotlib", "Line, bar, scatter charts, subplots"]
          ]
        },
        {
          title: "Async Python (do this last in Step 1)",
          topics: [
            ["Async and await, asyncio", "Event loop, tasks, asyncio.gather, async HTTP (httpx), timeouts"],
            ["Threads vs async vs multiprocessing"]
          ]
        }
      ],
      milestone: "you build a Python app with modules, Pydantic checks, pytest tests, logging and async calls."
    },
    {
      num: 2,
      title: "Backend and Databases",
      level: "Expert",
      sections: [
        {
          title: "FastAPI",
          topics: [
            ["Routes, path and query values"],
            ["Request and response models"],
            ["Depends, routers, middleware"],
            ["Error handling, background tasks, lifespan events"],
            ["Testing with TestClient"]
          ]
        },
        {
          title: "REST API Design",
          topics: [
            ["HTTP methods and status codes"],
            ["Pagination and versioning"],
            ["OpenAPI docs"]
          ]
        },
        {
          title: "PostgreSQL",
          topics: [
            ["Tables, joins, indexes, transactions"],
            ["SQLAlchemy and Alembic migrations"],
            ["JSONB columns, connection pooling"]
          ]
        },
        {
          title: "Redis and Caching",
          topics: [
            ["Key-value data, TTL, cache patterns, Pub/Sub"]
          ]
        },
        {
          title: "Authentication and Authorization",
          topics: [
            ["API keys, JWT, OAuth basics, roles and permissions"]
          ]
        },
        {
          title: "Reliability Basics",
          topics: [
            ["Rate limiting (token bucket idea)"],
            ["Retries, exponential backoff, idempotent requests"],
            ["Background jobs and queues (Celery or RQ), job status, dead-letter queue"]
          ]
        },
        {
          title: "Docker and Docker Compose",
          topics: [
            ["Dockerfile for Python, small images"],
            ["Compose for app, PostgreSQL and Redis"],
            ["Env variables and volumes"]
          ]
        }
      ],
      milestone: "you build a FastAPI service with PostgreSQL, Redis, login, a background job and Docker Compose."
    },
    {
      num: 3,
      title: "LLM Engineering",
      level: "Expert",
      sections: [
        {
          title: "How LLMs Work",
          topics: [
            ["Tokens and tokenization"],
            ["Context window"],
            ["Temperature, top-p, top-k, max tokens, stop sequences"],
            ["Base model vs instruct model vs reasoning model"],
            ["Hallucinations, knowledge cut-off, long-context problems"]
          ]
        },
        {
          title: "LLM APIs",
          topics: [
            ["OpenAI API", "Messages and roles, model parameters, token usage"],
            ["Anthropic and Gemini APIs", "SDK setup, message and tool format differences"],
            ["OpenRouter", "One API for many models, fallback models"]
          ]
        },
        {
          title: "Prompt Design",
          topics: [
            ["System prompts"],
            ["Clear instructions and output format rules"],
            ["Few-shot prompting and chain of thought"],
            ["Prompt templates and prompt versioning"]
          ]
        },
        {
          title: "Structured Output",
          topics: [
            ["JSON mode and schema-based output"],
            ["Validate with Pydantic"],
            ["Retry when output is wrong"]
          ]
        },
        {
          title: "Streaming",
          topics: [
            ["Token streaming"],
            ["Partial JSON handling"],
            ["Stream to a UI (SSE) and WebSockets"]
          ]
        },
        {
          title: "Tool Calling",
          topics: [
            ["Write a tool schema"],
            ["Parse tool calls, run tools, return results"],
            ["Parallel tool calls and tool errors"]
          ]
        },
        {
          title: "Chat Design",
          topics: [
            ["Multi-turn chat and conversation history in a database"],
            ["Trim or summarize old messages"],
            ["Context management and token counting"]
          ]
        },
        {
          title: "Model Choice and Cost",
          topics: [
            ["Quality vs speed vs cost"],
            ["Small vs large, open vs closed models"],
            ["Prompt caching and cost per request logging"],
            ["429 and 5xx errors, backoff, fallback model, timeouts"]
          ]
        }
      ],
      milestone: "you build an AI chat backend with streaming, structured output, saved chats, model selection, cost logs and error handling."
    },
    {
      num: 4,
      title: "Embeddings and RAG",
      level: "Expert",
      sections: [
        {
          title: "Embeddings",
          topics: [
            ["What an embedding is"],
            ["Choosing an embedding model, dimensions, batch embedding"],
            ["Cosine similarity, dot product, top-k search"],
            ["Approximate search (HNSW, IVF)"]
          ]
        },
        {
          title: "Document Ingestion",
          topics: [
            ["PDF, HTML and Markdown parsing"],
            ["Tables and images in documents"],
            ["OCR for scanned files"],
            ["Clean and normalize text"]
          ]
        },
        {
          title: "Chunking",
          topics: [
            ["Fixed-size, sentence, paragraph and heading-based chunks"],
            ["Chunk overlap"],
            ["Test different chunk sizes"]
          ]
        },
        {
          title: "Vector Storage with pgvector",
          topics: [
            ["Vector columns, insert and query"],
            ["HNSW and IVFFlat indexes"],
            ["Combine with SQL filters"],
            ["Metadata filtering (source, page, date, user)"]
          ]
        },
        {
          title: "Better Retrieval",
          topics: [
            ["Hybrid search (BM25 and vector, RRF)"],
            ["Reranking (cross-encoders, reranking APIs)"],
            ["Query rewriting, multi-query search, use chat history"]
          ]
        },
        {
          title: "Answer Building",
          topics: [
            ["Context building (order, trim, remove duplicates)"],
            ["Citations and source links"],
            ["Reduce hallucinations (\"I don't know\" rule, low-score cut-off)"]
          ]
        },
        {
          title: "RAG Evaluation (basic, deeper in Step 6)",
          topics: [
            ["Retrieval recall and precision"],
            ["Faithfulness and answer relevance"],
            ["Compare chunking and settings"]
          ]
        }
      ],
      milestone: "you build a document chatbot with citations, hybrid search, reranking and a small test set."
    },
    {
      num: 5,
      title: "AI Agents",
      level: "Expert",
      sections: [
        {
          title: "Agent Basics",
          topics: [
            ["Think, act, observe loop"],
            ["ReAct pattern"],
            ["When to use an agent and when not to"]
          ]
        },
        {
          title: "Tools for Agents",
          topics: [
            ["Tool design and good tool descriptions"],
            ["Safe execution and tool timeouts"],
            ["Tool error handling (bad input, retry, clear errors to the model)"]
          ]
        },
        {
          title: "State and Memory",
          topics: [
            ["Short-term and long-term memory"],
            ["State storage and checkpointing"]
          ]
        },
        {
          title: "Planning and Workflows",
          topics: [
            ["Task breakdown"],
            ["Fixed workflow vs free agent"],
            ["Routing and branching"],
            ["Single-agent systems with many tools"]
          ]
        },
        {
          title: "Control and Safety Basics",
          topics: [
            ["Human-in-the-loop (approval, pause, resume, edit state)"],
            ["Stop rules: max steps, cost limits, repeated action detection"]
          ]
        },
        {
          title: "LangGraph",
          topics: [
            ["Graph, nodes, edges, state schema"],
            ["Conditional edges, checkpointers"],
            ["Streaming events, human approval nodes"]
          ]
        },
        {
          title: "MCP (Model Context Protocol)",
          topics: [
            ["Tools, resources, prompts"],
            ["Use an existing MCP server"],
            ["Build your own MCP server"]
          ]
        },
        {
          title: "Agent Tracing",
          topics: [
            ["Trace every step, replay failed runs"],
            ["LangSmith or Langfuse"]
          ]
        }
      ],
      milestone: "you build an agent with 3 or more tools, LangGraph state, an approval step and tracing."
    },
    {
      num: 6,
      title: "Evaluation and Monitoring",
      level: "Expert",
      sections: [
        {
          title: "Test Data",
          topics: [
            ["Collect real questions and write correct answers"],
            ["Edge cases and bad inputs"],
            ["Golden datasets in version control"],
            ["Test case design (happy path and failures)"]
          ]
        },
        {
          title: "Regression Testing",
          topics: [
            ["Run tests after every prompt or model change"],
            ["Compare old and new scores"]
          ]
        },
        {
          title: "Quality Checks",
          topics: [
            ["Answer correctness, faithfulness, groundedness"],
            ["Retrieval precision, recall, hit rate, MRR"],
            ["Citation accuracy"]
          ]
        },
        {
          title: "LLM-as-a-Judge",
          topics: [
            ["Judge prompts and scoring rubrics"],
            ["Judge bias"],
            ["Compare judge with human scores"]
          ]
        },
        {
          title: "Agent Evaluation",
          topics: [
            ["Task success"],
            ["Tool use checks"],
            ["Steps and cost per task"]
          ]
        },
        {
          title: "Human Review",
          topics: [
            ["Review sheets, feedback buttons"]
          ]
        },
        {
          title: "Speed and Cost Checks",
          topics: [
            ["p50 and p95 latency"],
            ["Cost per request"]
          ]
        },
        {
          title: "Pipelines and Monitoring",
          topics: [
            ["Custom evaluation pipelines and reports"],
            ["Ragas and DeepEval (Know)"],
            ["Langfuse or LangSmith, logs, metrics, alerts when quality drops"]
          ]
        }
      ],
      milestone: "you build an evaluation pipeline that tests several models and creates a report with failures."
    },
    {
      num: 7,
      title: "AI Security",
      level: "Expert",
      sections: [
        {
          title: "Attacks",
          topics: [
            ["Prompt injection"],
            ["Indirect prompt injection (hidden attacks in web pages, emails, files)"],
            ["Treat tool output as untrusted"]
          ]
        },
        {
          title: "Data Safety",
          topics: [
            ["Leaking system prompts and private data"],
            ["Remove secrets from prompts and logs"]
          ]
        },
        {
          title: "Safe Tools",
          topics: [
            ["Least privilege, read-only by default"],
            ["Input and output validation"],
            ["Sandboxed execution (limit files, network, time)"],
            ["Human approval for risky actions (delete, pay, send, deploy)"]
          ]
        }
      ],
      milestone: "you add permissions, validation and approval steps to your Step 5 agent."
    },
    {
      num: 8,
      title: "ML, Deep Learning and Hugging Face Basics",
      level: "Know",
      sections: [
        {
          title: "Machine Learning Basics",
          topics: [
            ["AI vs ML vs Deep Learning"],
            ["Supervised and unsupervised learning"],
            ["Features and labels, encoding, scaling"],
            ["Train, validation and test split"],
            ["Overfitting, underfitting, bias and variance, regularization"],
            ["Data leakage"],
            ["Linear and logistic regression"],
            ["Decision trees, random forests, gradient boosting idea"],
            ["Accuracy, precision, recall, F1, confusion matrix, MAE, MSE, RMSE, ROC-AUC"],
            ["Cross-validation and hyperparameter tuning"],
            ["Scikit-learn: fit, predict, transform, pipelines, joblib"]
          ]
        },
        {
          title: "Deep Learning and NLP Basics",
          topics: [
            ["Neurons, weights, biases, layers, forward pass"],
            ["Activation functions (ReLU, sigmoid, tanh, softmax)"],
            ["Loss functions (MSE, cross-entropy)"],
            ["Backpropagation idea"],
            ["Gradient descent, learning rate, batch size, epochs, Adam"],
            ["Transformers: self-attention, multi-head attention, positional encoding, encoder and decoder"],
            ["Tokenization: BPE, subword, special tokens"],
            ["Text embeddings idea: Word2Vec, sentence embeddings, TF-IDF"]
          ]
        },
        {
          title: "PyTorch",
          topics: [
            ["Tensors, shapes, reshape, permute, broadcasting"],
            ["Autograd"],
            ["Dataset and DataLoader"],
            ["nn.Module, training loop, validation loop"],
            ["Save and load models (state_dict)"],
            ["GPU basics"]
          ]
        },
        {
          title: "Hugging Face",
          topics: [
            ["Model Hub, model cards, licenses"],
            ["Transformers pipeline()"],
            ["Tokenizers, padding, truncation, chat templates"],
            ["Load and run models, generation settings"],
            ["Datasets library"],
            ["Sentence-transformers"],
            ["Inference API and endpoints"],
            ["Spaces and Gradio demo"],
            ["Access tokens and pushing a model"]
          ]
        }
      ],
      milestone: "you train one Scikit-learn model, one small PyTorch model, and run a Hugging Face model in a script."
    },
    {
      num: 9,
      title: "Deployment and Cloud",
      level: "Expert",
      sections: [
        {
          title: "CI/CD",
          topics: [
            ["GitHub Actions"],
            ["Run tests on every push"],
            ["Build and push Docker images"],
            ["Auto deploy"],
            ["Run evals in the pipeline"]
          ]
        },
        {
          title: "One Cloud Platform (AWS or GCP)",
          topics: [
            ["Compute (VM or container service)"],
            ["Managed database"],
            ["Networking basics"],
            ["IAM and permissions"],
            ["Secrets manager"],
            ["Deploy a FastAPI container"],
            ["Domain and HTTPS"],
            ["Object storage (upload and download files)"]
          ]
        },
        {
          title: "Monitoring",
          topics: [
            ["Central logs"],
            ["Metrics and dashboards"],
            ["Error tracking"]
          ]
        }
      ],
      milestone: "your project runs on the cloud with CI/CD, logs and a public link."
    },
    {
      num: 10,
      title: "AI System Design and Final Projects",
      level: "Expert",
      sections: [
        {
          title: "System Design Topics",
          topics: [
            ["AI application architecture (frontend, API, model, database, queue)"],
            ["RAG system design (ingestion, search, scale)"],
            ["Agent system design (workers, queues, state storage)"],
            ["AI API design (streaming endpoints, request limits)"],
            ["Queue-based design for long jobs"],
            ["Caching for AI (prompt, answer, embedding caches)"],
            ["Latency optimization (stream early, parallel calls, smaller models)"],
            ["Cost optimization (model routing, trim context, batch work)"],
            ["Reliability (fallback models, retries, graceful errors)"]
          ]
        },
        {
          title: "Design Practice",
          topics: [
            ["ChatGPT-like app"],
            ["Document RAG system"],
            ["AI coding agent"],
            ["Multi-agent research system"],
            ["AI customer support system"],
            ["AI evaluation platform"]
          ]
        },
        {
          title: "Portfolio Projects",
          topics: [
            ["RAG document chatbot with citations and evaluation report"],
            ["Agent with 3 or more tools and approval step"],
            ["AI chat backend with streaming and cost logs"],
            ["Evaluation pipeline that compares models"],
            ["One full product with Next.js or React UI, FastAPI, Docker and cloud"],
            ["README with architecture diagram and demo video for each project"]
          ]
        }
      ],
      milestone: "you can explain your project design, trade-offs, cost and failure handling in an interview."
    },
    {
      num: 11,
      title: "Learn When You Need It",
      level: "Know",
      parallel: true,
      note: "Learn these in any order, only when a project or job needs them.",
      sections: [
        {
          title: "Other Frameworks and Tools",
          topics: [
            ["LlamaIndex, LangChain"],
            ["OpenAI Agents SDK, Google ADK, PydanticAI"],
            ["CrewAI and AutoGen (just know them)"],
            ["Chroma, Qdrant, Pinecone, FAISS"]
          ]
        },
        {
          title: "Multi-Agent Systems",
          topics: [
            ["Supervisor and worker agents"],
            ["Agent hand-off and shared state"],
            ["When one agent is enough"]
          ]
        },
        {
          title: "Fine-Tuning",
          topics: [
            ["Fine-tuning vs RAG, when to fine-tune"],
            ["Dataset preparation"],
            ["Supervised fine-tuning (SFT)"],
            ["LoRA, QLoRA, PEFT"],
            ["Hugging Face Trainer, TRL, Unsloth"],
            ["Evaluate before and after"],
            ["Experiment tracking (Weights & Biases or MLflow)"]
          ]
        },
        {
          title: "Model Serving and GPU",
          topics: [
            ["Ollama and local models"],
            ["vLLM and OpenAI-compatible APIs"],
            ["Quantization (8-bit, 4-bit, GGUF)"],
            ["GPU memory basics"],
            ["Batch inference"],
            ["Time to first token, tokens per second, load testing"]
          ]
        },
        {
          title: "MLOps and Infrastructure",
          topics: [
            ["MLflow and experiment tracking"],
            ["Model and dataset versioning"],
            ["Model monitoring and drift idea"],
            ["Kubernetes basics"],
            ["Terraform basics"],
            ["Temporal or Airflow basics"]
          ]
        },
        {
          title: "Multimodal AI",
          topics: [
            ["Vision language models"],
            ["OCR"],
            ["Speech to text and text to speech"],
            ["Voice agents"],
            ["Real-time audio"]
          ]
        },
        {
          title: "Advanced Topics (Only Know What They Are)",
          topics: [
            ["RLHF, DPO, PPO, GRPO, reward models"],
            ["Reinforcement learning"],
            ["Graph RAG"],
            ["Model distillation"],
            ["KV cache"],
            ["Model drift and data drift"],
            ["CNN and RNN"]
          ]
        }
      ]
    },
    {
      num: 12,
      title: "Maths",
      level: "Know",
      parallel: true,
      note: "Study a little each week. Do not stop your main steps for maths. Start with 12.1 when you begin Step 3.",
      sections: [
        {
          title: "Start with Step 3",
          topics: [
            ["Basic algebra, functions and graphs"],
            ["Exponents and logarithms"],
            ["Vectors, dot product, vector normalization (helps with embeddings)"]
          ]
        },
        {
          title: "Add with Step 4",
          topics: [
            ["Matrices and matrix multiplication"],
            ["Basic probability and conditional probability"],
            ["Mean, median, variance, standard deviation"]
          ]
        },
        {
          title: "Add with Step 8",
          topics: [
            ["Derivatives, partial derivatives, chain rule"],
            ["Gradients and gradient descent"],
            ["Learning rate and loss surface idea"],
            ["Entropy, cross-entropy, KL divergence idea"]
          ]
        },
        {
          title: "Before Fine-Tuning (Step 11.3)",
          topics: [
            ["Bayes rule, distributions, sampling and bias"],
            ["Eigenvalues idea"],
            ["Optimization basics"]
          ]
        }
      ]
    }
  ]
};

/* Build a flat, id-ed index. IDs are positional so progress survives text edits. */
window.buildIndex = function () {
  var steps = [], flat = [], byId = {};
  window.ROADMAP.steps.forEach(function (step) {
    var s = {
      num: step.num,
      title: step.title,
      level: step.level,
      parallel: !!step.parallel,
      note: step.note || null,
      milestone: step.milestone || null,
      sections: []
    };
    step.sections.forEach(function (sec, si) {
      var section = { title: sec.title, num: si + 1, topics: [] };
      sec.topics.forEach(function (t, ti) {
        var topic = {
          id: "s" + step.num + "-" + (si + 1) + "-" + (ti + 1),
          title: t[0],
          detail: t[1] || null,
          stepNum: step.num,
          stepTitle: step.title,
          sectionTitle: sec.title,
          sectionNum: si + 1,
          level: step.level,
          parallel: !!step.parallel
        };
        section.topics.push(topic);
        flat.push(topic);
        byId[topic.id] = topic;
      });
      s.sections.push(section);
    });
    steps.push(s);
  });
  return { steps: steps, flat: flat, byId: byId };
};
