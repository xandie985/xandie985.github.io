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
  /** Cluster colour, as a hue angle. */
  hue: number;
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
    linkLabel?: string;
    linkUrl?: string;
  }[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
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
  /** Short takeaways shown in the popup window. */
  points: string[];
}

export const PROFILE = {
  name: 'Sandeep Kumar Kushwaha',
  handle: 'xandie985',
  monogram: 'SK',
  role: 'AI Research Engineer',
  organization: 'Fondazione Bruno Kessler (FBK)',
  location: 'Trento, Italy',
  coordinates: 'TRENTO · 46.07°N 11.12°E',
  locationUrl: 'https://maps.app.goo.gl/x3WDdNocLJrjRvnp7',
  avatar: '/images/avatar.png',
  headline: 'Engineering Grounded Agentic AI Systems from ESA Space Operations to Edge Inference.',
  summary:
    'AI/ML Engineer with 7+ years of software and ML experience (5+ years in NLP, LLMs, RAG, and time-series forecasting). Building agentic LLM systems for ESA/DLR space operations—leading multi-agent, MCP-based products from architecture and evaluation to on-prem Kubernetes deployment and stakeholder demos—with a proven record shipping production AI across aerospace, healthcare, and enterprise, plus open-source contributions (sktime, pytorch-forecasting).',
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
    handle: 'in/sxandie',
    url: 'https://www.linkedin.com/in/sxandie/',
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
];

