export const profile = {
  name: "Mandeep Kumar",
  brand: "MANDEEP",
  navbarBrand: "WORKLOG",
  monogram: "MK",
  role: { en: "AI Engineer", hi: "AI Engineer" },
  email: "mk6207114453@gmail.com",
  phone: "",
  website: "https://mandeepkumar.xyz",
  location: { en: "Bhilai, Chhattisgarh, India", hi: "भिलाई, छत्तीसगढ़, भारत" },
  timezone: "Asia/Kolkata",
  available: {
    en: "Open to internships and full-time opportunities aligned with 2027 graduation",
    hi: "2027 में स्नातक के अनुरूप इंटर्नशिप और पूर्णकालिक अवसरों के लिए उपलब्ध",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/mandeep6207" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mandeep-kumar07" },
  ],
};

export type Localized = { en: string; hi: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  status: "live" | "inProgress" | "source";
  category: Localized;
  description: Localized;
  tags: string[];
  accent: string;
  url: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "scigraph",
    index: "01",
    title: "SciGraph",
    status: "source",
    category: { en: "Agentic AI & Multimodal RAG", hi: "Agentic AI और Multimodal RAG" },
    description: {
      en: "A scientific intelligence workspace that ingests research documents, combines vector retrieval with LightRAG knowledge graphs and generates evidence-grounded answers.",
      hi: "एक वैज्ञानिक इंटेलिजेंस वर्कस्पेस जो शोध दस्तावेज़ों को प्रोसेस करता है, vector retrieval को LightRAG knowledge graphs से जोड़ता है और स्रोत-आधारित उत्तर देता है।",
    },
    tags: ["Python", "FastAPI", "LightRAG", "NetworkX", "Ollama"],
    accent: "#ccff00",
    url: "https://github.com/mandeep6207/SciGraph-Multimodal-RAG-Knowledge-Graph",
    image: "/projects/scigraph.webp",
  },
  {
    id: "swasthai",
    index: "02",
    title: "SwasthAI",
    status: "source",
    category: { en: "Healthcare AI & Voice Intelligence", hi: "Healthcare AI और Voice Intelligence" },
    description: {
      en: "A multilingual healthcare access platform combining Gemini, document retrieval, urgency triage, facility discovery and Twilio voice workflows, with human escalation support.",
      hi: "एक बहुभाषी healthcare platform जो Gemini, document retrieval, urgency triage, facility discovery और Twilio voice workflows को human escalation के साथ जोड़ता है।",
    },
    tags: ["Gemini API", "ChromaDB", "FastAPI", "Twilio", "Next.js"],
    accent: "#00e0c6",
    url: "https://github.com/mandeep6207/SwasthAI-Multilingual-AI-Healthcare-Assistant-using-RAG",
    image: "/projects/swasthai.webp",
  },
  {
    id: "roadguardian",
    index: "03",
    title: "RoadGuardian AI",
    status: "source",
    category: { en: "Computer Vision & Smart Infrastructure", hi: "Computer Vision और Smart Infrastructure" },
    description: {
      en: "A road monitoring prototype presented at E-Summit 2026, combining YOLOv8 road-damage detection concepts with geospatial reporting, repair workflows and a simulated transparency layer.",
      hi: "E-Summit 2026 में प्रस्तुत road monitoring prototype, जो YOLOv8 damage-detection concepts को geospatial reporting, repair workflows और simulated transparency layer से जोड़ता है।",
    },
    tags: ["YOLOv8", "PyTorch", "OpenCV", "FastAPI", "Leaflet"],
    accent: "#f5a00f",
    url: "https://github.com/mandeep6207/Autonomous-Pothole-Detection-And-National-Road-Intelligence-Platform",
    image: "/projects/roadguardian.webp",
  },
  {
    id: "sahayaknet",
    index: "04",
    title: "SAHAYAKNET",
    status: "source",
    category: { en: "Multimodal Disaster Intelligence", hi: "Multimodal Disaster Intelligence" },
    description: {
      en: "A disaster coordination prototype with citizen requests, volunteer operations, location-aware workflows, multi-channel intake and AI-assisted response prioritization.",
      hi: "आपदा समन्वय prototype जिसमें citizen requests, volunteer operations, location-aware workflows, multi-channel intake और AI-assisted response prioritization शामिल हैं।",
    },
    tags: ["Next.js", "FastAPI", "Python", "TypeScript", "YOLOv8"],
    accent: "#ff5d8f",
    url: "https://github.com/mandeep6207/SAHAYAKNET-Unified-Disaster-Intelligence-Emergency-Response-Ecosystem",
    image: "/projects/sahayaknet.webp",
  },
  {
    id: "truthlens",
    index: "05",
    title: "TruthLens AI",
    status: "source",
    category: { en: "NLP & Machine Learning", hi: "NLP और Machine Learning" },
    description: {
      en: "An end-to-end review authenticity pipeline using text normalization, behavioral features, TF-IDF vectorization and classifier comparison for potentially manipulative content.",
      hi: "Review authenticity pipeline जो text normalization, behavioral features, TF-IDF vectorization और classifier comparison से संभावित manipulative content का विश्लेषण करता है।",
    },
    tags: ["Python", "NLP", "TF-IDF", "Logistic Regression", "Random Forest"],
    accent: "#ffdc4a",
    url: "https://github.com/mandeep6207/TruthLens-AI-Fake-Review-Manipulative-Content-Detection-System",
    image: "/projects/truthlens.webp",
  },
  {
    id: "airquality",
    index: "06",
    title: "Air Quality Analytics",
    status: "source",
    category: { en: "Predictive Analytics & Data Science", hi: "Predictive Analytics और Data Science" },
    description: {
      en: "An end-to-end data science project exploring pollution patterns across Indian cities, predicting AQI and classifying pollution severity with machine learning.",
      hi: "भारतीय शहरों में प्रदूषण पैटर्न का विश्लेषण करने, AQI का अनुमान लगाने और machine learning से प्रदूषण स्तर वर्गीकृत करने वाला end-to-end data science project।",
    },
    tags: ["Python", "Pandas", "Scikit-learn", "Random Forest", "Forecasting"],
    accent: "#7da5df",
    url: "https://github.com/mandeep6207/Air-Quality-Forecasting-And-Pollution-Analytics",
    image: "/projects/airquality.webp",
  },
];

