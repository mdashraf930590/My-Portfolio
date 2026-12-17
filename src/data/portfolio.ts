export interface ExperienceItem {
  id: string;
  organization: string;
  shortOrg: string;
  role: string;
  location: string;
  period: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accent: "cyan" | "emerald" | "violet";
  githubUrl: string;
  liveUrl: string;
  logoPath?: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  keyFeatures: string[];
  architectureNodes: { label: string; detail: string }[];
  techStack: string[];
  accessNote?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  location: string;
  period: string;
  cgpa: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  type: "Certificate" | "Internship" | "Workshop";
  details: string;
  topics: string[];
}

export const PROFILE = {
  name: "Md Ashraf",
  headline: "AI/ML Engineer | Data Scientist | Generative AI Developer",
  tagline:
    "M.E. Data Science postgraduate from Army Institute of Technology (AIT), Pune, building clinically grounded machine learning systems, multi-agent LLM architectures, and end-to-end intelligent applications.",
  location: "New Delhi / Pune, India",
  email: "mdashraf9723@gmail.com",
  phone: "+91 9305905287",
  githubUrl: "https://github.com/ashraf9723",
  githubHandle: "ashraf9723",
  linkedinUrl: "https://www.linkedin.com/in/md-ashraf-59367319a/",
  resumePath: "/Md_Ashraf_Resume.pdf",
  portraitPath: "/images/md-ashraf-portrait.jpg",
  availability: "Open to AI/ML Engineering & Applied Research Roles",
};

export const HERO_HIGHLIGHTS = [
  { label: "Current Role", value: "ML Intern · ILBS & MeitY" },
  { label: "Postgraduate", value: "M.E. Data Science · 8.29 CGPA" },
  { label: "Research", value: "IC2E3-2026 · NIT Uttarakhand" },
];