/** Related tools sit in one cluster, and clusters are kept close in size so the map fills evenly. */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'LLMs & Agents',
    code: 'llm',
    hue: 285,
    items: [
      'LLMs',
      'Agentic AI',
      'Multi-Agent Systems',
      'Generative AI',
      'Human-in-the-loop Agents',
      'LangGraph',
      'LangChain',
      'MCP',
      'AG-UI',
      'DSPy',
    ],
  },
  {
    domain: 'Retrieval & Data',
    code: 'data',
    hue: 200,
    items: [
      'RAG / GraphRAG',
      'Neo4j + Cypher',
      'Weaviate',
      'PostgreSQL (CloudNativePG, PostgREST)',
      'MongoDB',
      'Redis',
      'MinIO',
      'RabbitMQ',
      'Databricks',
      'ETL',
    ],
  },
  {
    domain: 'Models & Tuning',
    code: 'model',
    hue: 330,
    items: [
      'Transformers',
      'Fine-Tuning',
      'PEFT',
      'Quantization',
      'BERT',
      'RoBERTa',
      'Llama',
      'Qwen3',
      'Gemma',
      'gpt-oss',
      'Federated Learning',
    ],
  },
  {
    domain: 'Serving & Observability',
    code: 'serve',
    hue: 165,
    items: [
      'llama.cpp',
      'llama-swap',
      'Ollama',
      'LLM Evaluation',
      'Guardrails',
      'Langfuse',
      'LangSmith',
      'Prometheus',
      'Grafana',
      'Loki',
      'Tempo',
    ],
  },
  {
    domain: 'Language & Time Series',
    code: 'signal',
    hue: 45,
    items: [
      'NLP',
      'NER',
      'Sentiment Analysis',
      'Topic Modeling',
      'PII Detection',
      'Time-Series Analysis',
      'Anomaly Detection',
      'sktime',
      'PyTorch Forecasting',
      'DSIPTS',
    ],
  },
  {
    domain: 'ML Libraries & Lifecycle',
    code: 'ml',
    hue: 20,
    items: [
      'PyTorch',
      'PyTorch Lightning',
      'Scikit-learn',
      'CatBoost',
      'Flower',
      'MLflow',
      'DVC',
      'Label Studio',
      'Kubeflow',
    ],
  },
  {
    domain: 'Platform & DevOps',
    code: 'ops',
    hue: 245,
    items: [
      'Kubernetes',
      'Helm',
      'Flux',
      'Kustomize',
      'k3s',
      'k9s',
      'Vault',
      'Docker',
      'docker-compose',
      'Terraform',
      'AWS',
      'GCP',
      'GitHub Actions',
      'GitLab CI',
    ],
  },
  {
    domain: 'Code & APIs',
    code: 'code',
    hue: 130,
    items: [
      'Python',
      'Java',
      'C++',
      'C',
      'FastAPI',
      'Flask',
      'Celery',
      'Dash',
      'Next.js',
      'REST APIs',
      'Git',
      'Ruff',
      'pre-commit',
      'uv',
      'Sphinx',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI Research Engineer',
    company: 'Fondazione Bruno Kessler (FBK)',
    location: 'Trento, Italy',
    period: 'Jan 2025 – Present',
    current: true,
    cityId: 'trento',
    logo: '/logos/fbk.png',
    logoAlt: 'Fondazione Bruno Kessler logo',
    highlights: [
      {
        title: 'STVV — TIDE LLM Log-Deviation Analyzer',
        detail:
          'Led end-to-end delivery of a two-layer ESA CI/CD analyzer (Drain3 template mining, sequence diffing, editable noise glossary + LLM root-cause agent) with LLM-built LogProfiles (≥95% coverage), built around GitLab/Diff MCP servers and async MinIO/Neo4j jobs; scales to ~90 GB campaigns, targeting 70% less manual review.',
      },
      {
        title: 'STVV — TRAI Traceability Assistant, AURA & SpaceOps 2027',
        detail:
          'Led end-to-end delivery of a LangGraph supervisor with 5 specialist ReAct sub-agents, human-in-the-loop plan approval, versioned Markdown skills, a 20-tool Neo4j MCP server (FastMCP), Weaviate GraphRAG with PDF-passage citations, per-user PostgreSQL memory, AG-UI/Next.js UI, code sidecar, and Langfuse tracing. Built AURA-Creator for requirement-grounded test generation with human review to Jira/Zephyr (assisted on AURA-Helper), authored ESA validation docs, demoed products to ESA-DLR stakeholders, and authored the H1 (TIDE) abstract for the joint H1–H2 SpaceOps 2027 paper submission.',
      },
      {
        title: 'On-Prem LLM Serving & Kubernetes Platform',
        detail:
          'Worked closely with the platform team on K8s deployments (Kustomize/GitLab CI staging; Helm, Flux GitOps, Vault on ESA ESOC production), on-prem llama.cpp + llama-swap behind HAProxy on H100 GPUs (Qwen3 MoE/4B, benchmarked gpt-oss-120b), and Prometheus/Grafana/Loki/Tempo + Neo4j/Weaviate/MinIO.',
      },
      {
        title: 'AISHGO / AIIA — Ground-Station Incident Assistant & Evaluation (ESA/DLR)',
        detail:
          'Built the core LangGraph incident assistant in production at ESA ESTRACK & DLR Weilheim (~40 users; ~150 daily emails): expert routing, metadata auto-filtering, document/hallucination graders, query rewriting, multimodal PDF/image support, and a General Knowledge workflow over 5+ Weaviate sources (migrated from pgvector), plus autonomous incident-closure, similarity/correlation (near-vector search, LLM re-ranking, heat-map), email classifier, and GDPR anonymisation (regex + DSPy LLM) agents. Built multi-metric RAG (Qwen3-8B 87% vs gpt-oss-20B 76% and Llama-3.1-8B 70%) and PII (F1 0.95 emails / 0.93 phones on Label Studio) harnesses; assisted on Kubeflow/CronJob ingestion, Ollama upgrades (Mistral → Llama 3 → Qwen3/Gemma), FastAPI/React + Keycloak SSO, 6-node GPU K8s ops (H100/DGX Spark) for ESA/DLR flavours, and workshops. Work presented at ',
        linkLabel: 'SpaceOps 2025 (Innovating Space Operations with AI: The AISHGO Project)',
        linkUrl: 'https://publications.spaceops.org/2025/0049',
      },
      {
        title: 'Open Source — DSIPTS, pytorch-forecasting v2 & sktime',
        detail:
          'Redesigned the DSIPTS D1/D2 pipeline for memory-constrained, multi-group time series (chunked loading, auto-frequency detection, dynamic unseen-category encoding, NaN-aware windowing) and built the PyTorch Lightning TSDataModule aligned with pytorch-forecasting v2. Built integration tests on synthetic and Monash benchmarks, migrated CI from GitLab to GitHub Actions (branch protection, Ruff, pre-commit, pyproject.toml), published Sphinx docs to GitHub Pages, represented DSIPTS in weekly API-redesign meetings with sktime core devs (2025 sktime mentorship programme), presented the data-layer proposal, reviewed PRs, and guided new team members.',
      },
      {
        title: 'Fleet Efficiency Optimization (Milan Bus System)',
        detail:
          'Assisted a team of researchers in engineering and deploying an ML-driven route optimization system (Flotta architecture) using time-series modeling, CatBoost, FastAPI, Dash, and Docker.',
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
          'Directed end-to-end dataset curation, fine-tuning, and deployment of NLP/CV extraction pipelines across documents, images, and text, achieving a 98% extraction success rate and reducing client processing costs by 80% through automated document processing.',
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
          'Built a topic-modeling analysis tool over the WIPO patent database to surface trends and classify sectors, saving nearly 40% of manual research hours per month.',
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
        title: 'Traffic Sign Recognition — Dataset Curation & CNN Training',
        detail:
          'Selected among the top 0.03% of applicants; curated and preprocessed traffic sign datasets and supported CNN training and evaluation—applying rotation/translation data augmentation to improve generalization and reduce overfitting, running hyperparameter experiments (learning rate, batch size, epochs), diagnosing misclassifications via confusion matrices and accuracy/loss curves, and assisting on the published ',
        linkLabel: 'EJAS paper (Traffic Sign Detection and Recognition for Driving Assistance System)',
        linkUrl: 'https://scholarpublishing.org/journals/index.php/EJAS/article/view/7832',
      },
    ],
    tags: ['Computer Vision', 'CNN', 'Data Augmentation', 'Python'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.Sc. in Artificial Intelligence',
    institution: 'University of Bologna',
    location: 'Italy',
    period: 'Sep 2020 – Mar 2023',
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
    points: [
      'Docling, Unstructured and PyMuPDF4LLM are compared on an official university admissions PDF.',
      'Docling kept the most text and was the only one to rebuild the summary table, at about 20 s per run.',
      'Unstructured was the fastest at about 2.5 s and pre-splits text into elements, but flattens tables.',
      'PyMuPDF4LLM dropped bullet points and broke links, so it is risky where every line matters.',
    ],
  },
  {
    title: '500 Million Farmers, One Fragile Phone Line',
    summary:
      'Why agricultural AI must work offline on consumer phones, detailing the design of Kisan-Sathi with on-device Gemma 4 E2B, whisper.cpp voice input, SQLite bookkeeping, and crisis safety routing.',
    platform: 'Medium',
    date: 'Jun 2026',
    url: 'https://medium.com/@sandeepkumar998855/when-the-helpline-gave-up-on-indian-farmers-328760aeeada',
    points: [
      'Helplines and cloud apps fail where the farmer stands: in a field with little or no signal.',
      'The fix is to move the knowledge onto the phone the farmer already carries.',
      'Three constraints shape the design: a small model, fully offline, and facts grounded rather than generated.',
      'Kisan-Sathi runs end to end in airplane mode, with voice input in the farmer’s own language.',
    ],
  },
  {
    title: 'Timeless Wisdom from a 19-Year Machine Learning Veteran',
    summary:
      'Career and engineering lessons distilled from a veteran ML practitioner: first principles over hype, evaluation rigor, MLOps architecture, and digging into the last 10% of errors.',
    platform: 'Medium',
    date: 'Sep 2025',
    url: 'https://medium.com/@sandeepkumar998855/timeless-wisdom-from-a-19-year-machine-learning-veteran-20b42736f12f',
    points: [
      'Distilled from a Reddit AMA with a practitioner who has 19 years in machine learning.',
      'Data and features come first, then evaluation, and only then model choice and tuning.',
      'MLOps is far more than serving: architecture, safe model updates and rollback.',
      'What stands out in hiring is attention to detail: digging into the last 10% of errors.',
    ],
  },
  {
    title: 'Scaling in Time Series Forecasting: The Ultimate Guide',
    summary:
      'Practical and mathematical breakdown of StandardScaler, MinMaxScaler, RobustScaler, leakage prevention, non-stationarity, Transformer attention variance, and probabilistic target scaling.',
    platform: 'Medium',
    date: 'Sep 2025',
    url: 'https://medium.com/@sandeepkumar998855/scaling-in-time-series-forecasting-the-ultimate-guide-e9455d496cf6',
    points: [
      'Scaling helps neural networks converge faster and keeps gradients stable.',
      'StandardScaler is the usual default; MinMaxScaler and RobustScaler suit bounded or outlier-heavy data.',
      'Fit the scaler on training data only, to avoid leaking the future.',
      'Scaling the target is the exception: after a log transform, correct the bias when inverting.',
    ],
  },
  {
    title: 'OpenAI vs. Claude: Comparison of Prompt Caching in GPT-4o and Claude 3.5',
    summary:
      'Side-by-side look at automatic vs. explicit prompt caching, token pricing, eviction policies, and latency trade-offs across OpenAI GPT-4o and Anthropic Claude 3.5 models.',
    platform: 'Medium',
    date: 'Oct 2024',
    url: 'https://medium.com/@sandeepkumar998855/openai-vs-claude-comparison-of-prompt-caching-in-gpt-4o-and-claude-3-5-2e37a85e0c42',
    points: [
      'Prompt caching reuses input tokens across calls to cut cost and latency.',
      'At the time of writing, OpenAI applied it automatically, with up to 50% off cached input.',
      'Claude offered up to 90% savings, with an extra cost for writing to the cache.',
      'Pick by need: easy integration points to OpenAI, long repeated prompts to Claude.',
    ],
  },
  {
    title: 'Demystifying Large Language Models (LLMs): an Introductory Exploration',
    summary:
      'Distilled architectural intuition and practical engineering takeaways on how modern LLMs are trained, aligned, and reasoned about.',
    platform: 'Medium',
    date: 'Jun 2024',
    url: 'https://medium.com/@sandeepkumar998855/demystifying-large-language-models-llms-an-introductary-exploration-69f6d249a781',
    points: [
      'A walk-through of Andrej Karpathy’s one-hour introduction to large language models.',
      'A model is essentially two files: its parameters and the code that runs them.',
      'Next-word prediction builds the base model; fine-tuning turns it into an assistant.',
      'Open problems include interpretability, security and ethics.',
    ],
  },
  {
    title: 'Insights into Indian Electoral Bonds 2019–2024',
    summary:
      'Data-driven exploration of Indian Electoral Bonds disclosures across 2019–2024, unpacking patterns, trends, and structural implications.',
    platform: 'Medium',
    date: 'Mar 2024',
    url: 'https://medium.com/@sandeepkumar998855/insights-into-indian-electoral-bonds-2019-2024-830befc8d910',
    points: [
      'Explains what electoral bonds were: a way to donate to Indian political parties without naming the donor.',
      'Follows the timeline from 2017 to February 2024, when the Supreme Court struck the scheme down.',
      'Explores the released disclosure data for both donor companies and receiving parties.',
    ],
  },
  {
    title: 'Large Language Model (LLM) productionization',
    summary:
      'Practical guide covering latency, evaluation, quantization, retrieval grounding, and reliability trade-offs when taking LLMs into production.',
    platform: 'Medium',
    date: 'Mar 2024',
    url: 'https://medium.com/@sandeepkumar998855/large-language-model-llm-productionization-a8f1442c5f0e',
    points: [
      'Covers the hard parts: hallucinations, data provenance, tuning and serving at scale.',
      'Start with a focused use case that you can actually evaluate.',
      'Protect private data, constrain prompts, split problems up and keep a human in the loop.',
      'Production work spans ML, software, product and design, not one role.',
    ],
  },
];
