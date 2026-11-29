export const resumeData = {
  personal: {
    name: "Sparsh Gupta",
    firstName: "Sparsh",
    lastName: "Gupta",
    role: "Data Scientist",
    roles: ["AI agents", "RAG systems", "voice AI", "fine-tuned LLMs"],
    about: [
      "I'm a Data Scientist in Gurugram working across Generative AI, Agentic AI and Machine Learning. I like taking an idea from a notebook all the way to something real people use every day.",
      "Day to day that means building LLM agents and RAG systems, fine-tuning language and speech models, and serving large models efficiently, like a 70B LLM on H200 GPUs. One of my favourite projects so far has been real-time voice agents that answer actual phone calls.",
    ],
    stats: [
      { value: 500, suffix: "+", label: "concurrent calls handled" },
      { value: 20000, suffix: "+", label: "AI conversations every day" },
      { value: 600, suffix: " ms", label: "caller stops → agent replies" },
      { value: 70, suffix: "B", label: "parameter LLM served on H200" },
    ],
    headline: "I build voice agents that pick up the phone.",
    intro:
      "Data Scientist at Whilter.AI. I build real-time voice AI for two major airlines, covering streaming ASR → LLM → TTS with function calling, from the model side down to the infrastructure.",
    scale:
      "In production these agents handle 500+ concurrent calls and 20,000+ conversations a day, at about 600 ms from the caller finishing to the agent replying.",
    location: "Gurugram, India",
    email: "sparsh2580@gmail.com",
    social: {
      github: "https://github.com/SprshGupta",
      linkedin: "http://linkedin.com/in/sparsh-gupta-a0bb5b231",
    },
  },

  experience: [
    {
      company: "Whilter.AI",
      role: "Data Scientist",
      location: "Gurugram, India",
      period: "July 2024 – Present",
      highlights: [
        "Architected and deployed multilingual Voice AI systems for two major airlines, supporting 500+ concurrent calls and 20,000+ daily conversations with approximately 600 ms end-to-end latency.",
        "Fine-tuned multilingual STT and TTS models and engineered real-time conversational AI pipelines integrating VAD, LLMs, tool calling and telephony systems.",
        "Deployed and optimized a 70B open-source LLM on NVIDIA H200 GPUs using vLLM, focusing on inference throughput, GPU memory utilization and scalable model serving.",
        "Developed enterprise-grade RAG, Agentic AI and Vision-Language Model (VLM) solutions for document analysis, contextual knowledge retrieval and conversational workflows across Microsoft Teams and WhatsApp.",
        "Developed AI-powered hyper-personalization and dynamic creative generation for a leading insurance marketplace, enabling automated customer-specific marketing communications.",
        "Engineered enterprise finance automation for forecasting, reconciliation and incentive calculations, with programmatic evaluation, randomized testing and deterministic validation.",
      ],
    },
  ],

  projects: [
    {
      title: "Real-time conversational AI for airline operations",
      description:
        "A multilingual voice platform integrating VAD, STT, LLMs, TTS and enterprise APIs. Semantic turn detection, interruption handling, DTMF, noise suppression and real-time telephony integrations for low-latency calls at scale.",
      stack: ["Pipecat", "LiveKit", "Genesys", "Ultravox", "Azure TTS"],
      links: [],
    },
    {
      title: "Multimodal document intelligence and agentic RAG",
      description:
        "An end-to-end multimodal RAG system using Vision-Language Models for document understanding, semantic extraction and visual reasoning. Hybrid retrieval combines BM25 and dense vectors, with agentic orchestration, dynamic tool calling and grounded answers.",
      stack: ["VLMs", "BM25 + dense retrieval", "LangGraph", "FastAPI"],
      links: [],
    },
    {
      title: "Domain-specific SLM fine-tuning and inference",
      description:
        "Fine-tuned small language models with LoRA and PEFT, and explored knowledge distillation from larger LLMs to cut production GPU requirements while keeping inference cost-efficient and scalable.",
      stack: ["LoRA", "PEFT", "Distillation", "vLLM"],
      links: [{ label: "LLM fine-tuning code", href: "https://github.com/SprshGupta/llm-finetuning" }],
    },
    {
      title: "Multilingual speech synthesis and zero-shot voice cloning",
      description:
        "Fine-tuned XTTS on 100+ hours of curated multilingual speech, with pipelines for audio preprocessing, speaker conditioning, training and evaluation. Tuned streaming inference, pronunciation consistency and generation latency.",
      stack: ["XTTS v2", "F5-TTS", "Fish Speech", "PyTorch"],
      links: [
        { label: "XTTS fine-tuning", href: "https://github.com/SprshGupta/XTTS_Finetuning" },
        { label: "Fish Speech Hindi LoRA", href: "https://github.com/SprshGupta/Fish_Speech" },
      ],
    },
  ],

  skills: [
    { category: "Generative and agentic AI", items: ["LLMs", "SLMs", "VLMs", "RAG", "Agent orchestration", "Tool calling", "Prompt engineering", "LangChain", "LangGraph"] },
    { category: "Fine-tuning and optimization", items: ["PEFT", "LoRA", "QLoRA", "Knowledge distillation", "Quantization"] },
    { category: "Machine learning", items: ["Supervised and unsupervised learning", "Reinforcement learning", "NLP", "Computer vision", "Recommender systems", "Feature engineering", "XGBoost", "LightGBM"] },
    { category: "Voice and conversational AI", items: ["Speech-to-Text", "Text-to-Speech", "Voice Activity Detection", "Whisper", "Voice cloning", "Pipecat", "LiveKit"] },
    { category: "Frameworks", items: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face Transformers", "OpenCV"] },
    { category: "Data", items: ["Python", "SQL", "Pandas", "NumPy", "PySpark", "Matplotlib", "Seaborn"] },
    { category: "Retrieval and storage", items: ["PostgreSQL", "MongoDB", "Redis", "Pinecone", "FAISS", "BM25", "Hybrid search"] },
    { category: "MLOps and cloud", items: ["vLLM", "ONNX Runtime", "Docker", "Linux", "Git", "FastAPI", "MLflow", "CI/CD", "AWS (EC2, S3, SageMaker)", "Azure", "Azure AI Foundry"] },
  ],

  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Galgotias University",
    period: "2021 – 2025",
    score: "CGPA 8.57 / 10",
  },
};
