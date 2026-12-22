import {
  siAnthropic,
  siAtlassian,
  siC,
  siCelery,
  siConfluence,
  siCplusplus,
  siCss,
  siDatabricks,
  siDocker,
  siDvc,
  siFastapi,
  siFlask,
  siFlux,
  siFlyway,
  siGit,
  siGithubactions,
  siGitlab,
  siGitlfs,
  siGooglechrome,
  siGooglecloud,
  siGooglegemini,
  siGradio,
  siGrafana,
  siHelm,
  siHtml5,
  siHuggingface,
  siJavascript,
  siJira,
  siK3s,
  siKeycloak,
  siKubernetes,
  siLangchain,
  siLanggraph,
  siLightning,
  siMeta,
  siMinio,
  siMistralai,
  siMlflow,
  siMongodb,
  siNeo4j,
  siNextdotjs,
  siNvidia,
  siOllama,
  siOpenjdk,
  siOpentelemetry,
  siPaypal,
  siPlotly,
  siPostgresql,
  siPrecommit,
  siPrometheus,
  siPython,
  siPytorch,
  siRabbitmq,
  siReact,
  siRedis,
  siRuff,
  siScikitlearn,
  siSphinx,
  siSqlite,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siUv,
  siVault,
  siVllm,
  siWebassembly,
} from 'simple-icons';

