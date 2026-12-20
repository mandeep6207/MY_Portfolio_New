/**
 * ============================================================
 *  CONTENT â€” edit everything here.
 *  Each field that differs per language is { en, de }.
 *  Swap in your real name, projects, links and you're done.
 * ============================================================
 */

export const profile = {
  name: "Mandeep Kumar",
  brand: "MANDEEP",
  role: { en: "AI/ML Engineer", de: "AI/ML Engineer" },
  email: "mk6207114453@gmail.com",
  /** Shown on the 3D business card and in the shared contact card. Empty â†’ hidden. */
  phone: "",
  website: "https://mandeepkumar.xyz",
  location: { en: "Bhilai, India", de: "Bhilai, Indien" },
  timezone: "Asia/Kolkata",
  available: { en: "Open to Opportunities", de: "Offen für neue Möglichkeiten" },
  socials: [
    { label: "GitHub", href: "https://github.com/mandeep6207" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mandeep-kumar07" },
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
  status: "live" | "inProgress" | "source";
  category: { en: string; de: string };
  description: { en: string; de: string };
  tags: string[];
  accent: string;
  url: string;
  /** Website screenshot in /public/projects/. Empty string â†’ gradient fallback. */
  image: string;
};

export const projects: Project[] = [
  { id:"scigraph", index:"01", title:"SciGraph", status:"source", category:{en:"Multimodal RAG & Knowledge Graphs",de:"Multimodales RAG & Wissensgraphen"}, description:{en:"An AI research platform that analyzes scientific papers, builds knowledge graphs and generates source-grounded answers using multimodal retrieval and AI agents.",de:"Eine KI-Forschungsplattform, die wissenschaftliche Arbeiten analysiert, Wissensgraphen erstellt und mithilfe multimodaler Suche und KI-Agenten quellenbasierte Antworten erzeugt."}, tags:["Python","FastAPI","LangGraph","RAG"], accent:"#ccff00", url:"https://github.com/mandeep6207/SciGraph-Multimodal-RAG-Knowledge-Graph", image:"/projects/scigraph.webp" },
  { id:"swasthai", index:"02", title:"SwasthAI", status:"source", category:{en:"Healthcare & Voice AI",de:"Gesundheitswesen & Voice AI"}, description:{en:"A multilingual healthcare assistant that retrieves information from curated documents and supports voice interaction, urgency assessment and human review workflows.",de:"Ein mehrsprachiger Gesundheitsassistent, der kurierte Dokumente durchsucht und Sprachinteraktion, Dringlichkeitsprüfung und menschliche Prüfprozesse unterstützt."}, tags:["Gemini","ChromaDB","FastAPI","Twilio"], accent:"#00e0c6", url:"https://github.com/mandeep6207/SwasthAI-Multilingual-AI-Healthcare-Assistant-using-RAG", image:"/projects/swasthai.webp" },
  { id:"roadguardian", index:"03", title:"RoadGuardian AI", status:"source", category:{en:"Computer Vision & Infrastructure",de:"Computer Vision & Infrastruktur"}, description:{en:"An AI-powered road monitoring platform designed to detect potholes, classify road damage and coordinate infrastructure maintenance through digital reporting workflows.",de:"Eine KI-gestützte Straßenüberwachungsplattform zur Erkennung von Schlaglöchern, Klassifizierung von Straßenschäden und Koordination von Wartungsarbeiten."}, tags:["Computer Vision","Object Detection","AI"], accent:"#f5a00f", url:"https://github.com/mandeep6207/Autonomous-Pothole-Detection-And-National-Road-Intelligence-Platform", image:"/projects/roadguardian.webp" },
  { id:"sahayaknet", index:"04", title:"SAHAYAKNET", status:"source", category:{en:"Disaster & Emergency Intelligence",de:"Katastrophen- & Einsatzinformation"}, description:{en:"A disaster intelligence ecosystem that brings together emergency reports, visual incident detection and responder coordination across multiple communication channels.",de:"Ein Katastrophen-Informationsökosystem, das Einsatzberichte, visuelle Vorfallserkennung und Koordination über mehrere Kommunikationskanäle verbindet."}, tags:["Vision AI","Emergency Response","IVR"], accent:"#ff5d8f", url:"https://github.com/mandeep6207/SAHAYAKNET-Unified-Disaster-Intelligence-Emergency-Response-Ecosystem", image:"/projects/sahayaknet.webp" },
  { id:"nagarikai", index:"05", title:"NagarikAI", status:"source", category:{en:"Multimodal AI & Governance",de:"Multimodale KI & Verwaltung"}, description:{en:"A public-service intelligence prototype designed to simplify citizen interactions, improve digital service access and support AI-assisted government workflows.",de:"Ein KI-Prototyp für öffentliche Dienste, der Bürgerinteraktionen vereinfacht, digitalen Zugang verbessert und Verwaltung mit KI unterstützt."}, tags:["Multimodal AI","Governance","Automation"], accent:"#7da5df", url:"https://github.com/mandeep6207/NagarikAI-Multimodal-Governance-Intelligence-Engine-Prototype-for-Smart-Public-Service-Delivery", image:"/projects/nagarikai.webp" },
  { id:"truthlens", index:"06", title:"TruthLens AI", status:"source", category:{en:"NLP & Text Classification",de:"NLP & Textklassifikation"}, description:{en:"A machine learning system that analyzes review language and identifies potentially fake or manipulative content using text processing and TF-IDF features.",de:"Ein ML-System, das Rezensionstexte analysiert und potenziell gefälschte oder manipulativ wirkende Inhalte mithilfe von Textverarbeitung und TF-IDF erkennt."}, tags:["Python","NLP","TF-IDF","Machine Learning"], accent:"#ffdc4a", url:"https://github.com/mandeep6207/TruthLens-AI-Fake-Review-Manipulative-Content-Detection-System", image:"/projects/truthlens.webp" },
  { id:"lexcounsel", index:"07", title:"LexCounsel AI", status:"source", category:{en:"Generative AI & Legal Technology",de:"Generative KI & Rechtstechnologie"}, description:{en:"An AI-assisted legal information platform that simplifies case analysis, legal information discovery and structured document generation.",de:"Eine KI-gestützte Plattform für Recht, die Fallanalyse, Rechtsinformation und strukturierte Dokumentenerstellung vereinfacht."}, tags:["Generative AI","NLP","Legal Tech"], accent:"#6865ff", url:"https://github.com/mandeep6207/Lexcounsel-AI-Legal-Intelligence", image:"/projects/lexcounsel.webp" },
  { id:"airquality", index:"08", title:"Air Quality Analytics", status:"source", category:{en:"Data Science & Forecasting",de:"Data Science & Prognosen"}, description:{en:"An environmental analytics project exploring air pollution across Indian cities to forecast AQI, classify air quality and identify important pollution drivers.",de:"Ein Umweltanalyseprojekt zur Erkundung von Luftverschmutzung in indischen Städten, das AQI vorhersagt, Luftqualität klassifiziert und Einflussfaktoren bestimmt."}, tags:["Python","Pandas","Machine Learning"], accent:"#d4a94c", url:"https://github.com/mandeep6207/Air-Quality-Forecasting-And-Pollution-Analytics", image:"/projects/airquality.webp" },
  { id:"supplychain", index:"09", title:"Smart Supply Chain", status:"source", category:{en:"Predictive Analytics & Logistics",de:"Predictive Analytics & Logistik"}, description:{en:"A logistics intelligence platform designed to analyze transit information, identify potential disruptions and support supply chain monitoring.",de:"Eine Logistikplattform zur Analyse von Transportdaten, Erkennung möglicher Störungen und Unterstützung der Lieferkettenüberwachung."}, tags:["Analytics","Logistics","Prediction"], accent:"#22c55e", url:"https://github.com/mandeep6207/GS_Smart_Supply_Chains_PS-3", image:"/projects/supplychain.webp" },
  { id:"typingdna", index:"10", title:"TypingDNA Analytics", status:"source", category:{en:"Behavioral Machine Learning",de:"Verhaltensbezogenes Machine Learning"}, description:{en:"A behavioral analytics system that extracts typing patterns and applies machine learning to classify typing styles through interactive visual insights.",de:"Ein Verhaltensanalysesystem, das Tippmuster extrahiert und Machine Learning nutzt, um Typing-Styles in interaktiven Visualisierungen zu klassifizieren."}, tags:["Python","Feature Engineering","ML"], accent:"#8b5cf6", url:"https://github.com/mandeep6207/Typingdna-Analytics", image:"/projects/typingdna.webp" },
  { id:"timeseries", index:"11", title:"Smart Time Series", status:"source", category:{en:"Machine Learning & Forecasting",de:"Machine Learning & Prognosen"}, description:{en:"A machine learning pipeline that generates realistic time series data, explores temporal patterns and predicts future trends through forecasting experiments.",de:"Eine ML-Pipeline, die realistische Zeitreihendaten erzeugt, zeitliche Muster untersucht und Zukunftstrends durch Prognoseexperimente vorhersagt."}, tags:["Python","Time Series","Forecasting"], accent:"#ccff00", url:"https://github.com/mandeep6207/Smart-TimeSeries-Simulator", image:"/projects/timeseries.webp" },
  { id:"musicmood", index:"12", title:"Music Mood AI", status:"source", category:{en:"Audio Analytics & Classification",de:"Audioanalyse & Klassifikation"}, description:{en:"A data science project that analyzes music audio features to classify moods and genres using feature engineering, machine learning and explainable model evaluation.",de:"Ein Data-Science-Projekt, das Musikmerkmale analysiert, um Stimmungen und Genres mit Feature Engineering, ML und erklärbarer Modellbewertung zu klassifizieren."}, tags:["Python","Audio Analytics","Classification"], accent:"#00e0c6", url:"https://github.com/mandeep6207/Music-Mood-Classification-From-Audio-Features", image:"/projects/musicmood.webp" },
];

export const services = [
  {
    num: "01",
    title: { en: "Machine Learning", de: "Machine Learning" },
    body: {
      en: "I develop predictive models using classification, regression and ensemble learning, with a focus on feature engineering, reliable validation and model evaluation.",
      de: "Ich entwickle Vorhersagemodelle mit Klassifikation, Regression und Ensemble-Methoden mit Fokus auf Feature Engineering, verlässliche Validierung und Modellbewertung.",
    },
    skills: ["Python", "Scikit-learn", "XGBoost", "CatBoost", "LightGBM"],
  },
  {
    num: "02",
    title: { en: "Generative AI", de: "Generative KI" },
    body: {
      en: "I build AI assistants and document intelligence systems using large language models, multimodal retrieval, knowledge graphs and coordinated AI agents.",
      de: "Ich entwickle KI-Assistenten und Dokumentenintelligenz mit Large Language Models, multimodalem Retrieval, Wissensgraphen und koordinierten KI-Agenten.",
    },
    skills: ["LLMs", "RAG", "LangGraph", "Embeddings", "ChromaDB"],
  },
  {
    num: "03",
    title: { en: "Deep Learning & Vision", de: "Deep Learning & Vision" },
    body: {
      en: "I work with neural networks, computer vision and biomedical signals to develop image analysis, object detection and intelligent prediction systems.",
      de: "Ich arbeite mit neuronalen Netzen, Computer Vision und biomedizinischen Signalen, um Bildanalyse, Objektdetektion und intelligente Vorhersagesysteme zu entwickeln.",
    },
    skills: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "YOLOv8"],
  },
  {
    num: "04",
    title: { en: "Data Science & Engineering", de: "Data Science & Engineering" },
    body: {
      en: "I analyze complex datasets, create visual insights and connect machine learning models with applications through APIs, databases and deployment workflows.",
      de: "Ich analysiere komplexe Datensätze, erstelle Visualisierungen und verbinde ML-Modelle über APIs, Datenbanken und Deployment-Workflows mit Anwendungen.",
    },
    skills: ["SQL", "Pandas", "Power BI", "FastAPI", "Docker"],
  },
];

export const processSteps = [
  {
    num: "01",
    title: { en: "R&D Intern â€” IIIT Naya Raipur", de: "F&E-Praktikant â€” IIIT Naya Raipur" },
    body: {
      en: "Jun–Aug 2026. Worked on smartphone PPG processing, non-invasive biomarker estimation and Quantum Machine Learning under Dr. Anurag Singh, implementing models and evaluating experimental performance.",
      de: "Jun–Aug 2026. Arbeitete unter Dr. Anurag Singh an Smartphone-PPG-Verarbeitung, nicht-invasiver Biomarker-Schätzung und Quantum Machine Learning sowie an der Modellimplementierung und experimentellen Auswertung.",
    },
  },
  {
    num: "02",
    title: { en: "Lead Organizer â€” GDG on Campus", de: "Lead Organizer â€” GDG on Campus" },
    body: {
      en: "2026–2027. Selected as Lead Organizer at RCET to support developer community growth, technical learning initiatives, hackathons and student engagement.",
      de: "2026–2027. Als Lead Organizer am RCET ausgewählt, um Entwickler-Community, technische Lernangebote, Hackathons und Studierendenengagement zu unterstützen.",
    },
  },
  {
    num: "03",
    title: { en: "Technical Lead â€” GDG on Campus", de: "Technical Lead â€” GDG on Campus" },
    body: {
      en: "2025–2026. Led AI/ML and Data Science workshops reaching 800+ student developers and mentored students through technical projects, code reviews and hands-on learning.",
      de: "2025–2026. Leitete AI/ML- und Data-Science-Workshops für über 800 Studierende und betreute Projekte, Code Reviews und praktische Lernaktivitäten.",
    },
  },
  {
    num: "04",
    title: { en: "Student Mentor â€” IIIT Naya Raipur", de: "Studentischer Mentor â€” IIIT Naya Raipur" },
    body: {
      en: "Jul–Aug 2026. Conducted technical classes and guided students through machine learning concepts, hands-on activities and practical problem solving.",
      de: "Jul–Aug 2026. Leitete technische Kurse und begleitete Studierende bei Machine-Learning-Konzepten, praktischen Übungen und Problemlösung.",
    },
  },
  {
    num: "05",
    title: { en: "B.Tech â€” CSE (Data Science)", de: "B.Tech â€” CSE (Data Science)" },
    body: {
      en: "2023–2027. Pursuing Computer Science and Engineering at Rungta College of Engineering & Technology, Bhilai, with a CGPA of 8.1/10 and a specialization in Data Science.",
      de: "2023–2027. Studium der Computer Science and Engineering am Rungta College of Engineering & Technology, Bhilai, mit 8,1/10 CGPA und Spezialisierung in Data Science.",
    },
  },
];

/** Tools shown in the About section's toolbox. */
export const toolbox = [
  "Python",
  "SQL",
  "PyTorch",
  "TensorFlow",
  "FastAPI",
  "Scikit-learn",
  "Docker",
  "PostgreSQL",
];

export const testimonials = [
  {
    quote: {
      en: "Winner of National Hackatron 3.0 at BIT Sindri and First Runner-Up at the E-SUMMIT'26 National Hackathon at IIIT Naya Raipur.",
      de: "Gewinner der National Hackatron 3.0 am BIT Sindri und Erstplatzierter Zweiter beim E-SUMMIT'26 National Hackathon am IIIT Naya Raipur.",
    },
    author: "Hackathon Achievements",
    company: { en: "National Competitions · 2026", de: "Nationale Wettbewerbe · 2026" },
  },
  {
    quote: {
      en: "Co-authored two submitted IEEE journal manuscripts on smartphone PPG and Quantum Machine Learning, alongside two filed AI-powered patent applications.",
      de: "Mitautor zweier eingereichter IEEE-Manuskripte über Smartphone-PPG und Quantum Machine Learning sowie zweier eingereichter KI-Patentanmeldungen.",
    },
    author: "Research & Innovation",
    company: { en: "Healthcare AI · Agricultural AI", de: "Healthcare AI · Agricultural AI" },
  },
  {
    quote: {
      en: "Ranked 16th among 4,000+ participants in OSCG 2026, placed in the Top 80 of ECWoC and the Top 1,000 of GirlScript Summer of Code 2026.",
      de: "Rang 16 unter mehr als 4.000 Teilnehmenden bei OSCG 2026, Top 80 bei ECWoC und Top 1.000 bei GirlScript Summer of Code 2026.",
    },
    author: "Open-Source Contributions",
    company: { en: "OSCG · ECWoC · GSSoC", de: "OSCG · ECWoC · GSSoC" },
  },
];

export const marqueeWords = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Data Science",
  "Deep Learning",
  "Agentic AI",
  "Computer Vision",
  "NLP",
  "Knowledge Graphs",
  "Multimodal RAG",
  "Quantum ML",
  "Data Analytics",
];