export const ABOUT_CONTENT = {
  lead: "I bridge rigorous machine learning research with production software engineering—designing intelligent systems that operate reliably in high-stakes healthcare and decision-support environments.",
  paragraphs: [
    "Currently pursuing my Master of Engineering (M.E.) in Computer Engineering (Data Science) at the Army Institute of Technology (AIT), Pune (CGPA: 8.29/10), following a B.Tech. in Computer Science & Engineering (AI & Machine Learning) from Khwaja Moinuddin Chishti Language University, Lucknow (CGPA: 8.2/10).",
    "As a Machine Learning Intern with the Institute of Liver and Biliary Sciences (ILBS) and the Ministry of Electronics and Information Technology (MeitY) in New Delhi, I build end-to-end clinical AI solutions—spanning non-invasive medical thermal imaging pipelines, predictive modeling for acute variceal bleeding, and multi-agent hospital workflows.",
    "Beyond clinical AI, my research on Graph Neural Networks for traffic congestion forecasting with external contextual signals was presented at IC2E3-2026 (NIT Uttarakhand), and my engineering portfolio spans pharmacogenomic decision support, LangGraph orchestration, and local Retrieval-Augmented Generation systems.",
  ],
  pillars: [
    {
      title: "Healthcare AI & Clinical ML",
      description:
        "Medical thermal imaging, non-invasive risk modeling, pharmacogenomics, and explainable clinical decision support.",
    },
    {
      title: "Generative AI & Agentic Systems",
      description:
        "LangGraph multi-agent orchestration, local/cloud RAG pipelines, vector indexing, and human-in-the-loop governance.",
    },
    {
      title: "Full-Stack Production Delivery",
      description:
        "FastAPI microservices, Next.js / React TypeScript interfaces, async Celery queues, PostgreSQL, and Dockerized deployment.",
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ilbs-meity",
    organization:
      "Institute of Liver and Biliary Sciences (ILBS) & Ministry of Electronics and Information Technology (MeitY)",
    shortOrg: "ILBS & MeitY",
    role: "Machine Learning Intern",
    location: "New Delhi, India",
    period: "Jan 2026 – Present",
    featured: true,
    summary:
      "Developing applied healthcare AI and non-invasive diagnostic machine learning systems in collaboration with clinicians at ILBS and MeitY.",
    highlights: [
      "Designing and developing AI-enabled healthcare applications covering medical data acquisition, preprocessing, clinical visualization, and predictive analytics for real-world hospital workflows.",
      "Building end-to-end AI-based thermal imaging pipelines—spanning image acquisition, enhancement, ROI localization, regional temperature extraction, feature engineering, clinical correlation analysis, and ML model evaluation for non-invasive disease risk assessment.",
      "Developed and validated a machine learning model to predict beta-blocker response in patients with acute variceal bleeding, improving prediction accuracy from 75% to 87% through systematic optimization and performance validation.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "Thermal Imaging",
      "Feature Engineering",
      "Clinical Analytics",
      "FastAPI",
    ],
  },
  {
    id: "zidio",
    organization: "Zidio Development",
    shortOrg: "Zidio",
    role: "Data Science & Analytics Intern",
    location: "Bangalore, India",
    period: "Jun 2024 – Sep 2024",
    featured: false,
    summary:
      "Applied unsupervised machine learning and statistical cluster validation to build actionable customer behavioral segmentation models.",
    highlights: [
      "Implemented unsupervised machine learning pipelines to segment customers into distinct behavioral personas using purchasing history and user engagement metrics.",
      "Applied K-Means clustering and validated optimal cluster counts using Elbow curve analysis and Silhouette score evaluations.",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "K-Means Clustering",
      "Pandas",
      "NumPy",
      "Silhouette Analysis",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming Languages",
    description: "Core languages for ML research, backend services, and web interfaces",
    skills: ["Python", "SQL", "TypeScript", "JavaScript"],
  },
  {
    id: "ml",
    name: "Machine Learning",
    description: "Tabular ensembles, unsupervised clustering, and explainable modeling",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "K-Means Clustering",
      "Feature Engineering",
      "SHAP Explainability",
    ],
  },
  {
    id: "dl",
    name: "Deep Learning",
    description: "Sequence modeling, graph representation learning, and federated training",
    skills: [
      "PyTorch",
      "Bi-LSTM with Attention",
      "Graph Neural Networks (GNNs)",
      "Flower Federated Learning (DP-FedAvg)",
    ],
  },
  {
    id: "genai",
    name: "Generative AI & LLMs",
    description: "Instruction-tuned local and cloud language model integration",
    skills: [
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Dolphin-2.6-Mistral",
      "CTransformers",
      "Gemini / OpenAI / Anthropic APIs",
      "Ollama",
    ],
  },
  {
    id: "rag",
    name: "RAG & Agentic AI",
    description: "Orchestrated multi-agent graphs, semantic search, and document parsing",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "LangGraph (StateGraph)",
      "Multi-Agent Orchestration",
      "FAISS",
      "Qdrant",
      "MiniLM Embeddings",
      "PyMuPDF",
    ],
  },
  {
    id: "cv",
    name: "Computer Vision",
    description: "Medical thermal imaging, 3D point/mesh tooling, and document OCR",
    skills: [
      "OpenCV",
      "Open3D",
      "Thermal ROI Localization",
      "Tesseract OCR",
      "Image Enhancement",
    ],
  },
  {
    id: "ds",
    name: "Data Science & Visualization",
    description: "Data wrangling, statistical evaluation, and interactive clinical charts",
    skills: [
      "Pandas",
      "NumPy",
      "SciPy",
      "Recharts",
      "Power BI",
      "Tableau",
    ],
  },
  {
    id: "backend",
    name: "Backend Development",
    description: "Async APIs, task queues, RBAC security, and healthcare standards",
    skills: [
      "FastAPI",
      "Django",
      "SQLAlchemy 2.0",
      "Alembic",
      "Celery",
      "APScheduler",
      "JWT & RBAC",
      "HL7 FHIR R4",
    ],
  },
  {
    id: "frontend",
    name: "Frontend & Web",
    description: "Responsive full-stack interfaces and interactive data experiences",
    skills: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
    ],
  },
  {
    id: "databases-tools",
    name: "Databases & Developer Tools",
    description: "Relational/NoSQL storage, brokers, containerization, and MLOps",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "SQLite",
      "Docker",
      "Kubernetes",
      "Nginx",
      "MLflow",
      "Git",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "precision-rx",
    title: "PrecisionRX",
    subtitle: "Personalized Genomic Dosing & Adverse Drug Reaction Intelligence",
    category: "Pharmacogenomics & Clinical AI",
    accent: "cyan",
    githubUrl: "https://github.com/mdashraf930590/PrecisionRX",
    liveUrl: "https://precision-rx.vercel.app/",
    logoPath: "/images/precisionrx-logo.png",
    overview:
      "An end-to-end Clinical Decision Support System (CDSS) and Patient Genomic Health Passport synthesizing CYP450 pharmacogenomics, LOINC lab trajectories, wearable telemetry, and EHR data through a 57-feature multimodal ML architecture.",
    problem:
      "Standardized trial-and-error prescribing overlooks genetic polymorphisms (such as CYP2D6, CYP2C19, and SLCO1B1), impaired renal/hepatic clearance, and early autonomic anomalies—leading to avoidable adverse drug reactions and suboptimal dosing.",
    solution:
      "Built a full-stack human-in-the-loop precision pharmacology platform combining ClinPGx/PharmGKB variant parsing (VCF & CPIC Level 1A alignment) with a four-model ML/DL ensemble, SHAP waterfall explanations, and Flower DP-FedAvg federated learning.",
    contribution:
      "Architected the multimodal 57-feature ML pipeline (XGBoost, LightGBM, CatBoost, PyTorch Bi-LSTM Attention), SHAP TreeExplainer integration, FastAPI + Celery/RabbitMQ asynchronous inference backend, Next.js clinician/patient portal, and Flower federated learning setup.",
    keyFeatures: [
      "Automated VCF parsing & CPIC star-allele phenotyping for CYP2D6, CYP2C19, CYP2C9, SLCO1B1, and HLA-B.",
      "4-model ensemble: XGBoost Drug Ranker, LightGBM ADR Toxicity Predictor, CatBoost Dosage Optimizer, and PyTorch 90-day Bi-LSTM Attention Adherence Forecaster.",
      "Interactive SHAP TreeExplainer waterfall rationale with copyable clinician chart notes and Human-in-the-Loop Approve/Modify/Reject actions.",
      "14-day rolling Z-score smartwatch biometric anomaly detection, drug-drug/drug-gene interaction checks, HL7 FHIR R4 interoperability, and DP-FedAvg federated training.",
    ],
    architectureNodes: [
      { label: "PGx & EHR Ingestion", detail: "VCF Parser · CPIC · LOINC Labs · Wearables" },
      { label: "57-Feature Tensor", detail: "MultiModalFeatureUnion + Z-Score Baselines" },
      { label: "4-Model ML Ensemble", detail: "XGBoost · LightGBM · CatBoost · Bi-LSTM" },
      { label: "Explainability & FL", detail: "SHAP TreeExplainer · Flower DP-FedAvg" },
    ],
    techStack: [
      "Next.js 14",
      "FastAPI",
      "XGBoost",
      "LightGBM",
      "CatBoost",
      "PyTorch",
      "SHAP",
      "Flower FL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "Celery",
    ],
  },
  {
    id: "livercare-ai",
    title: "LiverCare AI",
    subtitle: "Intelligent Liver Healthcare & Multi-Agent Clinical Platform",
    category: "Multi-Agent Hospital Workflow",
    accent: "emerald",
    githubUrl: "https://github.com/mdashraf930590/LiverCare-AI",
    liveUrl: "https://livercare-ai.vercel.app/login",
    overview:
      "A role-based, multi-agent clinical intelligence and workflow automation platform tailored for specialized liver hospitals—covering Hepatology, Gastroenterology, Liver Surgery, Endoscopy, Biopsy, Transplantation, ICU, and Post-Transplant care.",
    problem:
      "Specialized hepatology and transplant departments manage fragmented clinical records across longitudinal lab panels, histopathology biopsies, endoscopy suites, MDT transplant workups, and multilingual patient follow-ups.",
    solution:
      "Engineered a central LangGraph StateGraph orchestrator routing least-privilege, RBAC-verified tool calls across 6 specialized clinical agents with mandatory Human Approval Centre checkpoints and tamper-evident audit trails.",
    contribution:
      "Designed and implemented the LangGraph multi-agent orchestrator and 6 specialized clinical agents, FastAPI + SQLAlchemy 2.0 UUID backend, PyMuPDF/Tesseract biopsy OCR pipeline, Qdrant RAG grounding, 9-role RBAC with researcher de-identification, and React 19 TypeScript clinical portal.",
    keyFeatures: [
      "Central LangGraph StateGraph orchestrator routing across 6 specialized agents: Clinical Assistant, Liver Transplant, Biopsy Intelligence, Endoscopy Workflow, OPD Scheduling, and Patient Follow-up.",
      "Patient 360° longitudinal biomarker tracking (11 liver/renal markers, MELD-Na & Child-Pugh context) grounded in Qdrant SOP RAG citations.",
      "PyMuPDF + Tesseract OCR biopsy extraction (Metavir/Ishak staging) and bilingual English/Hindi post-discharge follow-up tracking.",
      "9-role RBAC, Human Approval Centre, SHA-256 hash-chained immutable audit logs, and HL7 FHIR R4 / HL7 v2 ORU^R01 adapters.",
    ],
    architectureNodes: [
      { label: "LangGraph Supervisor", detail: "Intent Routing · Prompt-Injection Guardrails" },
      { label: "6 Specialist Agents", detail: "Clinical · Transplant · Biopsy · Endoscopy · OPD · Follow-up" },
      { label: "Least-Privilege Tools", detail: "9-Role RBAC · Qdrant RAG · Tesseract OCR" },
      { label: "Clinical Governance", detail: "Human Approval Centre · SHA-256 Audit Chain" },
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "FastAPI",
      "LangGraph",
      "Qdrant",
      "PostgreSQL",
      "SQLAlchemy 2.0",
      "PyMuPDF",
      "Tesseract OCR",
      "Redis",
    ],
    accessNote: "Auth-gated clinical demo environment; architecture verified directly from repository source.",
  },
  {
    id: "capf-commander",
    title: "CAPF Commander AI Agent",
    subtitle: "Autonomous UPSC CAPF AC Preparation & Fitness Intelligence Platform",
    category: "Autonomous Multi-Agent EdTech",
    accent: "violet",
    githubUrl: "https://github.com/mdashraf930590/CAPF-Commander-AI-Agent",
    liveUrl: "https://capf-commander-ai-agent.vercel.app/",
    logoPath: "/images/capf-commander-logo.png",
    overview:
      "An autonomous multi-agent study, exam evaluation, current affairs, and physical conditioning platform engineered for UPSC Central Armed Police Forces (Assistant Commandants) aspirants.",
    problem:
      "Working and college UPSC CAPF AC aspirants must simultaneously coordinate Paper I objective mastery, Paper II descriptive writing, daily current affairs linkages, spaced revision, and Stage II PET/PST physical benchmarks without burning out.",
    solution:
      "Created ChiefOrchestratorAgent coordinating 8 domain agents, local RAG retrieval, APScheduler accountability workflows, RSS current affairs ingestion, and adaptive spaced repetition in a unified Next.js + FastAPI command center.",
    contribution:
      "Built the ChiefOrchestratorAgent and 8 specialist agents, APScheduler autonomous notification/EOD/weekly audit jobs, Paper I (+2/-0.67) and Paper II rubric engines, PET fitness planner, local RAG pipeline, and Next.js App Router dashboard.",
    keyFeatures: [
      "ChiefOrchestratorAgent routing 8 specialized agents: SyllabusIntelligence, StudyPlanner, ReminderAccountability, CurrentAffairs, AITutor, FitnessPETCoach, Revision, and PerformanceAnalytics.",
      "Official CAPF AC Paper I simulator (+2 / -0.67 negative marking) and Paper II rubric evaluator (essays, précis, comprehension, counter-arguments, report writing).",
      "Autonomous APScheduler jobs (morning routine, reminder check-ins & overdue escalation, EOD report, Sunday weekly audit) plus Minimum Viable Plan (MVP) busy-day recovery.",
      "Live RSS ingestion (PIB, The Hindu, Indian Express) with 10–15 daily MCQs, Day 1/3/7/15/30 spaced repetition, Mistake Notebook, and multi-provider LLM routing (Gemini, OpenAI, Claude, Ollama, Offline).",
    ],
    architectureNodes: [
      { label: "ChiefOrchestrator", detail: "Intent Classifier · 8 Domain Agents" },
      { label: "RAG & Multi-LLM", detail: "TF-IDF/Vector RAG · Gemini · Claude · Ollama" },
      { label: "APScheduler Engine", detail: "Morning Briefing · Overdue Escalation · Weekly Audit" },
      { label: "Exam & PET Suite", detail: "Paper I/II Lab · Spaced Repetition · PET Coach" },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Recharts",
      "Zustand",
      "FastAPI",
      "SQLAlchemy 2.0",
      "APScheduler",
      "Feedparser",
      "PostgreSQL",
    ],
  },
];