export const services = [
  {
    num: "01",
    title: { en: "Generative & Agentic AI", hi: "Generative और Agentic AI" },
    body: {
      en: "I build AI assistants, multi-agent workflows and document intelligence systems using language models, retrieval pipelines and knowledge graphs.",
      hi: "मैं language models, retrieval pipelines और knowledge graphs से AI assistants, multi-agent workflows और document intelligence systems बनाता हूँ।",
    },
    skills: ["LLMs", "RAG", "LangGraph", "AI Agents", "Embeddings", "ChromaDB", "Knowledge Graphs", "Multimodal AI"],
  },
  {
    num: "02",
    title: { en: "Machine Learning", hi: "Machine Learning" },
    body: {
      en: "I develop predictive models using feature engineering, ensemble learning and reliable evaluation methods, from data preprocessing to model selection.",
      hi: "मैं data preprocessing से model selection तक feature engineering, ensemble learning और भरोसेमंद evaluation methods से predictive models विकसित करता हूँ।",
    },
    skills: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "CatBoost", "Feature Engineering", "Model Evaluation", "Cross-validation"],
  },
  {
    num: "03",
    title: { en: "Deep Learning & Vision", hi: "Deep Learning और Vision" },
    body: {
      en: "I work with neural networks, computer vision and signal-processing techniques to build intelligent classification, detection and prediction applications.",
      hi: "मैं neural networks, computer vision और signal processing से classification, detection और prediction applications बनाता हूँ।",
    },
    skills: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "YOLOv8", "CNN", "Autoencoders", "Signal Processing"],
  },
  {
    num: "04",
    title: { en: "Data & AI Engineering", hi: "Data और AI Engineering" },
    body: {
      en: "I connect machine learning models with real applications through APIs, databases, data analysis and deployment workflows.",
      hi: "मैं APIs, databases, data analysis और deployment workflows के माध्यम से machine learning models को वास्तविक applications से जोड़ता हूँ।",
    },
    skills: ["FastAPI", "SQL", "Pandas", "PostgreSQL", "Supabase", "Docker", "Git", "Power BI"],
  },
];