/**
 * Legal details for Impressum & Datenschutzerklärung (src/i18n/legal.tsx).
 * Values in [square brackets] are placeholders and render highlighted on the
 * page until they're filled in. Leave optional fields as "" to hide them.
 */
export const legal = {
  name: profile.name,
  street: "",
  postalCode: "",
  city: "Bhilai",
  country: { en: "India", de: "Indien" },
  email: profile.email,
  /** optional â€” shown only if set */
  phone: "",
  /** optional — USt-IdNr. if you have one (§ 27a UStG) */
  vatId: "",
  /** hosting provider the VM is rented from (processor under Art. 28 GDPR) */
  host: {
    name: "Tech Tide Portugal Unipessoal LDA (NovaCloud-Hosting)",
    address: "Rua Daniel Guerreiro Joao 4 4AB, 8125-598 Quarteira, Portugal",
    url: "https://novacloud-hosting.com",
    /** where the VM physically runs â€” NovaCloud offers Frankfurt, Nuremberg, Eygelshoven (NL) */
    location: { en: "Frankfurt am Main, Germany", de: "Frankfurt am Main, Deutschland" },
  },
  /** how long the reverse proxy / server keeps access logs */
  logRetentionDays: "14",
  updated: { en: "October 2026", de: "Oktober 2026" },
};