export const ACCEPTED_PUBLICATION = {
  title:
    "Parkinson's Disease or Ageing? Age-Controlled Evaluation of Classical and Foundation-Model Voice Representations",
  venue: "BRAINCON 2027 · Springer",
  shortVenue: "BRAINCON 2027 · Springer",
  host: "Nguyen Tat Thanh University (NTTU), Ho Chi Minh City, Vietnam",
  status: "Accepted",
  summary:
    "Age-controlled evaluation comparing classical acoustic features and speech foundation-model representations to separate Parkinson's disease voice pathology from confounding physiological ageing effects.",
  tags: [
    "Parkinson's Disease",
    "Age-Controlled Evaluation",
    "Classical Voice Features",
    "Foundation Models",
    "Speech Biomarkers",
    "Springer",
  ],
};

export const PUBLICATION = {
  title:
    "Forecasting Traffic Congestion on Indian Roads Using External Information and GNN",
  authors: "Md Ashraf and R. Jayadevan",
  conference:
    "4th International Conference on Computer, Electronics and Electrical Engineering and Their Applications (IC2E3-2026)",
  shortVenue: "IC2E3-2026 · NIT Uttarakhand",
  host: "National Institute of Technology (NIT) Uttarakhand, India",
  date: "14th – 15th May 2026",
  status: "Presented at International Conference (Certificate of Participation)",
  certificateId: "NITUK/IC2E3/26/PAC/OFL/PID/573",
  summary:
    "Investigated spatio-temporal traffic congestion forecasting tailored to heterogeneous Indian road networks by modeling road topology with Graph Neural Networks (GNNs) augmented with external contextual information—capturing non-recurrent disruptions and contextual signals beyond standard traffic sensor time series.",
  highlights: [
    "Modeled spatial dependencies across Indian road networks using Graph Neural Network architectures.",
    "Integrated external contextual signals alongside spatio-temporal traffic dynamics to improve forecasting fidelity.",
    "Presented research findings in person at the 4th IC2E3-2026 conference hosted by NIT Uttarakhand, India.",
  ],
  awardPhotoPath: "/images/ic2e3-award-photo.jpg",
  certificateImagePath: "/images/ic2e3-certificate.jpg",
  certificatePdfPath: "/IC2E3_2026_Certificate.pdf",
};