export interface TechIconData {
  path: string;
  lightColor: string;
  darkColor: string;
  viewBox?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function adjustHex(hex: string, factor: number, toward: 'dark' | 'light'): string {
  const [r, g, b] = hexToRgb(hex);
  const t = toward === 'dark' ? 0 : 255;
  const mix = (c: number) => Math.max(0, Math.min(255, Math.round(c + (t - c) * factor)));
  const toHex = (c: number) => c.toString(16).padStart(2, '0');
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`;
}

function fromSimpleIcon(icon: { path: string; hex: string }): TechIconData {
  const raw = `#${icon.hex}`;
  const lum = relLuminance(raw);
  // Keep strong contrast against both light (#eaf0f6) and dark (#131b2c) pill surfaces
  const lightColor = lum > 0.36 ? adjustHex(raw, lum > 0.7 ? 0.62 : 0.42, 'dark') : raw;
  const darkColor = lum < 0.14 ? adjustHex(raw, lum < 0.04 ? 0.85 : 0.58, 'light') : raw;
  return { path: icon.path, lightColor, darkColor, viewBox: '0 0 24 24' };
}

function customGlyph(path: string, light = 'currentColor', dark = 'currentColor'): TechIconData {
  return { path, lightColor: light, darkColor: dark, viewBox: '0 0 24 24' };
}

// Clean custom 24x24 single-path geometric marks for niche AI/ML tools not in simple-icons
const GLYPHS = {
  nodes: customGlyph(
    'M12 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm-7 13a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm14 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM11 7.8v3.4L6.7 16.4l1.5 1.1L12 12.8l3.8 4.7 1.5-1.1-4.3-5.2V7.8h-2Z',
    '#0369a1',
    '#38bdf8'
  ),
  mcp: customGlyph(
    'M4 12a3 3 0 0 1 3-3h2V7a3 3 0 1 1 6 0v2h2a3 3 0 1 1 0 6h-2v2a3 3 0 1 1-6 0v-2H7a3 3 0 0 1-3-3Zm6 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
    '#0f766e',
    '#34d399'
  ),
  brain: customGlyph(
    'M12 3a4 4 0 0 1 3.7 2.5A3.5 3.5 0 0 1 20 9a3.4 3.4 0 0 1-1.1 2.5A3.5 3.5 0 0 1 17 18.2a3.5 3.5 0 0 1-5 2.3 3.5 3.5 0 0 1-5-2.3A3.5 3.5 0 0 1 5.1 11.5 3.4 3.4 0 0 1 4 9a3.5 3.5 0 0 1 4.3-3.5A4 4 0 0 1 12 3Zm-1 4.5v9h2v-9h-2Z',
    '#0369a1',
    '#38bdf8'
  ),
  rag: customGlyph(
    'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm13 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-7-6h4v2h-4V8Zm-3 2h2v4H7v-4Zm5 6h2v2h-2v-2Z',
    '#b45309',
    '#f59e0b'
  ),
  shield: customGlyph(
    'M12 2 4 5.5v6c0 5 3.4 9.5 8 10.5 4.6-1 8-5.5 8-10.5v-6L12 2Zm-1.1 13.7L7.3 12l1.4-1.4 2.2 2.2 4.6-4.6 1.4 1.4-6 6Z',
    '#047857',
    '#34d399'
  ),
  gauge: customGlyph(
    'M12 4a9 9 0 0 0-9 9c0 2.5 1 4.8 2.7 6.5l1.4-1.4A7 7 0 1 1 16.9 18l1.4 1.4A9 9 0 0 0 12 4Zm1 4-2 5.2a1.8 1.8 0 1 0 1.8 1.8L16 8h-3Z',
    '#b45309',
    '#fbbf24'
  ),
  chart: customGlyph(
    'M3 19h18v2H3v-2Zm2-5 4-4 4 3 6-7 1.5 1.3-7.3 8.5-4-3.1L6.5 15.5 5 14Z',
    '#0369a1',
    '#38bdf8'
  ),
  eye: customGlyph(
    'M12 5c5.2 0 9.4 4.1 10.8 7-1.4 2.9-5.6 7-10.8 7S2.6 14.9 1.2 12C2.6 9.1 6.8 5 12 5Zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z',
    '#7c3aed',
    '#a78bfa'
  ),
  cloud: customGlyph(
    'M7 18a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 16.7 7a4 4 0 0 1 3.3 4 4 4 0 0 1-3.5 7H7Z',
    '#b45309',
    '#f59e0b'
  ),
  llama: customGlyph(
    'M9 2h2v5h2V3h2v6l3 2v4c0 3.3-2.7 6-6 6s-6-2.7-6-6v-4l3-2V2Zm1.5 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
    '#0f766e',
    '#2dd4bf'
  ),
  spark: customGlyph(
    'M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Z',
    '#6d28d9',
    '#c4b5fd'
  ),
  db: customGlyph(
    'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 9.5c0 1.7 3.6 3 8 3s8-1.3 8-3V12c0 1.7-3.6 3-8 3s-8-1.3-8-3V9.5Zm0 5C4 16.2 7.6 17.5 12 17.5s8-1.3 8-3V17c0 1.7-3.6 3-8 3s-8-1.3-8-3v-2.5Z',
    '#0369a1',
    '#38bdf8'
  ),
  logs: customGlyph(
    'M4 5h16v2H4V5Zm0 5h11v2H4v-2Zm0 5h14v2H4v-2Zm13 0 3 2-3 2v-4Z',
    '#b45309',
    '#fbbf24'
  ),
  chip: customGlyph(
    'M7 7h10v10H7V7Zm2 2v6h6V9H9Zm-6 1h2v2H3v-2Zm0 4h2v2H3v-2Zm16-4h2v2h-2v-2Zm0 4h2v2h-2v-2ZM10 3h2v2h-2V3Zm4 0h2v2h-2V3Zm-4 16h2v2h-2v-2Zm4 0h2v2h-2v-2Z',
    '#0369a1',
    '#38bdf8'
  ),
  api: customGlyph(
    'M8.5 7 3.5 12l5 5 1.4-1.4L6.3 12l3.6-3.6L8.5 7Zm7 0-1.4 1.4 3.6 3.6-3.6 3.6 1.4 1.4 5-5-5-5Z',
    '#047857',
    '#34d399'
  ),
  k9s: customGlyph(
    'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm2 2v12h14V7H5Zm2.4 2.1L11.3 13l-3.9 3.9-1.4-1.4L8.5 13 6 10.5l1.4-1.4ZM12 15h5v2h-5v-2Z',
    '#0369a1',
    '#38bdf8'
  ),
  dot: customGlyph('M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z', '#475569', '#94a3b8'),
};

const ICON_MAP: Record<string, TechIconData> = {
  // Simple Icons (exact verified exports)
  python: fromSimpleIcon(siPython),
  'llama-cpp-python': fromSimpleIcon(siPython),
  java: fromSimpleIcon(siOpenjdk),
  'c++': fromSimpleIcon(siCplusplus),
  c: fromSimpleIcon(siC),
  typescript: fromSimpleIcon(siTypescript),
  javascript: fromSimpleIcon(siJavascript),
  'html / css': fromSimpleIcon(siHtml5),
  html: fromSimpleIcon(siHtml5),
  css: fromSimpleIcon(siCss),
  pytorch: fromSimpleIcon(siPytorch),
  'pytorch lightning': fromSimpleIcon(siLightning),
  'pytorch forecasting': fromSimpleIcon(siPytorch),
  'scikit-learn': fromSimpleIcon(siScikitlearn),
  'nvidia nemo guardrails': fromSimpleIcon(siNvidia),
  'nemo guardrails': fromSimpleIcon(siNvidia),
  langchain: fromSimpleIcon(siLangchain),
  langgraph: fromSimpleIcon(siLanggraph),
  ollama: fromSimpleIcon(siOllama),
  'hugging face': fromSimpleIcon(siHuggingface),
  transformers: fromSimpleIcon(siHuggingface),
  fastapi: fromSimpleIcon(siFastapi),
  flask: fromSimpleIcon(siFlask),
  celery: fromSimpleIcon(siCelery),
  dash: fromSimpleIcon(siPlotly),
  'next.js': fromSimpleIcon(siNextdotjs),
  'react 19': fromSimpleIcon(siReact),
  react: fromSimpleIcon(siReact),
  mlflow: fromSimpleIcon(siMlflow),
  kubernetes: fromSimpleIcon(siKubernetes),
  helm: fromSimpleIcon(siHelm),
  flux: fromSimpleIcon(siFlux),
  k3s: fromSimpleIcon(siK3s),
  k9s: GLYPHS.k9s,
  vault: fromSimpleIcon(siVault),
  docker: fromSimpleIcon(siDocker),
  'docker-compose': fromSimpleIcon(siDocker),
  terraform: fromSimpleIcon(siTerraform),
  gcp: fromSimpleIcon(siGooglecloud),
  'github actions': fromSimpleIcon(siGithubactions),
  'gitlab ci': fromSimpleIcon(siGitlab),
  prometheus: fromSimpleIcon(siPrometheus),
  grafana: fromSimpleIcon(siGrafana),
  postgresql: fromSimpleIcon(siPostgresql),
  neo4j: fromSimpleIcon(siNeo4j),
  'neo4j + cypher': fromSimpleIcon(siNeo4j),
  minio: fromSimpleIcon(siMinio),
  mongodb: fromSimpleIcon(siMongodb),
  databricks: fromSimpleIcon(siDatabricks),
  redis: fromSimpleIcon(siRedis),
  rabbitmq: fromSimpleIcon(siRabbitmq),
  dvc: fromSimpleIcon(siDvc),
  git: fromSimpleIcon(siGit),
  'git lfs': fromSimpleIcon(siGitlfs),
  ruff: fromSimpleIcon(siRuff),
  'pre-commit': fromSimpleIcon(siPrecommit),
  sphinx: fromSimpleIcon(siSphinx),
  uv: fromSimpleIcon(siUv),
  mistral: fromSimpleIcon(siMistralai),
  gemma: fromSimpleIcon(siGooglegemini),
  'gemma 4 e2b': fromSimpleIcon(siGooglegemini),
  'gemma-4 gguf': fromSimpleIcon(siGooglegemini),
  llama: fromSimpleIcon(siMeta),
  'paypal orders v2': fromSimpleIcon(siPaypal),
  webassembly: fromSimpleIcon(siWebassembly),
  sqlite: fromSimpleIcon(siSqlite),
  gradio: fromSimpleIcon(siGradio),
  vllm: fromSimpleIcon(siVllm),
  'chrome extensions': fromSimpleIcon(siGooglechrome),
  keycloak: fromSimpleIcon(siKeycloak),
  flyway: fromSimpleIcon(siFlyway),
  tailwindcss: fromSimpleIcon(siTailwindcss),
  anthropic: fromSimpleIcon(siAnthropic),
  opentelemetry: fromSimpleIcon(siOpentelemetry),
  'atlassian forge': fromSimpleIcon(siAtlassian),
  jira: fromSimpleIcon(siJira),
  confluence: fromSimpleIcon(siConfluence),

  // Custom crisp glyphs for niche AI/ML/Data concepts & tools
  aws: GLYPHS.cloud,
  llms: GLYPHS.spark,
  'llms & transformers': GLYPHS.spark,
  'agentic ai': GLYPHS.brain,
  nlp: GLYPHS.brain,
  'generative ai': GLYPHS.spark,
  guardrails: GLYPHS.shield,
  'multi-agent systems': GLYPHS.nodes,
  'multi-agent skills': GLYPHS.nodes,
  'rag / graphrag': GLYPHS.rag,
  rag: GLYPHS.rag,
  'weaviate rag': GLYPHS.rag,
  weaviate: GLYPHS.rag,
  ragas: GLYPHS.gauge,
  'llm evaluation': GLYPHS.gauge,
  'human-in-the-loop agents': GLYPHS.shield,
  mcp: GLYPHS.mcp,
  fastmcp: GLYPHS.mcp,
  cloudnativepg: fromSimpleIcon(siPostgresql),
  postgrest: fromSimpleIcon(siPostgresql),
  'ag-ui': GLYPHS.api,
  dspy: GLYPHS.spark,
  langfuse: GLYPHS.logs,
  langsmith: GLYPHS.logs,
  'microsoft presidio': GLYPHS.shield,
  'pii detection': GLYPHS.shield,
  drain3: GLYPHS.logs,
  'llama.cpp': GLYPHS.llama,
  'llama-swap': GLYPHS.llama,
  'whisper asr': GLYPHS.api,
  qwen3: GLYPHS.spark,
  'gpt-oss': GLYPHS.spark,
  peft: GLYPHS.chip,
  quantization: GLYPHS.chip,
  'fine-tuning': GLYPHS.chip,
  'computer vision': GLYPHS.eye,
  'federated learning': GLYPHS.nodes,
  flower: GLYPHS.nodes,
  'time-series analysis': GLYPHS.chart,
  'time-series': GLYPHS.chart,
  'anomaly detection': GLYPHS.gauge,
  'sentiment analysis': GLYPHS.spark,
  'topic modeling': GLYPHS.rag,
  ner: GLYPHS.logs,
  sktime: GLYPHS.chart,
  dsipts: GLYPHS.chart,
  catboost: GLYPHS.chart,
  bert: GLYPHS.brain,
  roberta: GLYPHS.brain,
  kubeflow: GLYPHS.nodes,
  kustomize: GLYPHS.chip,
  loki: GLYPHS.logs,
  tempo: GLYPHS.gauge,
  'flux gitops': fromSimpleIcon(siFlux),
  'relate db': GLYPHS.db,
  'relate graph db': GLYPHS.db,
  cypher: GLYPHS.nodes,
  'teamwork graph': GLYPHS.nodes,
  'label studio': GLYPHS.eye,
  ocr: GLYPHS.eye,
  dicom: GLYPHS.eye,
  'rest apis': GLYPHS.api,
  etl: GLYPHS.db,
  'sql & statistics': GLYPHS.db,
  'mlops & docker': fromSimpleIcon(siDocker),
  'ag studio': GLYPHS.chart,
  'fault injection': GLYPHS.shield,
  'pdf rendering': GLYPHS.logs,
  'test automation': GLYPHS.gauge,
  ssd: GLYPHS.eye,
  cnn: GLYPHS.eye,
  'data augmentation': GLYPHS.spark,
  termux: GLYPHS.api,
};

export function getTechIcon(rawLabel: string): TechIconData {
  const lower = rawLabel.trim().toLowerCase();
  if (ICON_MAP[lower]) return ICON_MAP[lower];

  // Strip parenthetical qualifiers: "Flux (GitOps)" -> "flux", "PostgreSQL (...)" -> "postgresql"
  const base = lower.replace(/\s*\([^)]*\)\s*/g, '').trim();
  if (ICON_MAP[base]) return ICON_MAP[base];

  // Match known prefixes
  if (base.startsWith('gemma')) return ICON_MAP.gemma;
  if (base.startsWith('qwen')) return ICON_MAP.qwen3;
  if (base.startsWith('llama')) return ICON_MAP['llama.cpp'];
  if (base.startsWith('mcp')) return ICON_MAP.mcp;
  if (base.startsWith('flux')) return ICON_MAP.flux;
  if (base.startsWith('weaviate')) return ICON_MAP.weaviate;
  if (base.startsWith('postgres')) return ICON_MAP.postgresql;
  if (base.startsWith('neo4j')) return ICON_MAP.neo4j;
  if (base.startsWith('relate')) return ICON_MAP['relate db'];
  if (base.startsWith('ocr')) return ICON_MAP.ocr;
  if (base.startsWith('chrome')) return ICON_MAP['chrome extensions'];
  if (base.startsWith('html')) return ICON_MAP.html;
  if (base.startsWith('rag')) return ICON_MAP.rag;
  if (base.startsWith('time-series')) return ICON_MAP['time-series'];
  if (base.startsWith('python')) return ICON_MAP.python;

  return GLYPHS.dot;
}
