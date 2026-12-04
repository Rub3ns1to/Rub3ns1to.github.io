/**
 * Fuente única de datos bilingüe (ES / EN) del portfolio de Rubén García Núñez.
 * Se adjunta a window.PORTFOLIO_DATA para funcionar tanto en GitHub Pages como en file://.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Rubén García Núñez",
    shortName: "Rubén García",
    initials: "RGN",
    githubUsername: "Rub3ns1to",
    githubUrl: "https://github.com/Rub3ns1to",
    email: "rubengarcianunez01@gmail.com",
    location: {
      es: "Madrid, España",
      en: "Madrid, Spain"
    },
    // Opcional: añade "assets/img/avatar.jpg" si quieres usar una foto local en lugar del avatar de GitHub.
    avatarPath: "",
    // Opcional: pega aquí tu enlace completo de LinkedIn (ej. "https://www.linkedin.com/in/tu-perfil/")
    linkedinUrl: "",
    // Opcional: añade "assets/cv/CV-Ruben-Garcia-Nunez.pdf" para activar el botón de descarga del CV.
    cvPdfPath: "assets/cv/CV-Ruben-Garcia-Nunez.pdf",
    availability: {
      es: "Disponible para proyectos y oportunidades en IA, Big Data y Datos",
      en: "Open to AI, Big Data & Data engineering opportunities"
    },
    role: {
      es: "Inteligencia Artificial y Big Data · Bases de Datos y Sistemas",
      en: "Artificial Intelligence & Big Data · Databases & Systems"
    },
    tagline: {
      es: "Desarrollo proyectos de Inteligencia Artificial, Machine Learning y Big Data, apoyándome en mi base en bases de datos y sistemas (ASIR) para llevarlos a producción.",
      en: "I build Artificial Intelligence, Machine Learning, and Big Data projects, backed by my database and systems (ASIR) foundation to ship them to production."
    },
    about: {
      es: [
        "Soy una persona curiosa, proactiva y resolutiva, con facilidad para adaptarme y trabajar en equipo. Me apasionan la Inteligencia Artificial, el análisis de datos y la gestión de bases de datos, buscando siempre diseñar soluciones fiables que conecten los datos con aplicaciones reales.",
        "Actualmente curso el Máster de FP en Inteligencia Artificial y Big Data en la Cámara de Comercio de Madrid, ampliando la base técnica que adquirí en el CFGS de ASIR y en mi experiencia desplegando soluciones Odoo y administrando bases de datos en ITIC360."
      ],
      en: [
        "I'm a curious, proactive, and solution-oriented person who adapts easily and enjoys working in a team. I'm passionate about Artificial Intelligence, data analysis, and database management, always aiming to design reliable solutions that turn data into real applications.",
        "I'm currently pursuing a Vocational Master's in Artificial Intelligence & Big Data at the Madrid Chamber of Commerce, expanding the technical foundation I built in Systems Administration (ASIR) and my experience deploying Odoo solutions and administering databases at ITIC360."
      ]
    },
    highlights: [
      {
        id: "ai",
        icon: "sparkles",
        title: { es: "IA Aplicada & Machine Learning", en: "Applied AI & Machine Learning" },
        desc: {
          es: "Modelos tabulares (XGBoost, LightGBM), simulaciones Montecarlo, pipelines RAG, servidores MCP y orquestación segura de LLMs.",
          en: "Tabular ML (XGBoost, LightGBM), Monte Carlo simulations, RAG pipelines, MCP servers, and guardrail-protected LLM orchestration."
        }
      },
      {
        id: "data",
        icon: "database",
        title: { es: "Datos & Bases de Datos", en: "Data & Databases" },
        desc: {
          es: "Diseño, administración y modelado en PostgreSQL, MySQL, MariaDB, SQLite (WAL), MongoDB y bases vectoriales como Qdrant.",
          en: "Design, administration, and modeling across PostgreSQL, MySQL, MariaDB, SQLite (WAL), MongoDB, and vector stores like Qdrant."
        }
      },
      {
        id: "systems",
        icon: "server",
        title: { es: "Sistemas & Despliegue", en: "Systems & Production" },
        desc: {
          es: "Base ASIR en Linux, Windows Server, redes TCP/IP, Docker Compose, Nginx y CI/CD con GitHub Actions para llevar proyectos a producción.",
          en: "ASIR foundation in Linux, Windows Server, TCP/IP networking, Docker Compose, Nginx, and GitHub Actions CI/CD to ship projects to production."
        }
      }
    ],
    languages: [
      {
        name: { es: "Español", en: "Spanish" },
        level: { es: "Nativo", en: "Native" }
      },
      {
        name: { es: "Inglés", en: "English" },
        level: { es: "Certificado nivel B2", en: "Certified B2 Level" }
      }
    ],
    terminalStats: [
      { key: "focus", value: { es: "IA & Big Data (base ASIR)", en: "AI & Big Data (ASIR base)" } },
      { key: "location", value: { es: "Madrid, ES", en: "Madrid, ES" } },
      { key: "stack", value: { es: "Python · ML · LLMs · SQL · Docker", en: "Python · ML · LLMs · SQL · Docker" } },
      { key: "projects", value: { es: "4 proyectos públicos", en: "4 public projects" } }
    ]
  },

  // Repositorios públicos excluidos manualmente del portfolio aunque sigan visibles en GitHub
  excludedRepos: ["technova-genai-hub"],

  projects: [
    {
      id: "calcasa",
      title: "CalCasa",
      subtitle: {
        es: "Tasador Inmobiliario Multimodal (Madrid)",
        en: "Multimodal Real Estate Valuation App (Madrid)"
      },
      summary: {
        es: "Aplicación web full-stack de tasación residencial que combina XGBoost tabular entrenado con 21.551 viviendas de Madrid y auditoría visual multimodal con LLMs sobre fotografías.",
        en: "Full-stack residential valuation platform combining a tabular XGBoost pipeline trained on 21,551 Madrid properties with multimodal LLM visual auditing on property photos."
      },
      repoName: "calcasa",
      repoUrl: "https://github.com/Rub3ns1to/calcasa",
      demoUrl: "https://calcasa.onrender.com/",
      status: "live",
      statusLabel: {
        es: "Beta · Demo en vivo",
        en: "Beta · Live demo"
      },
      categories: ["ml", "ai", "fullstack"],
      metrics: [
        { es: "R² 0.9134 (XGBoost)", en: "R² 0.9134 (XGBoost)" },
        { es: "21.551 viviendas", en: "21,551 listings" },
        { es: "179 municipios · 126 barrios", en: "179 towns · 126 barrios" },
        { es: "Hasta 20 fotos + BYOK", en: "Up to 20 photos + BYOK" }
      ],
      stack: [
        "Python",
        "FastAPI",
        "XGBoost",
        "scikit-learn",
        "Gemini / OpenRouter",
        "Leaflet",
        "Tailwind CSS",
        "Docker",
        "GitHub Actions"
      ],
      challenge: {
        es: "Entrenar una red neuronal multimodal desde cero requiere millones de fotos etiquetadas y GPU dedicada. Se diseñó una arquitectura híbrida en dos fases más transparente y sostenible.",
        en: "Training an end-to-end multimodal neural network from scratch requires massive labeled image datasets and dedicated GPUs. A transparent two-stage hybrid architecture solved this cleanly."
      },
      solution: {
        es: "Modelo tabular XGBRegressor monotónico (benchmark frente a Ridge e HistGradientBoosting) para el precio base + análisis visual con Gemini/OpenRouter (o heurística Pillow local en modo demo) que pondera reforma (45 %), calidades (30 %) y luminosidad (25 %) con ajuste acotado de ±15 %, geocodificación CartoCiudad IGN, mapa Leaflet, comparador y exportación PDF.",
        en: "Monotonic XGBRegressor pipeline (benchmarked against Ridge and HistGradientBoosting) for base valuation, paired with Gemini/OpenRouter vision auditing (or local Pillow heuristics in demo mode) weighting renovation (45%), finish quality (30%), and natural light (25%) within ±15%, CartoCiudad IGN geocoding, Leaflet map, comparator, and PDF export."
      },
      highlightsList: {
        es: [
          "Estado actual: fase Beta funcional desplegada en producción y en evolución continua.",
          "Soporte BYOK ('Usa tu propia API Key') por petición sin almacenar claves en servidor ni localStorage.",
          "Testigos comparables reales anonimizados, explicabilidad por contrafactuales e historial local.",
          "CI automático con ruff + pytest + build/healthcheck Docker y despliegue público en Render."
        ],
        en: [
          "Current stage: working Beta deployed live in production and under continuous evolution.",
          "Per-request BYOK ('Bring Your Own Key') support without persisting keys on server or localStorage.",
          "Anonymized comparable listings, counterfactual local explainability, and client-side valuation history.",
          "Automated CI with ruff + pytest + Docker build/healthcheck and live deployment on Render."
        ]
      }
    },
    {
      id: "hexclimb",
      title: "HexClimb",
      subtitle: {
        es: "Planificador Prescriptivo de Ranked con Montecarlo e IA",
        en: "Prescriptive Ranked Planner with Monte Carlo & AI"
      },
      summary: {
        es: "Aplicación analítica que transforma el historial de League of Legends en un plan prescriptivo de ascenso mediante 1.000 simulaciones de Montecarlo, modelos scikit-learn y Coach IA.",
        en: "Analytics application turning League of Legends match history into a prescriptive climb plan using 1,000 Monte Carlo trajectories, scikit-learn models, and an AI Coach."
      },
      repoName: "hexclimb",
      repoUrl: "https://github.com/Rub3ns1to/hexclimb",
      demoUrl: "",
      status: "complete",
      statusLabel: {
        es: "Fase Beta",
        en: "Beta"
      },
      categories: ["ml", "ai", "fullstack"],
      metrics: [
        { es: "1.000 sims Montecarlo", en: "1,000 Monte Carlo sims" },
        { es: "Elo R² 0.876 · Win AUC 0.724", en: "Elo R² 0.876 · Win AUC 0.724" },
        { es: "Caché SQLite WAL", en: "SQLite WAL Cache" },
        { es: "Modo Demo + Riot API", en: "Demo Mode + Riot API" }
      ],
      stack: [
        "Python",
        "FastAPI",
        "NumPy",
        "scikit-learn",
        "SQLite (WAL)",
        "Chart.js",
        "OpenRouter",
        "Docker",
        "pytest"
      ],
      challenge: {
        es: "Superar las herramientas puramente descriptivas respondiendo a cuántas partidas requiere alcanzar un rango objetivo y qué brechas concretas priorizar según rol y campeón.",
        en: "Moving beyond descriptive stat portals to answer how many games are needed to reach a target rank and which specific gameplay gaps matter most per role and champion."
      },
      solution: {
        es: "Motor de métricas frente a benchmarks por rango/rol (filtrando remakes y normalizando polaridad inversa de muertes), simulador Montecarlo en NumPy (P25/P50/P75 y escenario +3 % WR) y sistema experto + modelos ML locales a coste 0 € con redacción opcional vía OpenRouter.",
        en: "Role/tier benchmark gap engine (filtering remakes and normalizing inverted death polarity), NumPy Monte Carlo simulator (P25/P50/P75 plus +3% WR scenario), and zero-cost local ML + expert system with optional OpenRouter prose coaching."
      },
      highlightsList: {
        es: [
          "Estado actual: fase Beta funcional en local/Docker y en mejora continua de modelos y métricas.",
          "Cliente asíncrono para Riot Games API con rate limiter (20/s y 100/2m) y caché SQLite en modo WAL.",
          "Pipeline ETL de Data Dragon y recolección de partidas reales para reentrenar los modelos ML.",
          "Modo Demo inmediato precargado con partidas reales para explorar el dashboard sin clave de Riot."
        ],
        en: [
          "Current stage: working Beta running locally or via Docker under continuous model refinement.",
          "Async Riot Games API client with rate limiter (20/s & 100/2m) and persistent SQLite WAL cache.",
          "Data Dragon ETL pipeline and real match collector for retraining scikit-learn models.",
          "Instant Demo Mode with real preloaded matches to test the full dashboard without a Riot key."
        ]
      }
    },
    {
      id: "calcar",
      title: "CalCar",
      subtitle: {
        es: "Tasador de Coches entre Particulares en España",
        en: "Peer-to-Peer Used Car Valuation Engine (Spain)"
      },
      summary: {
        es: "Motor de tasación 100 % local sin APIs externas orientado al mercado P2P español (Wallapop / Coches.net), con cálculo oficial de etiqueta DGT y modelo LightGBM calibrado sobre 47.921 anuncios.",
        en: "100% local valuation engine without external paid APIs tailored to the Spanish P2P market, featuring official DGT eco-label calculation and a LightGBM model trained on 47,921 listings."
      },
      repoName: "CalCar",
      repoUrl: "https://github.com/Rub3ns1to/CalCar",
      demoUrl: "",
      status: "wip",
      statusLabel: {
        es: "En desarrollo · Fase 2",
        en: "In development · Phase 2"
      },
      categories: ["ml", "fullstack"],
      metrics: [
        { es: "R² 0.9352 (LightGBM)", en: "R² 0.9352 (LightGBM)" },
        { es: "47.921 anuncios España", en: "47,921 Spain listings" },
        { es: "MAE 1.811 € · MedAE 1.028 €", en: "MAE €1,811 · MedAE €1,028" },
        { es: "100 % local · Etiqueta DGT", en: "100% local · DGT Label" }
      ],
      stack: [
        "Python",
        "LightGBM",
        "TreeSHAP",
        "FastAPI",
        "scikit-learn",
        "Pydantic",
        "pytest"
      ],
      challenge: {
        es: "Evitar los precios a la baja de los tasadores profesionales y mitigar el desfase temporal de datasets históricos (2021 → 2026) con inferencia determinista a coste cero.",
        en: "Counteracting lowball dealer trade-in estimates and mitigating temporal drift (2021 → 2026) while keeping inference 100% local, deterministic, and zero-cost."
      },
      solution: {
        es: "Fases 1 y 2 completadas: API FastAPI inicial, servicio oficial de distintivo ambiental DGT y pipeline LightGBM entrenado con antigüedad relativa (car_age), ajuste empírico particular/profesional (0.9124) y actualización de mercado (×1.10).",
        en: "Phases 1 & 2 completed: FastAPI foundation, official Spanish DGT emissions label service, and LightGBM pipeline trained with relative car_age, empirical P2P/dealer ratio (0.9124), and market adjustment (×1.10)."
      },
      highlightsList: {
        es: [
          "Evaluado sobre holdout intacto de 9.585 vehículos: R² 0.9352, MAE 1.811,45 € y MedAE 1.028,16 €.",
          "Soporte de dataset real de Kaggle o generador sintético calibrado de 20.000 vehículos.",
          "Próximas fases: explicabilidad TreeSHAP, curva de depreciación a 3 años, frontend y Docker."
        ],
        en: [
          "Evaluated on a 9,585-vehicle holdout set: R² 0.9352, MAE €1,811.45, and MedAE €1,028.16.",
          "Supports real Spanish Kaggle datasets plus a calibrated 20,000-car synthetic fallback generator.",
          "Upcoming roadmap: TreeSHAP explainability, 3-year depreciation curve, frontend UI, and Docker."
        ]
      }
    },
    {
      id: "better-73-9",
      title: "Better than 73-9",
      subtitle: {
        es: "Juego Web de Draft Histórico NBA con ML y Montecarlo",
        en: "Historical NBA Draft Web Game with ML & Monte Carlo"
      },
      summary: {
        es: "Juego web donde drafteas un quinteto titular histórico NBA por franquicia y década (1980–hoy) para superar el récord 73-9 de los Warriors, con modelos de estilo/encaje ML, simulación Montecarlo y crónicas en prensa retro.",
        en: "Web game where you draft an all-time NBA starting five by franchise and decade (1980–present) to beat the 73-9 Warriors record, powered by ML style/fit models, Monte Carlo simulation, and retro newspaper recaps."
      },
      repoName: "Better-73-9",
      repoUrl: "https://github.com/Rub3ns1to/Better-73-9",
      demoUrl: "",
      status: "wip",
      statusLabel: {
        es: "En desarrollo · Fase 0",
        en: "In development · Phase 0"
      },
      categories: ["ml", "ai", "fullstack"],
      metrics: [
        { es: "Draft NBA 1980–hoy", en: "NBA Draft 1980–present" },
        { es: "5.000 sims Montecarlo", en: "5,000 Monte Carlo sims" },
        { es: "GMM + Gradient Boosting", en: "GMM + Gradient Boosting" },
        { es: "Crónica retro + OpenRouter", en: "Retro Press + OpenRouter" }
      ],
      stack: [
        "Python",
        "FastAPI",
        "scikit-learn",
        "GaussianMixture",
        "Gradient Boosting",
        "HTML / CSS / JS",
        "OpenRouter",
        "Docker",
        "pytest"
      ],
      challenge: {
        es: "Diseñar un reto táctico de baloncesto sin comodines de re-giro que combine datos históricos reales por etapa en cada franquicia con predicción de química de equipo y narrativa generativa.",
        en: "Building a no-reroll tactical NBA draft challenge that combines franchise-and-decade historical stats with ML team-fit prediction and generative sports journalism."
      },
      solution: {
        es: "Ruleta de 2 fases (franquicia × década) para armar un quinteto titular sin banquillo, modelos GaussianMixture + Gradient Boosting entrenados sobre rotaciones reales (explicaciones por ablación), 5.000 simulaciones de temporada + 10.000 de Finales y crónicas en The Courtside Chronicle con OpenRouter y fallback local.",
        en: "Two-stage roulette (franchise × decade) to draft a 5-starter lineup, GaussianMixture + Gradient Boosting models trained on real team rotations with ablation explanations, 5,000 regular-season + 10,000 Finals Monte Carlo sims, and The Courtside Chronicle recaps via OpenRouter or local fallback templates."
      },
      highlightsList: {
        es: [
          "Estado actual: Fase 0 completada (esqueleto FastAPI, landing bilingüe ES/EN, tests y Docker) y pipeline de datos/ML en marcha.",
          "Unidad drafteable jugador × franquicia × década desde 1979-80 sin promediar etapas de otros equipos.",
          "Modo Pesadilla desbloqueable contra los Warriors 2016-17 y descarga de portada retro en PNG."
        ],
        en: [
          "Current stage: Phase 0 completed (FastAPI skeleton, ES/EN landing, pytest, Docker) with data/ML pipeline in progress.",
          "Draftable unit by player × franchise × decade since 1979-80 using real team-era averages.",
          "Unlockable Nightmare Mode vs. the 2016-17 Warriors and downloadable retro newspaper PNG."
        ]
      }
    }
  ],

  experience: [
    {
      id: "itic360",
      company: "ITIC360",
      role: {
        es: "Desarrollador de software",
        en: "Software Developer"
      },
      period: {
        es: "Septiembre 2025 – Diciembre 2025",
        en: "September 2025 – December 2025"
      },
      tech: true,
      badge: {
        es: "Experiencia Tecnológica",
        en: "Tech Experience"
      },
      description: {
        es: "Despliegue y mantenimiento de soluciones ERP Odoo en entornos empresariales, personalización de módulos a medida y administración directa de bases de datos relacionales.",
        en: "Deployment and maintenance of Odoo ERP solutions, custom module development, and hands-on relational database administration."
      },
      bullets: {
        es: [
          "Despliegue, configuración y mantenimiento evolutivo de instancias Odoo.",
          "Personalización de módulos y flujos internos adaptados a negocio.",
          "Administración, consultas y soporte sobre bases de datos PostgreSQL."
        ],
        en: [
          "Deployment, configuration, and ongoing maintenance of Odoo instances.",
          "Custom module development and workflow adaptations to business rules.",
          "PostgreSQL database administration, querying, and operational support."
        ]
      },
      tags: ["Odoo", "Python", "PostgreSQL", "SQL", "Sistemas"]
    },
    {
      id: "mirasoto",
      company: "MIRASOTO",
      role: {
        es: "Repartidor y reponedor",
        en: "Delivery & Stock Associate"
      },
      period: {
        es: "Junio 2026 – Septiembre 2026",
        en: "June 2026 – September 2026"
      },
      tech: false,
      description: {
        es: "Gestión logística diaria, organización de rutas de entrega y reposición de stock con enfoque en puntualidad y autonomía operativa.",
        en: "Daily logistics execution, delivery route organization, and stock replenishment with strong reliability and autonomy."
      },
      tags: ["Logística", "Autonomía", "Organización"]
    },
    {
      id: "megino",
      company: "MEGINO",
      role: {
        es: "Expendedor",
        en: "Service Station Attendant"
      },
      period: {
        es: "Diciembre 2025 – Abril 2026",
        en: "December 2025 – April 2026"
      },
      tech: false,
      description: {
        es: "Atención directa al cliente, gestión de operaciones en punto de venta y coordinación de turnos con foco en resolución ágil.",
        en: "Frontline customer service, point-of-sale operations, and shift coordination with agile problem-solving."
      },
      tags: ["Atención al cliente", "Operativa", "Trabajo en equipo"]
    },
    {
      id: "repsol",
      company: "REPSOL",
      role: {
        es: "Expendedor",
        en: "Service Station Attendant"
      },
      period: {
        es: "Diciembre 2022 – Septiembre 2023",
        en: "December 2022 – September 2023"
      },
      tech: false,
      description: {
        es: "Encargado de atender a clientes, comprobar pedidos de mercancía y organizar existencias garantizando el orden y la calidad del servicio.",
        en: "Handled customer assistance, incoming order verification, and inventory organization ensuring reliable daily service."
      },
      tags: ["Control de pedidos", "Inventario", "Orientación al cliente"]
    }
  ],

  education: [
    {
      id: "master-ia",
      period: { es: "2026 – Actualidad", en: "2026 – Present" },
      current: true,
      title: {
        es: "Máster de FP en Inteligencia Artificial y Big Data",
        en: "Vocational Master's in Artificial Intelligence & Big Data"
      },
      institution: {
        es: "Cámara de Comercio de Madrid",
        en: "Madrid Chamber of Commerce"
      },
      focus: {
        es: "Machine Learning, modelos generativos (LLMs, RAG, agentes), análisis de datos y arquitecturas Big Data.",
        en: "Machine Learning, generative AI (LLMs, RAG, agents), data analytics, and Big Data architectures."
      }
    },
    {
      id: "asir",
      period: { es: "2023 – 2025", en: "2023 – 2025" },
      current: false,
      title: {
        es: "CFGS Administración de Sistemas Informáticos en Red (ASIR)",
        en: "Higher Technician in Network Computer Systems Administration (ASIR)"
      },
      institution: {
        es: "IES Villablanca · Madrid",
        en: "IES Villablanca · Madrid"
      },
      focus: {
        es: "Base técnica en sistemas Linux/Windows, bases de datos SQL/NoSQL, redes TCP/IP y servicios en red.",
        en: "Technical foundation in Linux/Windows systems, SQL/NoSQL databases, TCP/IP networking, and network services."
      }
    }
  ],

  skills: [
    {
      id: "ai-dev",
      icon: "sparkles",
      title: { es: "Programación, IA & Machine Learning", en: "Programming, AI & Machine Learning" },
      subtitle: { es: "ML tabular, LLMs y desarrollo backend", en: "Tabular ML, LLMs & Backend Dev" },
      items: ["Python", "FastAPI", "XGBoost", "LightGBM", "scikit-learn", "NumPy", "LLMs / Function Calling", "RAG & MCP", "Odoo", "HTML / CSS / JS / PHP"]
    },
    {
      id: "databases",
      icon: "database",
      title: { es: "Bases de Datos & Big Data", en: "Databases & Big Data" },
      subtitle: { es: "Relacionales, NoSQL y vectoriales", en: "Relational, NoSQL & Vector Stores" },
      items: ["PostgreSQL", "MySQL", "MariaDB", "SQL", "SQLite (WAL)", "MongoDB", "Qdrant", "JSON & ETL"]
    },
    {
      id: "systems-cloud",
      icon: "server",
      title: { es: "Sistemas, Cloud & Observabilidad", en: "Systems, Cloud & Observability" },
      subtitle: { es: "Contenedores, despliegue y monitorización", en: "Containers, Deployment & Monitoring" },
      items: ["Linux Server", "Windows Server", "Docker & Compose", "Nginx", "Virtualización", "Prometheus & Grafana", "Langfuse", "GitHub Actions"]
    },
    {
      id: "networks",
      icon: "network",
      title: { es: "Redes e Infraestructura", en: "Networking & Infrastructure" },
      subtitle: { es: "Conectividad, seguridad y directorios", en: "Connectivity, Security & Directories" },
      items: ["TCP/IP", "VLANs", "DNS", "DHCP", "SSH", "Reverse Proxy", "Gestión de usuarios", "Directorios"]
    }
  ],

  ui: {
    es: {
      pageTitle: "Rubén García Núñez · Portfolio — IA, Big Data & Sistemas",
      skipLink: "Saltar al contenido principal",
      navProjects: "Proyectos",
      navAbout: "Sobre mí",
      navSkills: "Habilidades",
      navBackground: "Trayectoria",
      navContact: "Contacto",
      ctaProjects: "Ver proyectos",
      ctaContact: "Contactar",
      ctaGithub: "GitHub",
      ctaDownloadCv: "Descargar CV",
      themeToLight: "Cambiar a modo claro",
      themeToDark: "Cambiar a modo oscuro",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      aboutEyebrow: "Sobre mí",
      aboutTitle: "Inteligencia Artificial y datos llevados a la práctica",
      projectsEyebrow: "Portfolio técnico",
      projectsTitle: "Proyectos destacados",
      projectsLead: "Proyectos en evolución (desde betas funcionales hasta prototipos en desarrollo) que combinan Machine Learning, LLMs, bases de datos y despliegue contenerizado.",
      filterAll: "Todos",
      filterAi: "IA & GenAI",
      filterMl: "Machine Learning",
      filterSystems: "Sistemas & Full-Stack",
      btnDetails: "Ver detalles",
      btnCode: "Código en GitHub",
      btnDemo: "Demo en vivo",
      autoProjectSubtitle: "Repositorio público en GitHub",
      autoProjectStatus: "Público en GitHub",
      autoProjectChallenge: "Descripción del proyecto",
      autoProjectSolution: "Sincronización automática",
      autoProjectSolutionBody: "Este proyecto aparece automáticamente al estar publicado en GitHub para mantener el portfolio siempre al día.",
      autoProjectLanguage: "Lenguaje principal",
      autoProjectUpdated: "Actualizado",
      autoProjectStars: "Estrellas",
      emptyProjects: "No hay proyectos públicos en esta categoría todavía.",
      extraReposTitle: "Más repositorios en GitHub",
      extraReposSubtitle: "Sincronizados automáticamente desde github.com/Rub3ns1to",
      bgEyebrow: "Trayectoria",
      bgTitle: "Experiencia y formación",
      bgLead: "Resumen breve de mi experiencia práctica y formación en IA, Big Data y sistemas.",
      bgExpHeading: "Experiencia",
      bgOtherExpLabel: "Experiencia previa complementaria",
      bgEduHeading: "Formación",
      expFilterAll: "Todas",
      expFilterTech: "Solo Tech",
      languagesTitle: "Idiomas",
      skillsEyebrow: "Stack técnico",
      skillsTitle: "Habilidades y herramientas",
      skillsLead: "Herramientas que utilizo en mis proyectos de IA, Big Data y desarrollo backend, apoyadas en mi base de sistemas (ASIR).",
      contactEyebrow: "Contacto",
      contactTitle: "¿Hablamos sobre un proyecto o incorporación?",
      contactLead: "Estoy abierto a prácticas, posiciones junior en IA / Datos / Big Data y colaboraciones técnicas en Madrid o en remoto.",
      contactEmailLabel: "Correo electrónico",
      contactCopyEmail: "Copiar email",
      contactSendEmail: "Enviar correo",
      contactGithubLabel: "Perfil de GitHub",
      contactGithubSub: "Código fuente, pipelines y documentación",
      contactLocationLabel: "Ubicación",
      contactLocationSub: "Disponible en Madrid e híbrido / remoto",
      contactLinkedinLabel: "LinkedIn",
      contactLinkedinSub: "Trayectoria y red profesional",
      modalChallenge: "Reto técnico",
      modalSolution: "Arquitectura y solución",
      modalHighlights: "Puntos clave",
      modalStack: "Tecnologías",
      modalClose: "Cerrar ventana",
      toastEmailCopied: "Email copiado al portapapeles",
      footerNote: "Diseñado para GitHub Pages · HTML, CSS y JavaScript sin dependencias",
      backToTop: "Volver arriba"
    },
    en: {
      pageTitle: "Rubén García Núñez · Portfolio — AI, Big Data & Systems",
      skipLink: "Skip to main content",
      navProjects: "Projects",
      navAbout: "About",
      navSkills: "Skills",
      navBackground: "Background",
      navContact: "Contact",
      ctaProjects: "View projects",
      ctaContact: "Get in touch",
      ctaGithub: "GitHub",
      ctaDownloadCv: "Download CV",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      aboutEyebrow: "About me",
      aboutTitle: "Turning Artificial Intelligence and data into working projects",
      projectsEyebrow: "Technical portfolio",
      projectsTitle: "Featured projects",
      projectsLead: "Evolving projects (from working betas to prototypes in development) combining Machine Learning, LLMs, databases, and containerized deployment.",
      filterAll: "All",
      filterAi: "AI & GenAI",
      filterMl: "Machine Learning",
      filterSystems: "Systems & Full-Stack",
      btnDetails: "View details",
      btnCode: "GitHub Repo",
      btnDemo: "Live Demo",
      autoProjectSubtitle: "Public GitHub repository",
      autoProjectStatus: "Public on GitHub",
      autoProjectChallenge: "Project overview",
      autoProjectSolution: "Automatic sync",
      autoProjectSolutionBody: "This project is synced directly from public GitHub repositories so the portfolio stays up to date automatically.",
      autoProjectLanguage: "Primary language",
      autoProjectUpdated: "Updated",
      autoProjectStars: "Stars",
      emptyProjects: "No public projects match this filter yet.",
      extraReposTitle: "More repositories on GitHub",
      extraReposSubtitle: "Automatically synced from github.com/Rub3ns1to",
      bgEyebrow: "Background",
      bgTitle: "Experience & education",
      bgLead: "A concise overview of my hands-on experience and education in AI, Big Data, and systems.",
      bgExpHeading: "Experience",
      bgOtherExpLabel: "Additional work experience",
      bgEduHeading: "Education",
      expFilterAll: "All roles",
      expFilterTech: "Tech only",
      languagesTitle: "Languages",
      skillsEyebrow: "Technical stack",
      skillsTitle: "Skills & tooling",
      skillsLead: "Tools I use across my AI, Big Data, and backend projects, supported by my Systems Administration (ASIR) background.",
      contactEyebrow: "Contact",
      contactTitle: "Interested in collaborating or hiring?",
      contactLead: "Open to internships, junior roles in AI / Data / Big Data, and technical collaborations in Madrid or remote.",
      contactEmailLabel: "Email address",
      contactCopyEmail: "Copy email",
      contactSendEmail: "Send email",
      contactGithubLabel: "GitHub profile",
      contactGithubSub: "Source code, ML pipelines, and documentation",
      contactLocationLabel: "Location",
      contactLocationSub: "Based in Madrid · Hybrid or remote",
      contactLinkedinLabel: "LinkedIn",
      contactLinkedinSub: "Career profile & network",
      modalChallenge: "Technical challenge",
      modalSolution: "Architecture & solution",
      modalHighlights: "Key highlights",
      modalStack: "Tech stack",
      modalClose: "Close modal",
      toastEmailCopied: "Email copied to clipboard",
      footerNote: "Built for GitHub Pages · Zero-dependency HTML, CSS & JavaScript",
      backToTop: "Back to top"
    }
  }
};
