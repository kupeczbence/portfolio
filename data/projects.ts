export type Project = {
  slug: string;
  name: string;
  description: string;
  hasDemo?: boolean;
  hasVideo?: boolean;
  hasImages?: boolean;
  demoLink?: string;
  screenshots?: string[];
  longDescription?: string;
  features?: string[];
  techStack?: string[];
  video?: string;
};

export const projects: Project[] = [
  {
    slug: "churn-mlops",
    name: "Fullstack Customer Churn Prediction System",
    description: "A fullstack Machine Learning application that predicts customer churn and provides real-time predictions through a deployed API and interactive web interface.",
    longDescription:
    "A complete end-to-end Machine Learning project that covers data preprocessing, model training, API development, and frontend integration. The system uses a Random Forest Classifier to predict customer churn based on tenure and billing features. The trained model is exposed via a FastAPI backend, containerized using Docker, and deployed on Render. A responsive React frontend allows users to input customer data and receive real-time predictions with probability visualization. The project demonstrates practical MLOps skills including model serving, API integration, and fullstack deployment.",
    features: [
    "Machine Learning Model: Built and trained a Random Forest Classifier for churn prediction.",
    "Data Preprocessing Pipeline: Implemented feature engineering and handling of missing values using Pandas.",
    "REST API Development: Designed a FastAPI backend to serve real-time predictions.",
    "Frontend Integration: Developed an interactive React UI for user input and visualization of churn probability.",
    "Containerization: Dockerized the backend to ensure consistent deployment environments.",
    "Cloud Deployment: Deployed backend on Render and connected it with the frontend for public access.",
    "Real-time Predictions: Users can input data and instantly receive churn probability and classification.",
    "API Communication: Integrated frontend and backend via HTTP requests with proper error handling.",
    ],
    techStack: [
    "Python",
    "Scikit-learn",
    "FastAPI",
    "Pandas",
    "Docker",
    "React",
    "JavaScript",
    "Render",
    "Pydantic"
    ],
    hasDemo: true,
    hasVideo: false,
    hasImages: true,
    demoLink: "https://churn-frontend2.onrender.com",
    screenshots: [
    "/images/fullstackmlops/fullstack1.png", "/images/fullstackmlops/fullstack2.png",
    ],
  },
  {
    slug: "cv-processing-webapp",
    name: "CV Processing and Validation Web Application",
    description: "A full-stack automated parsing and validation system that uses Large Language Models (LLMs) to evaluate job candidates against specific requirements.",
    longDescription:
    "This enterprise-grade application automates the initial screening phase of recruitment. It combines a Spring Boot backend with OpenAI's GPT models to transform unstructured PDF resumes into structured data. The system features a custom-built Java validation engine that runs complex business logic—checking for specific experience years, mandatory tech stacks (Java, LLMs), and language proficiencies—while providing a real-time, reactive frontend for HR professionals.",
    features: [
    "LLM-Powered Data Extraction: Integrated OpenAI's API to parse unstructured text into strictly typed JSON objects using custom prompt engineering and Jackson-based mapping.",
    "Robust PDF Processing Pipeline: Leveraged Apache PDFBox for high-fidelity text extraction from multi-page documents before processing through the AI layer.",
    "Custom Business Logic Engine: Developed a Java-based validation service that performs deep analysis on extracted data (Experience years, Skill correlation, and Profile sentiment).",
    "Clean RESTful Architecture: Built a modular Spring Boot controller system with separate concerns for Document Handling, AI Integration, and Data Validation.",
    "Full-Stack Interaction: Designed a modern HTML5/CSS3 frontend that communicates with the API via asynchronous Fetch calls, featuring real-time compliance reporting and progress tracking.",
    "Enterprise Security & Config: Implemented environment-variable-based API key management and a global CORS configuration for secure, cross-origin web access."
    ],
    techStack: [
    "Java 17+ (Spring Boot)",
    "OpenAI API (GPT Integration)",
    "Apache PDFBox",
    "Lombok (Clean Code Utilities)",
    "JavaScript (ES6+)",
    "Jackson (JSON Processing)",
    "HTML5 / CSS3 (Responsive Design)"
    ],
    hasDemo: false,
    hasVideo: true,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/javacv/java teszt1.png", "/images/javacv/java teszt2.png",],
    video: "/videos/javacvvid/javavideo.mp4",
  },
  {
  slug: "contract-analyzer-agentic-ai",
  name: "Contract Analyzer Agentic AI Web Application",
  description: "An AI-powered legal document analysis system that extracts risks, summarizes contracts and answers natural language questions using LLMs and a RAG pipeline.",

  longDescription:
    "This full-stack Agentic AI application automates legal contract understanding using Large Language Models (OpenAI GPT-4.1-mini) combined with a Retrieval-Augmented Generation (RAG) system. Users can upload PDF contracts, which are processed and converted into structured text. The system then performs multi-step AI analysis including risk detection, simplification into plain English and interactive Q&A. A modern React frontend provides a real-time, chat-like experience with drag-and-drop file upload, animated UI components and dynamic risk visualization.",

  features: [
    "Natural language contract analysis powered by OpenAI GPT models for summarization, risk detection and explanation generation",
    "Multi-step agentic workflow separating reasoning into modular AI components (summarization, risk analysis, simplification and Q&A)",
    "Retrieval-Augmented Generation (RAG) pipeline enabling context-aware contract question answering",
    "Structured JSON output pipeline for transforming unstructured LLM responses into frontend-ready risk objects",
    "Interactive React-based UI with drag-and-drop PDF upload, real-time chat interface and animated UX components (Framer Motion)",
    "Dynamic risk visualization system with severity-based UI highlighting (low / medium / high risk categorization)",
    "FastAPI-based backend architecture enabling clean separation between AI processing and frontend communication",
    "Secure environment-based configuration for API key management and deployment safety using .env files"
  ],

  techStack: [
    "Python (FastAPI)",
    "OpenAI API (GPT-4.1-mini)",
    "RAG Pipeline",
    "PDF Processing",
    "React.js",
    "Tailwind CSS",
    "Framer Motion",
    "JavaScript (ES6+)",
  ],

  hasDemo: false,
  hasVideo: true,
  hasImages: true,

  screenshots: [
    "/images/contractai/frontend1.png",
    "/images/contractai/frontend2.png",
    "/images/contractai/frontend3.png",
    "/images/contractai/backend1.png",
    "/images/contractai/backend2.png",
    "/images/contractai/backend3.png",
    "/images/contractai/backend4.png",
    
  ],

  video: "/videos/contractaivid/agenticaicontractanalyzer2.mp4"
  },
  {
    slug: "cv-analyzer",
    name: "Autonomous CV Analyzer Agent",
    description: "An AI-powered recruitment tool that automates resume screening and candidate-job alignment using LLM reasoning.",
    longDescription:
    "An agentic AI system designed to streamline the hiring process by extracting structured data from PDF resumes and job descriptions. The system leverages a local Large Language Model (TinyLlama) for requirement analysis and utilizes a custom scoring algorithm to provide a quantitative match between candidate profiles and job roles.",
    features: [
    "Automated PDF text extraction and preprocessing from unstructured documents",
    "Deterministic skill identification using optimized Regex-based parsing",
    "LLM-powered (TinyLlama) skill extraction from complex job descriptions",
    "Quantitative scoring engine with automated skill normalization and matching",
    "Interactive Streamlit dashboard for real-time candidate analysis and visualization",
    "Robust fallback mechanisms to maintain system reliability during LLM processing",
  ],
    techStack: [
    "Python",
    "Streamlit",
    "HuggingFace Transformers",
    "LangChain",
    "PyPDF / pypdf",
    "TinyLlama (LLM)",
  ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/cvanalyzer/CVAgent 1.png", "/images/cvanalyzer/CVAgent 2.png", "/images/cvanalyzer/CVAgent 3.png"],
    video: "",
  },
  {
    slug: "sql-agent",
    name: "Local SQL Agent with LLM Feedback",
    description: "An intelligent database assistant that transforms natural language questions into executable SQL queries with automated error correction.",
    longDescription:
    "A robust AI agent designed to bridge the gap between non-technical users and relational databases. The system translates plain English questions into complex SQL queries using local LLMs (Llama 3). It features a unique 'self-healing' loop: if a generated query fails, the agent captures the database error, analyzes it, and iteratively refines the SQL code until a successful execution is achieved.",
    features: [
    "Natural Language to SQL translation for relational database querying",
    "Self-healing execution loop with automated error feedback and query refinement",
    "Schema-aware prompting with support for complex JOINs and aggregations",
    "Privacy-focused local LLM integration using Ollama and LangChain",
    "Automated database initialization and mock data management for testing",
    "Robust response parsing to ensure clean, executable code generation",
    ],
    techStack: [
    "Python",
    "LangChain",
    "Ollama (Llama 3)",
    "SQLite3",
    "SQL",
    "Prompt Engineering",
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/sqlagent/Agentic AI er.1..png"],
    video: "",
  },
  {
    slug: "churn-mlops",
    name: "End-to-End Customer Churn Prediction System",
    description: "An end-to-end Machine Learning solution that predicts customer attrition and serves real-time inferences through a containerized FastAPI application.",
    longDescription:
    "A comprehensive data science project covering the entire lifecycle from raw data preprocessing to cloud deployment. The system utilizes a Random Forest Classifier to identify at-risk customers based on usage patterns and billing data. The model is served via a high-performance REST API, fully containerized with Docker to ensure environment parity, and deployed to a cloud environment (Render) for public accessibility.",
    features: [
    "Predictive Modeling: Implemented a Random Forest Classifier with optimized hyperparameters for churn forecasting.",
    "Data Engineering: Developed custom preprocessing pipelines for automated feature encoding and handling of missing values.",
    "Real-time Inference API: Engineered a high-performance REST API using FastAPI for sub-second churn probability results.",
    "Containerization: Fully Dockerized the application to ensure consistency across development, testing, and production environments.",
    "Cloud Deployment: Established a CI/CD-ready deployment workflow on Render for automated hosting.",
    "Type Safety: Utilized Pydantic models for strict input validation and data integrity during API requests.",
    ],
    techStack: [
    "Python",
    "Scikit-learn",
    "FastAPI",
    "Pandas",
    "Docker",
    "Joblib",
    "Render",
    "Pydantic"
    ],
    hasDemo: true,
    hasVideo: false,
    hasImages: true,
    demoLink: "https://churn-api-a9qg.onrender.com/docs",
    screenshots: ["/images/churnmlops/teszt1.png", "/images/churnmlops/teszt2.png",],
  },
  {
    slug: "rag-pdf-chatbot",
    name: "RAG PDF Chatbot with Phi-2/TinyLlama",
    description: "A private, local Knowledge Retrieval system that allows users to have context-aware conversations with PDF documents using Vector Search and SLMs.",
    longDescription:
    "A full-stack RAG (Retrieval-Augmented Generation) application built to process and query unstructured PDF data. The system implements a sophisticated pipeline: documents are partitioned into semantic chunks, transformed into high-dimensional embeddings, and indexed in a FAISS vector store. At query time, the system performs semantic retrieval to provide grounded context to local Small Language Models (TinyLlama or Phi-2), ensuring accurate answers while maintaining 100% data privacy.",
    features: [
    "End-to-End RAG Pipeline: Seamless integration of document loading, semantic chunking, and vector indexing.",
    "Semantic Vector Search: Utilizes FAISS and Sentence-Transformers for high-speed, context-aware information retrieval.",
    "Local SLM Integration: Optimized for privacy and performance using TinyLlama and Microsoft's Phi-2 models via HuggingFace.",
    "Explainable AI (XAI): Features a source-tracking mechanism that highlights exactly which document segments were used to generate each answer.",
    "Interactive UI: A polished Streamlit-based chat interface with session persistence and real-time latency monitoring.",
    "Optimized Text Processing: Implements Recursive Character Splitting with overlap to preserve semantic continuity across chunks.",
    ],
    techStack: [
    "Python",
    "LangChain",
    "FAISS (Vector Database)",
    "Streamlit",
    "HuggingFace (Transformers)",
    "Phi-2 / TinyLlama (LLMs)",
    "Sentence-Transformers (Embeddings)",
    "PyPDF"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/ragtinyllamaphi2/tinyllama 1.png", "/images/ragtinyllamaphi2/tinyllama 2.png", "/images/ragtinyllamaphi2/tinyllama3.png","/images/ragtinyllamaphi2/phi2 1.png","/images/ragtinyllamaphi2/phi2 2.png","/images/ragtinyllamaphi2/phi2 3.png"],
  },
  {
  slug: "ab-testing-simulation",
  name: "Advanced A/B Testing & Statistical Analysis",
  description: "An advanced A/B testing project combining frequentist and Bayesian methods, simulation, and power analysis to evaluate conversion rate differences and decision reliability.",
  
  longDescription:
  "A comprehensive end-to-end A/B testing project that simulates user-level data to evaluate the impact of a product change on conversion rates. The project applies both frequentist (two-proportion z-test, confidence intervals) and Bayesian approaches to assess statistical significance. In addition, repeated simulations are used to evaluate the robustness of the results. Despite an initially significant outcome, simulation reveals that the result is not stable due to insufficient statistical power. The project also includes power analysis to estimate the required sample size for reliable decision-making, demonstrating strong understanding of experimental design, uncertainty, and real-world product analytics.",
  
  features: [
    "User-Level Data Simulation: Generated realistic A/B test data using binomial distributions.",
    "Frequentist A/B Testing: Implemented two-proportion z-test and hypothesis testing.",
    "Confidence Intervals: Quantified uncertainty in conversion rates for both variants.",
    "Bayesian A/B Testing: Estimated probability that variant B outperforms A using Beta distributions.",
    "Simulation Analysis: Repeated experiment 1000 times to evaluate statistical robustness.",
    "p-value Distribution: Visualized variability and instability of statistical significance.",
    "Power Analysis: Estimated required sample size to detect small effects reliably.",
    "Data Visualization: Created clear plots for conversion rates, posterior distributions, and simulations.",
    "Decision Analysis: Evaluated conflicting statistical signals and translated them into business insights."
  ],
  
  techStack: [
    "Python",
    "NumPy",
    "Pandas",
    "Statsmodels",
    "Matplotlib"
  ],
  
  hasDemo: false,
  hasVideo: false,
  hasImages: true,
  
  demoLink: "",
  
  screenshots: [
    "/images/abtest/abtesztteljes1.png",
    "/images/abtest/abtesztteljes2.png"
  ]
  },
  {
    slug: "churn-xai",
    name: "Customer Churn Prediction with Explainable AI",
    description: "A modular machine learning framework that predicts customer attrition and identifies key churn drivers using SHAP interpretability.",
    longDescription:
    "A production-ready, modular ML pipeline designed to solve the 'black-box' problem in predictive modeling. The system implements a clean separation of concerns—from data ingestion and specialized preprocessing to evaluation and model explanation. By integrating SHAP (SHapley Additive exPlanations), the project provides granular insights into which customer behaviors (e.g., tenure, billing charges) most significantly impact the model's predictions, enabling data-driven retention strategies.",
    features: [
    "Modular Architecture: Decoupled Python components for data loading, preprocessing, training, and evaluation for high maintainability.",
    "Explainable AI (XAI) Integration: Leveraged SHAP to generate summary plots that visualize feature importance and local model decisions.",
    "Robust Preprocessing: Automated handling of dirty data, including type coercion for numerical fields and median imputation for missing values.",
    "Comprehensive Evaluation: Performance tracking using ROC-AUC scores and detailed classification reports (Precision/Recall/F1-Score).",
    "Automated Insight Generation: System automatically exports visual interpretability reports for non-technical stakeholders.",
    "Feature Engineering: Implemented efficient One-Hot Encoding and feature alignment for Random Forest compatibility.",
    ],
    techStack: [
    "Python",
    "Scikit-learn",
    "SHAP (Explainable AI)",
    "Pandas",
    "Matplotlib",
    "OS & File I/O"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/churnshap/runresult.png", "/images/churnshap/shap_summary.png",],
  },
  // {
  // slug: "product-analytics-dashboard",
  // name: "Product Analytics & A/B Testing Dashboard",
  // description: "An interactive product analytics dashboard combining SQL, funnel analysis, and A/B testing with real-time simulation to support data-driven decision making.",

  // longDescription:
  // "An end-to-end product analytics project that simulates user behavior and provides an interactive dashboard for analyzing user funnels and A/B testing results. The system generates event-level data (visit, signup, purchase), stores it in an in-memory SQL database, and uses SQL queries for aggregation and analysis. The dashboard enables real-time experimentation by allowing users to dynamically adjust conversion rates and sample size, demonstrating how effect size and data volume impact statistical significance. In addition to statistical testing (two-proportion z-test), the project focuses on business interpretation, identifying funnel drop-offs and translating analytical results into actionable product decisions. This project demonstrates strong skills in SQL, data analysis, experimentation and product thinking.",

  // features: [
  //   "User Behavior Simulation: Generated realistic event-level data (visit, signup, purchase).",
  //   "SQL-Based Analytics: Used SQL queries for funnel aggregation and A/B group analysis.",
  //   "Funnel Analysis: Measured user drop-offs across product stages.",
  //   "A/B Testing Integration: Applied two-proportion z-test to compare conversion rates.",
  //   "Interactive Simulation: Enabled dynamic adjustment of conversion rates and sample size via dashboard sliders.",
  //   "Real-Time Visualization: Built interactive charts using Plotly.",
  //   "Effect Size Interpretation: Classified differences as small, moderate, or large.",
  //   "Business Insight Generation: Identified key bottlenecks in the user journey.",
  //   "Decision Support: Translated statistical results into actionable product recommendations."
  // ],

  // techStack: [
  //   "Python",
  //   "Streamlit",
  //   "Pandas",
  //   "NumPy",
  //   "SQLite",
  //   "Plotly",
  //   "Statsmodels"
  // ],

  // hasDemo: false,
  // hasVideo: false,
  // hasImages: true,

  // demoLink: "",

  // screenshots: [
  //   "/images/sqlabtest/sqlteszt1.png",
  //   "/images/sqlabtest/sqlteszt2.png",
  //   "/images/sqlabtest/sqlteszt3.png",
  //   "/images/sqlabtest/sqlteszt4.png",
  // ]
  // },
  {
    slug: "house-price-prediction",
    name: "House Price Prediction & Investment Analysis",
    description: "A high-precision predictive engine using Stacking Ensemble methods to identify undervalued real estate investment opportunities.",
    longDescription:
    "An advanced regression pipeline built on the Ames Housing dataset to predict property values with state-of-the-art accuracy. The system employs a Stacking Regressor that harmonizes XGBoost and LightGBM through a Ridge meta-learner. Beyond raw prediction, the project features a custom business logic layer that reverses log-transformed prices to identify 'undervalued' assets—properties where the market price is significantly lower than the AI-estimated intrinsic value.",
    features: [
    "Stacking Ensemble Architecture: Combined XGBoost and LightGBM with a RidgeCV meta-model for superior generalization.",
    "Automated Preprocessing Pipeline: Integrated Scikit-Learn Pipelines with RobustScaling and One-Hot Encoding to handle outliers and categorical variance.",
    "Investment Signal Generation: Developed a financial discovery layer that calculates 'Potential Profit' and 'Profit Percentage' to rank investment targets.",
    "Advanced Feature Attribution: Utilized SHAP TreeExplainers to decode the impact of complex features like square footage and neighborhood on property value.",
    "Statistical Calibration: Implemented log-transformation on target variables to normalize price distribution and stabilize heteroscedasticity.",
    "End-to-End Workflow: A complete data-to-decision pipeline, including data cleaning, training, evaluation, and business reporting (CSV export).",
    ],
    techStack: [
    "Python",
    "XGBoost",
    "LightGBM",
    "Scikit-learn (StackingRegressor)",
    "SHAP",
    "Pandas & NumPy",
    "Matplotlib & Seaborn"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/houseprice/Shap.png", "/images/houseprice/Actual vs Predicted values.png", ],
  },
  {
    slug: "football-dashboard",
    name: "European Football Analytics Dashboard",
    description: "An integrated football analytics platform merging real-world European league data with FIFA/FC player statistics for deep tactical insights.",
    longDescription:
    "This Plotly Dash-powered dashboard implements a dual-layer analysis system: processing multi-season match data from top European leagues (PL, La Liga, Serie A, etc.) while managing a database of 15,000+ players for scouting purposes. The system dynamically identifies team form (Best/Worst 3 matches) based on goal differentials and disciplinary metrics, utilizing mirrored visualizations to compare match-level statistics and betting odds (Avg, Pinnacle, Bet365) in real-time.",
    features: [
    "Dynamic Performance Profiling: Algorithmically identifies 'Best vs Worst 3' matches, using radar charts to contrast shooting efficiency and corner stats under extreme performance scenarios.",
    "Mirrored Match Analytics: Custom horizontal mirror-chart implementation for instantaneous visual comparison of Home vs Away statistics (shots, fouls, cards).",
    "Multi-Source Odds Aggregator: Integrated betting module displaying data from 7+ bookmakers (Pinnacle, William Hill, Bet365, etc.) via grouped bar charts to analyze market fluctuations.",
    "Position-Based Scouting: Advanced filtering by player position, featuring Rating-Potential correlation heatmaps and physical attribute distribution analysis (Preferred Foot, Body Type).",
    "Multi-Axial Player Comparison: A three-tier radar system (Physical, Offensive, Defensive) for benchmarking players across 20+ distinct attributes in a side-by-side view.",
    "Smart Data Filtering: Custom callback logic utilizing '|||' delimited metadata to ensure high-speed search and retrieval across thousands of matches, leagues, and seasons."
    ],
    techStack: [
    "Python",
    "Plotly Dash (Reactive Callbacks)",
    "Pandas (Data Wrangling & Transformation)",
    "Plotly Graph Objects (Polar Charts, Subplots)",
    "Plotly Express (Heatmaps, Pie Charts)",
    "HTML/CSS (Custom Dashboard Layout)"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/footballdata/Preview.png", "/images/footballdata/data test 1..png", "/images/footballdata/data test 2..png", "/images/footballdata/data test 3..png", "/images/footballdata/data test 4..png", "/images/footballdata/data test 5..png", "/images/footballdata/data test 6..png", "/images/footballdata/data test 7..png", "/images/footballdata/data test 8..png","/images/footballdata/data test 9..png", "/images/footballdata/data test 10..png","/images/footballdata/data test 11..png"],
  },
  {
    slug: "emotion-cnn",
    name: "Emotion Recognition CNN",
    description: "A deep learning-based computer vision pipeline designed to detect human faces and classify emotional states in static images and live video streams.",
    longDescription:
    "This project implements a sophisticated Convolutional Neural Network (CNN) trained on the FER2013 dataset to recognize seven distinct human emotions. The system integrates advanced image preprocessing (data augmentation) with a deep VGG-style architecture featuring multiple convolutional blocks, batch normalization, and dropout layers for high generalization. Beyond classification, the project features a complete inference pipeline using OpenCV and Haar Cascade classifiers to perform real-time face detection and emotion overlay on video files.",
    features: [
    "Deep CNN Architecture: Designed a 4-block Sequential model with 2x Conv2D layers per block, utilizing 32 to 256 filters to capture complex facial features.",
    "Data Augmentation Pipeline: Implemented real-time image transformation (rotation, zoom, horizontal flip) using Keras ImageDataGenerator to mitigate overfitting on the FER2013 dataset.",
    "Face Detection Integration: Integrated OpenCV’s Haar Cascade Frontal Face algorithm to dynamically identify Regions of Interest (ROI) before feeding them into the neural network.",
    "Real-Time Video Inference: Developed a video processing script that performs frame-by-frame facial detection, emotion prediction, and visual annotation, saving the output as a processed .avi file.",
    "Model Performance Analytics: Leveraged Seaborn heatmaps for confusion matrix visualization and Scikit-learn for detailed F1-score and precision/recall classification reporting.",
    "Production-Ready Serialization: Implemented model saving/loading protocols using JSON architecture and HDF5 weight files for easy deployment across different environments."
    ],
    techStack: [
    "TensorFlow / Keras",
    "OpenCV (Computer Vision)",
    "Python",
    "NumPy",
    "Seaborn & Matplotlib (Data Visualization)",
    "Scikit-learn (Evaluation Metrics)"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/computervision/kepteszt1.png", "/images/computervision/videoteszt1.png", ],
  },
  {
    slug: "csv-reporting-pipeline",
    name: "Automated CSV Reporting Pipeline",
    description: "A Python-based automated workflow that transforms raw sales data into professional HTML executive dashboards with integrated email distribution.",
    longDescription:
    "This project implements a modular ETL (Extract, Transform, Load) pipeline for automated business intelligence. It processes CSV-based sales records using Pandas, computes high-level KPIs, and generates a suite of Matplotlib visualizations. The system concludes by dynamically assembling a responsive HTML5 dashboard and automating its delivery via an SMTP-based email engine. The architecture follows clean code principles, separating data ingestion, statistical analysis, and reporting logic into a scalable directory structure.",
    features: [
    "End-to-End ETL Automation: Designed a robust pipeline that automates the transition from raw data ingestion to stakeholder delivery without manual intervention.",
    "Multi-Dimensional Business Analytics: Engineered a KPI engine to track total revenue, peak-performing products, and regional sales distribution using Pandas aggregation.",
    "Dynamic Data Visualization: Integrated a Matplotlib-based charting suite to generate bar charts for product performance, pie charts for regional shares, and time-series plots for trend analysis.",
    "Automated HTML Reporting: Developed a dynamic report generator that embeds generated assets into a custom-styled, grid-based HTML5 dashboard for executive review.",
    "SMTP Email Integration: Built a secure automated notification system using the smtplib and email.message libraries, supporting HTML attachments and TLS encryption.",
    "Modular Software Architecture: Structured the codebase into a production-ready 'src' pattern, ensuring high maintainability and testability of individual pipeline components."
    ],
    techStack: [
    "Python",
    "Pandas (Data Manipulation)",
    "Matplotlib (Data Visualization)",
    "SMTP / Email Library (Automation)",
    "HTML5 / CSS3 (Reporting Layout)",
    "OS & File I/O (Asset Management)"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/automation/teszt1..png", "/images/automation/teszt2..png", "/images/automation/teszt3.png"],
  },
  {
    slug: "fine-tuning-gpt",
    name: "Medical QA Fine-Tuning",
    description:
    "Fine-tuned GPT-2 model on medical Q&A datasets for domain-specific responses.",
    longDescription:
    "A fine-tuned GPT-2 model trained on medical question-answer datasets to generate domain-specific responses. The project includes full training pipelines, evaluation metrics, and deep analysis of model behavior using embedding similarity and layer-wise comparisons.",
    features: [
    "Custom dataset preprocessing and cleaning using pandas and HuggingFace datasets",
    "Fine-tuning GPT-2 (distilgpt2) on medical Q&A data",
    "Training pipeline with PyTorch, DataLoader, and batching",
    "Experiment tracking with Weights & Biases (wandb)",
    "Text generation with sampling (top-k, top-p, temperature)",
    "Evaluation using F1, Precision, Recall, Exact Match, BLEU, and ROUGE",
    "Semantic similarity analysis using embeddings and cosine similarity",
    "Layer-wise analysis of fine-tuned vs base model (cosine similarity, CCA, Frobenius norm)",
    "Visualization of attention maps and training metrics"
    ],
    techStack: [
    "Python",
    "PyTorch",
    "HuggingFace Transformers",
    "Datasets",
    "Pandas",
    "Weights & Biases (wandb)",
    "NLTK",
    "Scikit-learn",
    "Matplotlib",
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: false,
    demoLink: "",
    screenshots: ["/images/gptfinetuning/teszt2.png","/images/gptfinetuning/f1.png","/images/gptfinetuning/figyelmi gpt2.png","/images/gptfinetuning/frob gpt2.png","/images/gptfinetuning/korelációk gpt.png","/images/gptfinetuning/rouge skip.png","/images/gptfinetuning/rouge.png","/images/gptfinetuning/táv metrika.png", "/images/gptfinetuning/táv válaszoknál.png", "/images/gptfinetuning/Val és train össze.png" ],
  },
  {
    slug: "unity-mlagents-1v1-soccer",
    name: "1v1 Self-Play Football AI",
    description: "An AI-driven football simulation where agents master competitive play through Deep Reinforcement Learning.",
    longDescription:
    "This project utilizes the Unity ML-Agents toolkit to create a competitive 1v1 football environment. Agents are trained using the Proximal Policy Optimization (PPO) algorithm combined with a Self-Play mechanism, allowing them to evolve by competing against increasingly difficult versions of themselves. The system features a sophisticated reward shaping logic, 360-degree ray-cast vision and real-time ELO rating tracking to measure agent progression.",

    features: [
    "Deep Reinforcement Learning using PPO algorithm",
    "Self-Play mechanism for competitive skill evolution",
    "Curiosity-driven exploration to prevent local optima and spinning",
    "Dynamic reward shaping (Goal, Ball-touch and Proximity rewards)",
    "180° Ray Perception Sensors and directional vector observations",
    "Parallelized training with multiple environments for faster data collection",
    "TensorBoard integration for performance metrics and ELO tracking"
  ],

    techStack: [
    "Unity Engine",
    "C# (Scripting)",
    "Python (ML-Agents Toolkit)",
    "PyTorch (Neural Networks)",
    "YAML (Hyperparameter Configuration)",
    "TensorBoard (Data Visualization)"
    ],
    hasDemo: false,
    hasVideo: true,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/unityfootball/unityjatek1.png", "/images/unityfootball/unityjatek2.png", "/images/unityfootball/eredmeny1.png", "/images/unityfootball/tensorboard1.png", "/images/unityfootball/tensorboard2.png", "/images/unityfootball/tensorboard3.png","/images/unityfootball/tensorboard4.png","/images/unityfootball/tensorboard5.png"],
    video: "/videos/unityvid/Unityshort.mp4"
  },
  {
    slug: "rag-prompt-engineering",
    name: "RAG Prompt Engineering Experiments",
    description:
    "Retrieval-Augmented Generation (RAG) chatbot for querying PDF documents using local LLMs.",

    longDescription:
    "An interactive RAG-based chatbot that allows users to upload and query PDF documents. The system uses FAISS vector search for retrieval and a local TinyLlama model for answer generation. It supports multiple prompt strategies, real-time chat interaction, and document-grounded responses with source tracking.",

    features: [
    "PDF ingestion and parsing using PyPDFLoader",
    "Text chunking with overlap for better context retrieval",
    "Vector embeddings using sentence-transformers (MiniLM)",
    "FAISS vector database for fast similarity search",
    "Retrieval-Augmented Generation (RAG) pipeline",
    "Local LLM inference using TinyLlama (no API required)",
    "Multiple prompt strategies (basic, few-shot, guardrail)",
    "Interactive chat UI built with Streamlit",
    "Conversation memory using session state",
    "Response latency tracking",
    "Source document highlighting for transparency",
    "Expandable UI to inspect retrieved chunks"
    ],

    techStack: [
    "Python",
    "LangChain",
    "FAISS",
    "HuggingFace Transformers",
    "TinyLlama",
    "Sentence-Transformers",
    "Streamlit",
    "PyTorch"
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/prompt/result1.png", "/images/prompt/result2.png", "/images/prompt/result3.png","/images/prompt/result4.png"],
  },
  {
    slug: "manga-webshop",
    name: "Manga Webshop",
    description: "Full-stack e-commerce web application for browsing and purchasing manga products.",
  
    longDescription:
    "A complete full-stack webshop application built with a custom frontend and PHP backend. The system allows users to browse manga products, manage a shopping cart, register/login, and complete purchases through a checkout system. User data and orders are stored in a MySQL database, with the project developed and tested in a XAMPP environment.",

    features: [
    "User registration and login system with MySQL storage",
    "Shopping cart functionality with dynamic product management",
    "Checkout system for completing purchases",
    "Product listing and browsing interface",
    "Full CRUD-like interaction between frontend and backend",
    ],

    techStack: [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "MySQL",
    "XAMPP",
    ],
    hasDemo: false,
    hasVideo: false,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/mangashop/mangashop 1.png", "/images/mangashop/mangashop 2.png", "/images/mangashop/mangashop 3.png","/images/mangashop/mangashop 4.png","/images/mangashop/mangashop 5.png", "/images/mangashop/mangashop 6.png", "/images/mangashop/mangashop 7.png", "/images/mangashop/mangashop 8.png","/images/mangashop/mangashop 9.png","/images/mangashop/mangashop 10.png","/images/mangashop/mangashop 11.png","/images/mangashop/mangashop 12.png",],
  },
  {
    slug: "breakout-matlab",
    name: "Breakout Game in MATLAB",
    description: "Classic Breakout game implemented in MATLAB with real-time physics and score tracking.",
    longDescription:
    "A fully interactive Breakout-style arcade game built in MATLAB. The project includes real-time ball physics, paddle control via keyboard input, collision detection with bricks, and persistent score tracking using a CSV file system.",

    features: [
    "Real-time ball physics and collision detection",
    "Keyboard-controlled paddle movement",
    "Dynamic brick destruction system",
    "Score tracking with persistent storage (CSV)",
    "Start menu and in-game scoreboard display",
  ],

    techStack: [
    "MATLAB",
    "GUI (figure, uicontrol)",
    "Game loop logic",
    "File handling (CSV)",
    ],
    hasDemo: false,
    hasVideo: true,
    hasImages: true,
    demoLink: "",
    screenshots: ["/images/matlab/brickoutgame.png"],
    video: "/videos/matlab/BrickOutGameVideo.mp4",
  },
  {
  slug: "developer-portfolio",
  name: "Personal Developer Portfolio",
  description:
    "A modern, responsive portfolio website built with Next.js to showcase projects, skills, and experience.",

  longDescription:
    "This project is a fully responsive personal portfolio website designed to present my software engineering and data science projects in a clean and professional way. Built with Next.js and modern frontend technologies, the application features dynamic project pages, image galleries, and conditional rendering for videos and demos. The portfolio is deployed on Vercel and optimized for performance, scalability, and user experience. It serves as a central hub to demonstrate my technical skills, fullstack development experience, and deployed machine learning projects.",

  features: [
    "Modern UI built with Next.js and React",
    "Dynamic project pages using routing (slug-based navigation)",
    "Responsive design for desktop and mobile devices",
    "Image gallery with interactive previews",
    "Conditional rendering for videos and demos",
    "Reusable component-based architecture",
    "Deployed on Vercel for global accessibility",
    "Optimized performance and fast loading times"
  ],

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Vercel"
  ],
  hasDemo: false,
  hasVideo: false,
  hasImages: false,
  },
];