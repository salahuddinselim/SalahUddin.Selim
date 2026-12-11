// Shared by the homepage Research section and the chatbot's knowledge base
// (lib/chat/knowledge.ts), so the two can never disagree.
export type BadgeType = "paper" | "ml" | "security" | "fydp" | "datamining"

export interface ResearchProject {
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  type: BadgeType
  year: number
  coAuthor?: string
  paperTitle?: string
  privateRepo?: boolean
}

export const academicPapers: ResearchProject[] = [
  {
    title: "Green Computing — Carbon-Aware Precision Scheduling for LLM Inference",
    paperTitle: "Carbon-Aware Precision Scheduling for LLM Inference",
    description:
      "Investigated whether switching LLM inference precision (FP16 / INT8 / INT4) in real time based on grid carbon intensity reduces carbon footprint. Built a full measurement pipeline across 7 LLMs on a consumer RTX 3060, backtested against real ElectricityMaps data from Norway, Germany, and Poland. Key finding: on this consumer GPU, bitsandbytes quantization costs more energy, not less — 2.4× (INT8) and 7.8× (INT4) the energy per token of FP16 on the Qwen model, with smaller but still-worse multipliers on the others. A negative result, reported honestly. IEEEtran paper drafted, not yet submitted.",
    tags: ["LLM Inference", "Carbon Efficiency", "PyTorch", "bitsandbytes", "ElectricityMaps"],
    type: "paper",
    year: 2026,
    coAuthor: "Afia Tasnim Ria",
    privateRepo: true,
  },
  {
    title: "Computer Security — Forensic Artifact Survival in Containerized Environments",
    paperTitle:
      "Where Does the Evidence Go? A Systematic Study of Forensic Artifact Survival in Containerized and Serverless Compute Environments",
    description:
      "Systematic study of which digital forensic artifacts survive teardown in Docker containers, Kubernetes pods, and AWS Lambda functions — and at what capture cost. Proposes a minimal-overhead capture technique. Full research proposal, literature review (20+ papers), testbed harness, and working conference paper draft (IEEEtran, two-column) with Afia Tasnim Ria.",
    tags: ["Digital Forensics", "Docker", "Kubernetes", "Serverless", "AWS Lambda"],
    type: "paper",
    year: 2026,
    coAuthor: "Afia Tasnim Ria",
    privateRepo: true,
  },
  {
    title: "Final Year Project — Blood Cell Leukemia Classification",
    paperTitle:
      "Automated Deep-Learning System for Classifying Leukemia Subtypes from Microscopic Blood Smear Images",
    description:
      "End-to-end medical AI pipeline that classifies leukemia subtypes (ALL, AML, CLL, CML, Normal) from blood smear images. A heterogeneous 3-model teacher ensemble (ResNet50 + ConvNeXt-Tiny + Swin-Tiny) is distilled into two lightweight students (MobileNetV3-Small, ConvNeXt-Atto) deployable on cheap hardware. Includes Grad-CAM explainability heatmaps and cross-model trust scoring that flags uncertain cases for mandatory doctor review.",
    tags: ["PyTorch", "Knowledge Distillation", "Medical AI", "Computer Vision", "Grad-CAM"],
    type: "fydp",
    year: 2026,
    privateRepo: true,
  },
  {
    title: "Data Mining — GDM Biomarkers Study",
    paperTitle:
      "GDM Biomarkers: Do Composite Inflammatory Ratios Improve Gestational Diabetes Prediction?",
    description:
      "Data-mining study on NHANES 2007–2018 (n = 2,641) testing whether composite biomarker ratios (SII, SIMI, TyG, AIP, NLR) improve ML prediction of gestational diabetes history over raw lab markers. Key finding: composite ratios are a net loss across all tested models (LightGBM, XGBoost, Logistic Regression). External validation AUROC 0.632 — no overfitting. Explains the 0.47–0.92 AUROC spread in the literature as a control-group selection artefact. Elsevier-format manuscript co-authored with Afia Tasnim Ria.",
    tags: ["LightGBM", "XGBoost", "NHANES", "Biomarkers", "Clinical ML"],
    type: "datamining",
    year: 2025,
    coAuthor: "Afia Tasnim Ria",
    privateRepo: true,
  },
]

export const appliedProjects: ResearchProject[] = [
  {
    title: "Sales Prediction from Advertising Spend",
    description:
      "Regression study comparing scikit-learn Linear Regression (R² 0.899) against a PyTorch neural network (R² 0.985) on advertising spend across 200 markets. TV and radio drive sales; newspaper spend adds little.",
    tags: ["Machine Learning", "PyTorch", "scikit-learn", "Regression"],
    githubUrl: "https://github.com/salahuddinselim/CodeAlpha_Sales_Prediction",
    type: "ml",
    year: 2026,
  },
  {
    title: "COVID-19 Unemployment Impact Analysis",
    description:
      "EDA on India's unemployment rates during COVID-19 lockdowns. Visualises regional disparities and labour-market recovery curves using pandas and seaborn.",
    tags: ["Data Analysis", "pandas", "seaborn", "COVID-19"],
    githubUrl: "https://github.com/salahuddinselim/CodeAlpha_Unemployment_Analysis",
    type: "ml",
    year: 2026,
  },
  {
    title: "Iris Flower Classification — ML vs Neural Network",
    description:
      "Benchmark: Random Forest vs PyTorch neural network on Iris dataset. The network reached 93.3% accuracy against 90% for the Random Forest.",
    tags: ["Classification", "PyTorch", "scikit-learn", "Neural Network"],
    githubUrl: "https://github.com/salahuddinselim/CodeAlpha_Iris_Flower_Classification",
    type: "ml",
    year: 2026,
  },
  {
    title: "Used Car Price Prediction",
    description:
      "Predictive modelling for second-hand vehicle prices — Random Forest (R² 0.961) vs PyTorch regression (R² 0.977), with feature engineering and feature importances.",
    tags: ["Regression", "PyTorch", "scikit-learn", "Feature Engineering"],
    githubUrl: "https://github.com/salahuddinselim/CodeAlpha_Car_Price_Prediction",
    type: "ml",
    year: 2026,
  },
  {
    title: "SwasthoLink — Secure e-Prescription System",
    description:
      "RSA-signed digital prescriptions with 2FA, role-based access, and pharmacist audit trail for doctors, hospitals, and pharmacies.",
    tags: ["Laravel", "RSA Cryptography", "2FA", "Healthcare"],
    githubUrl: "https://github.com/salahuddinselim/SwasthoLink",
    type: "security",
    year: 2026,
  },
]