export const processSteps = [
  {
    num: "01",
    title: { en: "Research & Development Intern", hi: "Research & Development Intern" },
    organization: "International Institute of Information Technology, Naya Raipur",
    duration: "09 June 2026 – 11 August 2026",
    summary: {
      en: "Developed machine learning pipelines for smartphone-based biomedical signal analysis and non-invasive blood pressure and glucose estimation.",
      hi: "Smartphone-based biomedical signal analysis और non-invasive blood pressure तथा glucose estimation के लिए machine learning pipelines विकसित कीं।",
    },
    details: {
      en: "Outreach Internship Program · Mentor: Dr. Anurag Singh, Associate Professor. Implemented PPG signal preprocessing, filtering, detrending and feature extraction; developed regression pipelines with CatBoost, LightGBM, Extra Trees and Ridge ensembles; evaluated generalization using subject-disjoint Leave-One-Subject-Out validation; reviewed AAMI, BHS, Clarke Error Grid and MARD evaluation frameworks; contributed to experimentation, diagnostics and research documentation. Quantum Machine Learning was a secondary experimental area.",
      hi: "Outreach Internship Program · Mentor: Dr. Anurag Singh, Associate Professor. PPG preprocessing, filtering, detrending और feature extraction लागू किए; CatBoost, LightGBM, Extra Trees और Ridge ensembles के regression pipelines विकसित किए; subject-disjoint Leave-One-Subject-Out validation से generalization जाँचा; AAMI, BHS, Clarke Error Grid और MARD evaluation frameworks की समीक्षा की; experiments और research documentation में योगदान दिया। Quantum Machine Learning एक secondary experimental area था।",
    },
    skills: ["Python", "Scikit-learn", "SciPy", "LightGBM", "CatBoost", "Signal Processing"],
  },
  {
    num: "02",
    title: { en: "Lead Organizer", hi: "Lead Organizer" },
    organization: "Google Developer Groups on Campus, RCET",
    duration: "2026–2027",
    summary: {
      en: "Leading developer community initiatives, technical learning programs and collaborative events at RCET.",
      hi: "RCET में developer community initiatives, technical learning programs और collaborative events का नेतृत्व।",
    },
    details: {
      en: "Selected for the 2026–2027 campus cohort. Coordinate technical teams and developer initiatives, support hackathons and hands-on workshops, encourage collaborative development, and provide participant mentoring. This is campus community leadership, not employment at Google.",
      hi: "2026–2027 campus cohort के लिए चयनित। Technical teams और developer initiatives का समन्वय, hackathons और hands-on workshops में सहयोग, collaborative development को बढ़ावा तथा participant mentoring। यह campus community leadership है, Google में employment नहीं।",
    },
    skills: ["Community Leadership", "Technical Events", "Mentoring"],
  },
  {
    num: "03",
    title: { en: "Technical Lead", hi: "Technical Lead" },
    organization: "Google Developer Groups on Campus, RCET",
    duration: "2025–2026",
    summary: {
      en: "Led AI/ML and Data Science workshops reaching more than 800 student developers.",
      hi: "800 से अधिक student developers तक पहुँचे AI/ML और Data Science workshops का नेतृत्व किया।",
    },
    details: {
      en: "Conducted technical workshops and learning sessions, mentored students on AI/ML projects, supported code reviews and project development, and guided students on AI tools and implementation.",
      hi: "Technical workshops और learning sessions आयोजित किए, AI/ML projects पर students को mentor किया, code reviews और project development में सहयोग दिया तथा AI tools और implementation पर मार्गदर्शन किया।",
    },
    skills: ["AI/ML Workshops", "Data Science", "Code Review", "Mentoring"],
  },
  {
    num: "04",
    title: { en: "Student Mentor", hi: "Student Mentor" },
    organization: "IIIT Naya Raipur",
    duration: "July 2026 – August 2026",
    summary: {
      en: "Guided students through practical machine learning concepts and hands-on technical learning activities.",
      hi: "Practical machine learning concepts और hands-on technical learning activities में students का मार्गदर्शन किया।",
    },
    details: {
      en: "Conducted technical classes, supported programming exercises, explained AI and machine learning fundamentals, and assisted students with technical problem solving.",
      hi: "Technical classes संचालित कीं, programming exercises में सहयोग दिया, AI और machine learning fundamentals समझाए तथा technical problem solving में सहायता की।",
    },
    skills: ["Machine Learning", "Teaching", "Programming"],
  },
  {
    num: "05",
    title: { en: "B.Tech in Computer Science & Engineering", hi: "B.Tech in Computer Science & Engineering" },
    organization: "Rungta College of Engineering & Technology, Bhilai",
    duration: "September 2023 – September 2027",
    summary: {
      en: "Data Science specialization · CGPA 8.1 / 10.",
      hi: "Data Science specialization · CGPA 8.1 / 10.",
    },
    details: {
      en: "Relevant coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Machine Learning, Deep Learning, Natural Language Processing and Generative AI. Diploma in Computer Applications, Sinha Institute, Ranchi — 83%.",
      hi: "Relevant coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Machine Learning, Deep Learning, Natural Language Processing और Generative AI। Diploma in Computer Applications, Sinha Institute, Ranchi — 83%.",
    },
    skills: ["Computer Science", "Data Science", "Machine Learning"],
  },
];

export const toolbox = [
  "Python", "SQL", "PyTorch", "Scikit-learn", "LangGraph", "FastAPI",
  "PostgreSQL", "ChromaDB", "Docker", "Git", "Pandas", "Supabase",
];

