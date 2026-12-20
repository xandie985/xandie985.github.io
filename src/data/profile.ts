import type { CityId } from '../scripts/cityFlight';

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  kind: 'email' | 'github' | 'linkedin' | 'kaggle' | 'medium' | 'leetcode';
}

export interface SkillGroup {
  domain: string;
  code: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  cityId: CityId;
  logo: string;
  logoAlt: string;
  highlights: {
    title: string;
    detail: string;
  }[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  cityId: CityId;
  logo: string;
  logoAlt: string;
  details: string;
  thesisTitle?: string;
  thesisUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge?: string;
  url: string;
}

export interface WritingItem {
  title: string;
  summary: string;
  platform: string;
  date: string;
  url: string;
}

export const PROFILE = {
  name: 'Sandeep Kumar Kushwaha',
  handle: 'xandie985',
  monogram: 'SK',
  role: 'AI Researcher',
  organization: 'Fondazione Bruno Kessler (FBK)',
  location: 'Trento, Italy',
  coordinates: 'TRENTO · 46.07°N 11.12°E',
  locationUrl: 'https://maps.app.goo.gl/x3WDdNocLJrjRvnp7',
  avatar: '/images/avatar.png',
  headline: 'Engineering Grounded Agentic AI Systems from ESA Space Operations to Edge Inference.',
  summary:
    'AI/ML Engineer with 7+ years of software and ML experience (5+ years in NLP, LLMs, RAG, and time-series forecasting). Currently building multi-agent, MCP-based LLM products for ESA/DLR space operations—from architecture and evaluation to on-prem Kubernetes deployment—and contributing to open-source forecasting libraries (sktime, pytorch-forecasting).',
  stats: [
    { value: '7+ yrs', label: 'Software & AI/ML' },
    { value: '~90 GB', label: 'ESA Campaign Scale (TIDE)' },
    { value: '353★', label: 'Data Scientist Roadmap' },
    { value: 'Top 0.31%', label: 'Genpact–Google Hackathon' },
  ],
  languages: [
    { name: 'English', level: 'C1 · Fluent' },
    { name: 'Italian', level: 'A2 · Spoken' },
    { name: 'German', level: 'A1 · Basic' },
  ],
  interests: [
    'Digital illustration',
    'Sketching & painting',
    'Football',
    'Badminton',
    'Boxing',
  ],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    handle: 'sandeepkumar998855@gmail.com',
    url: 'mailto:sandeepkumar998855@gmail.com',
    kind: 'email',
  },
  {
    label: 'GitHub',
    handle: '@xandie985',
    url: 'https://github.com/xandie985',
    kind: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'in/xandie985',
    url: 'https://www.linkedin.com/in/xandie985/',
    kind: 'linkedin',
  },
  {
    label: 'Kaggle',
    handle: 'sandeepkumarkushwaha',
    url: 'https://www.kaggle.com/sandeepkumarkushwaha',
    kind: 'kaggle',
  },
  {
    label: 'Medium',
    handle: '@sandeepkumar998855',
    url: 'https://medium.com/@sandeepkumar998855',
    kind: 'medium',
  },
  {
    label: 'LeetCode',
    handle: 'sandeepkumar998855',
    url: 'https://leetcode.com/u/sandeepkumar998855/',
    kind: 'leetcode',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'Agentic AI & LLMs',
    code: 'SYS-01',
    items: [
      'LLMs',
      'Agentic AI',
      'Multi-Agent Systems',
      'RAG / GraphRAG',
      'LLM Evaluation',
      'Human-in-the-loop Agents',
      'LangGraph',
      'LangChain',
      'MCP (FastMCP)',
      'AG-UI',
      'DSPy',
      'Langfuse',
      'LangSmith',
      'NVIDIA NeMo Guardrails',
      'Microsoft Presidio',
      'Drain3',
    ],
  },
  {
    domain: 'LLM Serving & Core ML',
    code: 'SYS-02',
    items: [
      'llama.cpp',
      'llama-swap',
      'Ollama',
      'Qwen3',
      'Gemma',
      'gpt-oss',
      'Llama',
      'Mistral',
      'PEFT',
      'Quantization',
      'Fine-Tuning',
      'Transformers',
      'PII Detection',
      'Computer Vision',
      'Federated Learning',
      'Time-Series Analysis',
      'Anomaly Detection',
      'NER',
    ],
  },
  {
    domain: 'ML Frameworks & Web',
    code: 'SYS-03',
    items: [
      'PyTorch',
      'PyTorch Lightning',
      'PyTorch Forecasting',
      'sktime',
      'DSIPTS',
      'Scikit-learn',
      'CatBoost',
      'Flower',
      'BERT',
      'RoBERTa',
      'FastAPI',
      'Flask',
      'Celery',
      'Dash',
      'Next.js',
      'MLflow',
    ],
  },
  {
    domain: 'MLOps, DevOps & Cloud',
    code: 'SYS-04',
    items: [
      'Kubernetes',
      'Helm',
      'Flux (GitOps)',
      'Kustomize',
      'k3s',
      'k9s',
      'Kubeflow',
      'Vault',
      'Docker',
      'docker-compose',
      'Terraform',
      'AWS',
      'GCP',
      'GitHub Actions',
      'GitLab CI',
      'Prometheus',
      'Grafana',
      'Loki',
      'Tempo',
      'Ruff',
      'pre-commit',
    ],
  },
  {
    domain: 'Data, Graphs & Storage',
    code: 'SYS-05',
    items: [
      'PostgreSQL',
      'CloudNativePG',
      'PostgREST',
      'Neo4j + Cypher',
      'Relate Graph DB',
      'Weaviate (Hybrid Search)',
      'MinIO',
      'MongoDB',
      'Databricks',
      'Redis',
      'RabbitMQ',
      'DVC',
      'Label Studio',
      'OCR (Tesseract, DICOM)',
    ],
  },
  {
    domain: 'Languages & Tooling',
    code: 'SYS-06',
    items: [
      'Python',
      'Java',
      'C++',
      'C',
      'TypeScript',
      'REST APIs',
      'ETL',
      'Sphinx',
      'Git',
      'Git LFS',
      'uv',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI Researcher',
    company: 'Fondazione Bruno Kessler (FBK)',
    location: 'Trento, Italy',
    period: 'Jan 2025 – Present',
    current: true,
    cityId: 'trento',
    logo: '/logos/fbk.png',
    logoAlt: 'Fondazione Bruno Kessler logo',
    highlights: [
      {
        title: 'STVV — TIDE LLM Log-Deviation Analyzer (H1)',
        detail:
          'Led end-to-end delivery of a two-layer ESA CI/CD validation analyzer combining a deterministic evidence layer (Drain3 template mining, sequence diffing, editable noise glossary) with an LLM root-cause agent and LLM-built LogProfiles (≥95% parse coverage). Built around GitLab/Diff MCP servers and async MinIO/Neo4j jobs, scaling to ~90 GB PULSE campaigns (124 deviations in ~4–5 min) and targeting 50–70% less manual review.',
      },
      {
        title: 'STVV — TRAI Traceability Assistant (H5), AURA (H2) & ESA Validation',
        detail:
          'Led end-to-end delivery of a LangGraph supervisor coordinating 5 specialist ReAct sub-agents with human-in-the-loop plan approval, versioned Markdown skills, a 20-tool Neo4j MCP server (FastMCP), hybrid Weaviate GraphRAG with PDF-passage citations, per-user PostgreSQL memory (180-day TTL), AG-UI/Next.js UI, sandboxed code sidecar, and Langfuse tracing. Built AURA-Creator for Jira/Zephyr test generation (assisted on AURA-Helper), authored H1/H5 validation docs, passed ESA SVS tests (TC-001–TC-008), and demoed to the ~40-person ESA/DLR consortium.',
      },
      {
        title: 'On-Prem LLM Serving & Kubernetes Platform',
        detail:
          'Worked closely with the platform team on Kubernetes deployments (Kustomize/GitLab CI on staging; Helm, Flux GitOps, and Vault on ESA ESOC production), serving open-weight LLMs with llama.cpp + llama-swap behind HAProxy on time-shared H100 GPUs (Qwen3.6-35B-A3B MoE, Qwen3.5-4B, Qwen3-Embedding-4B; benchmarked gpt-oss-120b), and operating Prometheus/Grafana/Loki/Tempo plus Neo4j, Weaviate, CloudNativePG, and MinIO.',
      },
      {
        title: 'AISHGO / AIIA — Ground-Station Incident Assistant & Evaluation (ESA/DLR)',
        detail:
          'Built the core LangGraph incident assistant in production at ESA ESTRACK & DLR Weilheim (~40 users; ~150 daily emails): expert routing, metadata auto-filtering, document/hallucination graders, multimodal PDF/image support, incident-closure/similarity/classifier agents, and a GDPR anonymisation agent (regex + DSPy LLM). Built multi-metric RAG and PII harnesses (Qwen3-8B 87% vs gpt-oss-20B 76% and Llama-3.1-8B 70%; PII F1 0.95 emails / 0.93 phones); assisted on Kubeflow ingestion, 6-node GPU K8s ops (H100/A30), ESA/DLR flavours, and workshops. Work presented at SpaceOps 2025.',
      },
      {
        title: 'Open Source — DSIPTS, pytorch-forecasting v2 & sktime',
        detail:
          'Redesigned the DSIPTS D1/D2 data pipeline for memory-constrained, multi-group time series and built the PyTorch Lightning TSDataModule aligned with pytorch-forecasting v2. Added Monash benchmark integration tests, migrated CI from GitLab to GitHub Actions (Ruff, pre-commit, pyproject.toml), published Sphinx docs, represented DSIPTS in weekly API-redesign meetings with sktime core devs (2025 sktime mentorship programme), and guided new team members.',
      },
      {
        title: 'Fleet Efficiency Optimization (Milan Bus System)',
        detail:
          'Assisted a team of researchers in engineering and deploying an ML-driven route optimization system on the Flotta architecture using time-series modeling, CatBoost, FastAPI, Dash, and Docker.',
      },
    ],
    tags: ['LangGraph', 'FastMCP', 'Neo4j', 'Weaviate', 'llama.cpp', 'Kubernetes', 'Flux GitOps', 'DSPy', 'sktime'],
  },
  {
    role: 'AI & ML Engineer',
    company: 'Upwork & Contract',
    location: 'Remote, Italy',
    period: 'Jul 2024 – Dec 2024',
    cityId: 'milan',
    logo: '/logos/upwork.svg',
    logoAlt: 'Upwork logo',
    highlights: [
      {
        title: 'Automated Content Generation for Restaurants',
        detail:
          'Built an end-to-end content generation platform boosting marketing engagement by 35% across menus and social channels using NLP, OCR, Celery, Docker, REST APIs, and unit tests.',
      },
      {
        title: 'Medical RAG Chatbot',
        detail:
          'Built a Retrieval-Augmented Generation chatbot for medical inquiries achieving 92% evaluated accuracy across Tarmed tariff and hospital report workflows, using LangSmith for monitoring, NVIDIA NeMo Guardrails for safety, DVC for versioning, and AWS.',
      },
      {
        title: 'Federated Learning for Medical Data',
        detail:
          'Developed a modular medical data processing pipeline for a federated learning platform supporting secure metadata extraction and federability assessment across DICOM, JSON, and CSV datasets with automated CI/CD.',
      },
    ],
    tags: ['RAG', 'LangSmith', 'NeMo Guardrails', 'Flower', 'DVC', 'AWS', 'Celery', 'DICOM'],
  },
  {
    role: 'Data Scientist',
    company: 'Wenda SRL',
    location: 'Bologna, Italy',
    period: 'Apr 2022 – Jul 2024',
    cityId: 'bologna',
    logo: '/logos/wenda.svg',
    logoAlt: 'Wenda SRL logo',
    highlights: [
      {
        title: 'Enterprise RAG & LLM Workflows',
        detail:
          'Led development and deployment of a RAG-based chatbot, improving information retrieval efficiency by 40% via LLM fine-tuning, PEFT, and quantization.',
      },
      {
        title: 'Multimodal Document Extraction',
        detail:
          'Directed end-to-end dataset curation, fine-tuning, and deployment of NLP/CV extraction pipelines across documents, images, and text, achieving a 98% extraction success rate and reducing client processing costs by 80%.',
      },
      {
        title: 'Multilingual Email Processing Pipeline',
        detail:
          'Built a transformer-based entity extraction and automated labeling pipeline for multilingual emails (+25% accuracy), and benchmarked fine-tuned LLMs across production workloads.',
      },
    ],
    tags: ['Transformers', 'PEFT', 'Quantization', 'NER', 'Computer Vision', 'OCR', 'RAG'],
  },
  {
    role: 'Machine Learning Engineer Intern',
    company: 'Proceedit',
    location: 'Barcelona, Spain',
    period: 'Sep 2021 – Mar 2022',
    cityId: 'barcelona',
    logo: '/logos/proceedit.png',
    logoAlt: 'Proceedit logo',
    highlights: [
      {
        title: 'S&P 500 Stock Return Forecasting',
        detail:
          'Optimized time-series forecasting models achieving 76% directional accuracy on historical S&P 500 backtests.',
      },
      {
        title: 'Cryptocurrency Price Prediction',
        detail:
          'Developed sentiment-aware forecasting models incorporating Twitter sentiment analysis, improving prediction accuracy by 20% and reducing inference latency by 27%.',
      },
    ],
    tags: ['Time-Series', 'Sentiment Analysis', 'Python', 'Scikit-learn'],
  },
  {
    role: 'Senior Software Engineer',
    company: 'GlobalLogic (Hitachi)',
    location: 'Bangalore, India',
    period: 'Jul 2018 – Dec 2020',
    cityId: 'bangalore',
    logo: '/logos/globallogic.png',
    logoAlt: 'GlobalLogic logo',
    highlights: [
      {
        title: 'NLP-Driven Patent Analysis',
        detail:
          'Built a topic-modeling analysis tool over the WIPO patent database to surface trends and classify sectors, saving nearly 50% of manual research hours per month.',
      },
      {
        title: 'QA Automation Framework',
        detail:
          'Engineered a UI and API test automation framework, reducing manual testing effort by 25% and defect leakage by 25%; collaborated with clients and mentored interns.',
      },
    ],
    tags: ['NLP', 'Topic Modeling', 'Java', 'Python', 'Test Automation'],
  },
  {
    role: 'Summer Research Intern',
    company: 'National Chung Cheng University',
    location: 'Taiwan',
    period: 'Dec 2017 – Mar 2018',
    cityId: 'chiayi',
    logo: '/logos/nccu.png',
    logoAlt: 'National Chung Cheng University logo',
    highlights: [
      {
        title: 'Real-Time Traffic Sign Detection',
        detail:
          'Improved SSD-based traffic sign detection performance by 15% through dataset augmentation, hyperparameter tuning, and model optimization.',
      },
    ],
    tags: ['Computer Vision', 'SSD', 'CNN', 'Data Augmentation'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.Sc. in Artificial Intelligence',
    institution: 'University of Bologna',
    location: 'Italy',
    period: 'Sep 2020 – Mar 2023',
    grade: '102/110',
    cityId: 'bologna-edu',
    logo: '/logos/unibo.png',
    logoAlt: 'University of Bologna seal',
    details: 'Specializations: Natural Language Processing, Computer Vision, Deep Learning, Machine Learning.',
    thesisTitle: 'Automating Document Processing in the Supply Chain with NER & Transformer-based IE methods',
    thesisUrl: 'https://amslaurea.unibo.it/28637/',
  },
  {
    degree: 'B.E. in Computer Science & Technology',
    institution: 'Chitkara University',
    location: 'India',
    period: 'Aug 2014 – Jun 2018',
    grade: '77.2/100',
    cityId: 'chandigarh',
    logo: '/logos/chitkara.svg',
    logoAlt: 'Chitkara University logo',
    details: 'Key Subjects: Advanced Data Structures, DBMS, AI & Expert Systems, Statistics.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Genpact – Google Sustainability Hackathon',
    issuer: 'MachineHack',
    badge: 'Top 0.31%',
    url: 'https://machinehack.com/hackathons/genpact_google_for_developer_sustainability_hackathon_lets_crack_the_climate_resilience_code/overview',
  },
  {
    title: 'Honours in Applied Data Science',
    issuer: 'WorldQuant University',
    badge: 'Credly Verified',
    url: 'https://www.credly.com/badges/f0082b01-a1cc-4d9d-900e-ce620a605794',
  },
  {
    title: 'Advanced Data Analytics',
    issuer: 'Google (Coursera)',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/Z7Z2KSZ8BNLF',
  },
  {
    title: 'TensorFlow on GCP',
    issuer: 'Google (Coursera)',
    url: 'https://coursera.org/share/7dc5a74734e9ef86871c7d3a87b2646b',
  },
  {
    title: 'Feature Engineering',
    issuer: 'Google (Coursera)',
    url: 'https://coursera.org/share/2ecdeb861c9dc7a4d56cf72e89f2b3fb',
  },
  {
    title: 'Launching into ML',
    issuer: 'Google (Coursera)',
    url: 'https://coursera.org/share/72130dd8bd06bc8f74e133303943174c',
  },
  {
    title: 'Statistical Inference',
    issuer: 'Johns Hopkins University (Coursera)',
    url: 'https://www.coursera.org/account/accomplishments/verify/NHRF58A7LFNB',
  },
];

export const WRITING: WritingItem[] = [
  {
    title: 'Choosing the Right PDF-to-Markdown Tool for LLMs: Docling, Unstructured & PyMuPDF4LLM',
    summary:
      'Head-to-head benchmark on an official university admissions PDF comparing text yield, table integrity, processing speed, link preservation, and RAG chunking readiness.',
    platform: 'Medium',
    date: 'Jul 2026',
    url: 'https://medium.com/@sandeepkumar998855/choosing-the-right-pdf-to-markdown-tool-for-llms-a-head-to-head-comparison-docling-unstrucutred-696d53d78e0c',
  },
  {
    title: '500 Million Farmers, One Fragile Phone Line',
    summary:
      'Why agricultural AI must work offline on consumer phones, detailing the design of Kisan-Sathi with on-device Gemma 4 E2B, whisper.cpp voice input, SQLite bookkeeping, and crisis safety routing.',
    platform: 'Medium',
    date: 'Jun 2026',
    url: 'https://medium.com/@sandeepkumar998855/when-the-helpline-gave-up-on-indian-farmers-328760aeeada',
  },
  {
    title: 'Timeless Wisdom from a 19-Year Machine Learning Veteran',
    summary:
      'Career and engineering lessons distilled from a veteran ML practitioner: first principles over hype, evaluation rigor, MLOps architecture, and digging into the last 10% of errors.',
    platform: 'Medium',
    date: 'Sep 2025',
    url: 'https://medium.com/@sandeepkumar998855/timeless-wisdom-from-a-19-year-machine-learning-veteran-20b42736f12f',
  },
  {
    title: 'Scaling in Time Series Forecasting: The Ultimate Guide',
    summary:
      'Practical and mathematical breakdown of StandardScaler, MinMaxScaler, RobustScaler, leakage prevention, non-stationarity, Transformer attention variance, and probabilistic target scaling.',
    platform: 'Medium',
    date: 'Sep 2025',
    url: 'https://medium.com/@sandeepkumar998855/scaling-in-time-series-forecasting-the-ultimate-guide-e9455d496cf6',
  },
  {
    title: 'OpenAI vs. Claude: Comparison of Prompt Caching in GPT-4o and Claude 3.5',
    summary:
      'Side-by-side look at automatic vs. explicit prompt caching, token pricing, eviction policies, and latency trade-offs across OpenAI GPT-4o and Anthropic Claude 3.5 models.',
    platform: 'Medium',
    date: 'Oct 2024',
    url: 'https://medium.com/@sandeepkumar998855/openai-vs-claude-comparison-of-prompt-caching-in-gpt-4o-and-claude-3-5-2e37a85e0c42',
  },
  {
    title: 'Demystifying Large Language Models (LLMs): an Introductory Exploration',
    summary:
      'Distilled architectural intuition and practical engineering takeaways on how modern LLMs are trained, aligned, and reasoned about.',
    platform: 'Medium',
    date: 'Jun 2024',
    url: 'https://medium.com/@sandeepkumar998855/demystifying-large-language-models-llms-an-introductary-exploration-69f6d249a781',
  },
  {
    title: 'Insights into Indian Electoral Bonds 2019–2024',
    summary:
      'Data-driven exploration of Indian Electoral Bonds disclosures across 2019–2024, unpacking patterns, trends, and structural implications.',
    platform: 'Medium',
    date: 'Mar 2024',
    url: 'https://medium.com/@sandeepkumar998855/insights-into-indian-electoral-bonds-2019-2024-830befc8d910',
  },
  {
    title: 'Large Language Model (LLM) productionization',
    summary:
      'Practical guide covering latency, evaluation, quantization, retrieval grounding, and reliability trade-offs when taking LLMs into production.',
    platform: 'Medium',
    date: 'Mar 2024',
    url: 'https://medium.com/@sandeepkumar998855/large-language-model-llm-productionization-a8f1442c5f0e',
  },
];