export const EDUCATION: EducationItem[] = [
  {
    id: "ait-pune",
    institution: "Army Institute of Technology (AIT), Pune",
    degree: "M.E. Computer Engineering (Data Science)",
    location: "Pune, India",
    period: "2024 – 2026",
    cgpa: "8.29 / 10",
    highlights: [
      "Postgraduate specialization in Data Science, Machine Learning, Graph Neural Networks, and Applied AI.",
      "Conducted conference-presented GNN traffic forecasting research (IC2E3-2026, NIT Uttarakhand) and built local LLM RAG financial assistance systems.",
    ],
  },
  {
    id: "kmclu-lucknow",
    institution: "Khwaja Moinuddin Chishti Language University",
    degree: "B.Tech. CSE (AI & Machine Learning)",
    location: "Lucknow, India",
    period: "2020 – 2024",
    cgpa: "8.20 / 10",
    highlights: [
      "Undergraduate degree in Computer Science & Engineering with specialization in Artificial Intelligence & Machine Learning.",
      "Built foundational expertise in Python, SQL, supervised/unsupervised learning, computer vision, and backend engineering.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "python-ml-finance",
    title: "Python & ML for Financial Analysis",
    issuer: "Certified Training Program",
    type: "Certificate",
    details:
      "Applied Python data science and machine learning workflows to quantitative financial analysis, time-series modeling, and automated risk/return evaluation.",
    topics: ["Python", "Quantitative Analysis", "Machine Learning", "Pandas"],
  },
  {
    id: "internshala-python",
    title: "Programming with Python",
    issuer: "Internshala Trainings",
    type: "Certificate",
    details:
      "Structured Python programming certification covering object-oriented design, data structures, SQLite database integration, and GUI/application scripting.",
    topics: ["Python OOP", "Data Structures", "SQLite", "Application Logic"],
  },
  {
    id: "zidio-ds-cert",
    title: "Data Science and Analytics Internship",
    issuer: "Zidio Development",
    type: "Internship",
    details:
      "Completed Summer 2024 industry internship focused on behavioral customer segmentation using K-Means clustering, Elbow optimization, and Silhouette validation.",
    topics: ["K-Means", "Behavioral Segmentation", "Silhouette Score", "Scikit-learn"],
  },
  {
    id: "linuxworld-summer",
    title: "Summer Internship",
    issuer: "LinuxWorld Informatics",
    type: "Internship",
    details:
      "Hands-on technical summer internship building practical engineering fundamentals across Linux environments, automation scripting, and applied tooling.",
    topics: ["Linux", "Automation", "Software Engineering"],
  },
  {
    id: "bda-aws-bi-workshop",
    title: "BDA, AWS, Power BI & Tableau (2-Day Workshop)",
    issuer: "Technical Intensive Workshop",
    type: "Workshop",
    details:
      "Two-day intensive technical workshop covering Big Data Analytics (BDA) concepts, AWS cloud fundamentals, and interactive BI dashboarding with Power BI and Tableau.",
    topics: ["Big Data Analytics", "AWS", "Power BI", "Tableau"],
  },
];

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Research" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Credentials" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