export const achievements = [
  {
    num: "01",
    title: { en: "Winner — First Prize", hi: "Winner — First Prize" },
    description: { en: "National Hackatron 3.0 · BIT Sindri", hi: "National Hackatron 3.0 · BIT Sindri" },
    meta: { en: "National Competition · 2026", hi: "National Competition · 2026" },
  },
  {
    num: "02",
    title: { en: "First Runner-Up", hi: "First Runner-Up" },
    description: { en: "E-SUMMIT'26 National Hackathon · IIIT Naya Raipur", hi: "E-SUMMIT'26 National Hackathon · IIIT Naya Raipur" },
    meta: { en: "National Competition · 2026", hi: "National Competition · 2026" },
  },
  {
    num: "03",
    title: { en: "Two-Time Institutional Academic Project Award Winner", hi: "Two-Time Institutional Academic Project Award Winner" },
    description: { en: "Recognized twice for academic project work.", hi: "Academic project work के लिए दो बार सम्मानित।" },
    meta: { en: "Academic Recognition", hi: "Academic Recognition" },
  },
  {
    num: "04",
    title: { en: "Open-Source Contributions", hi: "Open-Source Contributions" },
    description: { en: "OSCG 2026: Rank 16 among 4,000+ · ECWoC 2026: Top 80 among 5,000+ · GSSoC 2026: Top 1,000 among 40,000+.", hi: "OSCG 2026: 4,000+ में Rank 16 · ECWoC 2026: 5,000+ में Top 80 · GSSoC 2026: 40,000+ में Top 1,000." },
    meta: { en: "Community & Open Source · 2026", hi: "Community & Open Source · 2026" },
  },
  {
    num: "05",
    title: { en: "Published Patent Applications", hi: "Published Patent Applications" },
    description: { en: "Two patent applications with published status; full titles and application numbers are listed.", hi: "प्रकाशित स्थिति वाले दो patent applications; उनके पूरे शीर्षक और application numbers सूचीबद्ध हैं।" },
    meta: { en: "Innovation · India", hi: "Innovation · India" },
    patents: [
        { title: "AI-Powered Skin-Adhesive Diagnostic Patch for Real-Time Health Monitoring", applicationNumber: "202521015395" },
        { title: "AI-Powered Groundnut Disease Analyzer with Real-Time Diagnosis, Environmental Insights and Sustainable Policy Guidance", applicationNumber: "202521015481" },
    ],
  },
  {
    num: "06",
    title: { en: "Research Contribution", hi: "Research Contribution" },
    description: { en: "One co-authored IEEE journal manuscript currently under review.", hi: "एक co-authored IEEE journal manuscript अभी under review है।" },
    meta: { en: "Secondary research milestone", hi: "Secondary research milestone" },
  },
];

export const expertiseWords = [
  "Artificial Intelligence", "Machine Learning", "Generative AI", "Agentic AI",
  "Multimodal RAG", "Computer Vision", "Data Science", "Deep Learning",
  "Knowledge Graphs", "Natural Language Processing", "AI Automation", "Predictive Analytics",
];

export const technologyWords = [
  "Python", "PyTorch", "FastAPI", "LangGraph", "Scikit-learn", "PostgreSQL",
  "Docker", "ChromaDB", "Supabase", "OpenCV", "XGBoost", "Groq", "Ollama",
  "LightRAG", "NetworkX", "Power BI", "Pandas", "GitHub",
];

export const research = {
  title: "A Fourier-Expressive Quantum Neural Architecture for Cardiometabolic Estimation from Smartphone Photoplethysmography",
  journal: "IEEE Transactions on Emerging Topics in Computational Intelligence",
  role: "Co-author",
  status: "Under Review",
  description: "Contributed to the implementation and experimental evaluation of a Fourier-expressive quantum neural architecture for cardiometabolic estimation using smartphone PPG signals.",
};

export const patents = [
  {
    title: "AI-Powered Skin-Adhesive Diagnostic Patch for Real-Time Health Monitoring",
    applicationNumber: "202521015395",
    filingDate: "22 February 2025",
    status: "Published Patent Application",
    description: "An AI-enabled wearable diagnostic patch concept designed for continuous health monitoring and intelligent analysis of physiological information.",
  },
  {
    title: "AI-Powered Groundnut Disease Analyzer with Real-Time Diagnosis, Environmental Insights and Sustainable Policy Guidance",
    applicationNumber: "202521015481",
    filingDate: "22 February 2025",
    status: "Published Patent Application",
    description: "An agricultural AI innovation designed to support groundnut disease identification, environmental analysis and sustainable agricultural decision-making.",
  },
];

export const legal = {
  name: profile.name,
  city: { en: "Bhilai, Chhattisgarh", hi: "भिलाई, छत्तीसगढ़" },
  country: { en: "India", hi: "भारत" },
  email: profile.email,
  host: "Vercel",
  formProvider: "UseSend",
  fontsProvider: "Fontshare",
  updated: { en: "2026", hi: "2026" },
};
