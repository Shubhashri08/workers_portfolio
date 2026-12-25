export const profile = {
  role: "AI Engineer",
  tagline:
    "exploring Generative AI, multi-agent systems, and intelligent applications.",
  bio: [
    "Hi again! I’m Shubhashri, a final-year AI & Data Science student from Mumbai.",
    "I’m fascinated by how much we can get technology to do when we connect the right pieces. Sometimes that means teaching a model to recognise patterns. Other times, it means getting multiple AI agents to collaborate, giving an LLM access to the right knowledge, or building APIs that bring everything together.",
    "I like learning by building, breaking things along the way, and occasionally convincing myself that one more feature won’t hurt.",
  ],
  links: {
    Email: "mailto:shubhashri494@gmail.com",
    LinkedIn: "https://www.linkedin.com/in/shubhashri-sriram-5a05a52b7/",
    GitHub: "https://github.com/Shubhashri08",
  },
  projects: [
    {
      name: "NER Logistics",
      art: "forest",
      summary: "Planning relief routes across Northeast India",
      tools: "Geospatial analysis · Route planning · Resource allocation",
      detail:
        "A landslide can cut off a village just as supplies are on the way. The NER Disaster Logistics Intelligence Platform helps teams compare local needs, allocate supplies and replan routes when a road closes. If a location becomes unreachable, teams can also explore relocation options.",
      resources: {
        "View platform": "https://silver-sniffle.shubhashri494.workers.dev/",
      },
    },
    {
      name: "JudicAI",
      art: "network",
      summary: "Helping court teams prioritize cases and spot delays",
      tools: "Python · FastAPI · LangGraph · PostgreSQL · React",
      detail:
        "I built a registry that coordinates three agents to process incoming cases, rank their urgency and flag possible delays. The system ranked over 1,000 cases and reduced manual sorting by 90%. It also prepares summaries and review memos for court staff.",
      resources: { "View GitHub": "https://github.com/SujitSpark/JudicAi" },
    },
    {
      name: "VIGRAH AI",
      art: "city",
      summary: "Matching people and vehicles across city cameras",
      tools: "FastAPI · React · TransReID · ByteTrack",
      detail:
        "I worked on matching people and vehicles across camera feeds. The search combines visual similarity with camera location and shows when no match clears the confidence threshold, so a weak result doesn’t appear as a reliable lead.",
      resources: {
        "View platform": "https://vigrah.shubhashri494.workers.dev/",
      },
    },
    {
      name: "Docker Self-Healing",
      art: "containers",
      summary:
        "Finding the cause of container failures and automating recovery",
      tools: "Python · FastAPI · Docker SDK · React · SQLite",
      detail:
        "A failing container can generate thousands of log messages. I built a framework that collects logs in real time and flags unusual patterns. It combines machine learning, rules and language model analysis to identify likely causes and automate recovery.",
      publication:
        "Our IEEE conference paper describes how the framework diagnoses failures and recovers containers.",
      resources: {
        "Read IEEE paper": "https://ieeexplore.ieee.org/document/11748774/",
        "View GitHub": "https://github.com/shrutisubramanian/docker",
      },
    },
  ],
  skills: [
    {
      name: "AI & ML",
      short: "ML",
      demo: "delays",
      tools: "Python · PyTorch · TensorFlow · XGBoost · Computer Vision",
      description:
        "How late is unusual? Slide the threshold to see how a simple rule can flag too many trips or miss a long delay.",
      groups: {
        "Machine learning":
          "Supervised learning, unsupervised learning, classification and regression, anomaly detection, feature engineering, model evaluation",
        "Models and libraries":
          "Scikit-learn, Keras, Random Forest, Isolation Forest, NumPy, Pandas",
        "Deep learning":
          "CNNs, Transformers, Vision Transformers (ViT), transfer learning, explainable AI (XAI), Grad-CAM",
        Vision:
          "YOLO, object detection, object tracking, image classification, person and vehicle re-identification, TransReID, ByteTrack, InsightFace, ArcFace",
        "Reading text from images": "OCR, PaddleOCR, Tesseract",
        Coursework: "RNNs, LSTMs, GRUs",
      },
    },
    {
      name: "GenAI & Agents",
      short: "GenAI",
      demo: "agents",
      tools: "Multi-agent systems · LangGraph · RAG · Gemini API · Ollama",
      description:
        "Can I catch a ferry before 10? Pick a port and step through a simulated handoff between three agents.",
      groups: {
        "Language models":
          "Generative AI, large language models (LLMs), Llama, natural language processing (NLP)",
        "Agentic AI":
          "Agent orchestration, AI workflow automation, prompt engineering, structured LLM outputs",
        Retrieval:
          "Retrieval-augmented generation (RAG), semantic search, vector embeddings",
      },
    },
    {
      name: "Backend & APIs",
      short: "APIs",
      demo: "lookup",
      tools: "FastAPI · Django · Flask · Java · Spring Boot · Node.js",
      description:
        "A departure board needs a clear answer, even when a trip is missing. Send a sample API request to see both outcomes.",
      groups: {
        Services:
          "REST APIs, API integration, Express.js, microservices, Apache Kafka, SQLAlchemy",
        Programming:
          "C, C++, data structures and algorithms, competitive programming",
        "Other systems":
          "Solidity, blockchain, smart contracts, Arduino, IoT, cybersecurity fundamentals",
      },
    },
    {
      name: "Data & GIS",
      short: "Data",
      demo: "sailings",
      tools: "SQL · PostgreSQL · MongoDB · pgvector · PostGIS",
      description:
        "Which ferries go to your destination? Filter the timetable by port to see just the matching rows.",
      groups: {
        Databases: "SQLite, Supabase, Neon, vector databases, Apache Cassandra",
        "Data processing": "Apache Hadoop",
        "Geospatial AI": "GIS, WebGIS, Leaflet.js, GeoJSON, OSRM",
      },
    },
    {
      name: "Cloud & DevOps",
      short: "Cloud",
      demo: "recovery",
      tools: "AWS · Docker · Linux · Jenkins · CI/CD pipelines",
      description:
        "The timetable service has stopped responding. Try a simulated container restart and check whether the service is back.",
      groups: {
        Infrastructure: "Amazon EC2, Amazon VPC, Docker SDK",
        "Build and deployment": "Git, Maven, Apache Tomcat",
        Labs: "Google Cloud Platform (GCP)",
      },
    },
    {
      name: "Frontend",
      short: "Web",
      demo: "ticket",
      tools: "React · Next.js · JavaScript · Tailwind CSS · Framer Motion",
      description:
        "Same journey, different light. Switch the ticket palette and see how the departure time and destination stand out.",
      groups: {
        "Web foundations": "HTML, CSS, Vite",
        "Interactive apps": "Streamlit, Gradio",
      },
    },
  ],
  roles: [
    [
      "AICTE",
      "AI & Machine Learning Intern",
      "I trained an image classifier to sort waste into six categories and built a Streamlit app to test it on new photos.",
    ],
    [
      "JPMorgan Chase · Forage",
      "Software Engineering Job Simulation",
      "In this virtual simulation, I worked with Java, Spring Boot and Apache Kafka to process transaction messages.",
    ],
  ],
};
