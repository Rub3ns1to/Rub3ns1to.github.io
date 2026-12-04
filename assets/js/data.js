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
    cvPdfPath: "",
    availability: {
      es: "Disponible para proyectos y oportunidades en Datos, IA & Sistemas",
      en: "Open to Data, AI & Systems engineering opportunities"
    },
    role: {
      es: "Técnico de Bases de Datos y Sistemas · Estudiante de IA y Big Data",
      en: "Database & Systems Technician · AI & Big Data Student"
    },
    tagline: {
      es: "Combino administración de sistemas (ASIR) y gestión de bases de datos con Inteligencia Artificial aplicada, Machine Learning y arquitecturas listas para producción.",
      en: "Combining Systems Administration (ASIR) and database engineering with applied Artificial Intelligence, Machine Learning, and production-ready architectures."
    },
    about: {
      es: [
        "Persona curiosa, proactiva y resolutiva, con facilidad para adaptarme y trabajar en equipo. Me apasiona la gestión de bases de datos y el diseño de sistemas fiables que conectan la infraestructura con el análisis inteligente de datos.",
        "Tras completar el CFGS en Administración de Sistemas Informáticos en Red (ASIR) y trabajar desplegando soluciones Odoo y administrando bases de datos en ITIC360, actualmente curso el Máster de FP en Inteligencia Artificial y Big Data en la Cámara de Comercio de Madrid."
      ],
      en: [
        "Curious, proactive, and solution-oriented technologist with strong adaptability and teamwork skills. I am passionate about database management and designing reliable systems that bridge infrastructure with intelligent data workflows.",
        "After completing my Higher Technician degree in Network Computer Systems Administration (ASIR) and working on Odoo deployments and database administration at ITIC360, I am currently pursuing a Master's specialization in Artificial Intelligence & Big Data at the Madrid Chamber of Commerce."
      ]
    },
    highlights: [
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
        id: "ai",
        icon: "sparkles",
        title: { es: "IA Aplicada & Machine Learning", en: "Applied AI & Machine Learning" },
        desc: {
          es: "Modelos tabulares (XGBoost, LightGBM), simulaciones Montecarlo, pipelines RAG, servidores MCP y orquestación segura de LLMs.",
          en: "Tabular ML (XGBoost, LightGBM), Monte Carlo simulations, RAG pipelines, MCP servers, and guardrail-protected LLM orchestration."
        }
      },
      {
        id: "systems",
        icon: "server",
        title: { es: "Sistemas & Despliegue", en: "Systems & Production" },
        desc: {
          es: "Linux, Windows Server, redes TCP/IP, Docker Compose, Nginx, observabilidad con Prometheus/Grafana y CI/CD con GitHub Actions.",
          en: "Linux, Windows Server, TCP/IP networking, Docker Compose, Nginx, Prometheus/Grafana observability, and GitHub Actions CI/CD."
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
    extras: [
      { es: "Carnet de conducir B", en: "Driving license B" },
      { es: "Vehículo propio", en: "Own vehicle" }
    ],
    terminalStats: [
      { key: "focus", value: { es: "IA + Big Data + ASIR", en: "AI + Big Data + ASIR" } },
      { key: "location", value: { es: "Madrid, ES", en: "Madrid, ES" } },
      { key: "stack", value: { es: "Python · SQL · FastAPI · Docker", en: "Python · SQL · FastAPI · Docker" } },
      { key: "projects", value: { es: "4 proyectos end-to-end", en: "4 end-to-end projects" } }
    ]
  },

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
      id: "technova",
      title: "TechNova Enterprise GenAI Hub",
      subtitle: {
        es: "Plataforma Corporativa de IA Generativa, RAG, MCP y Observabilidad",
        en: "Enterprise GenAI Platform with RAG, MCP & Full Observability"
      },
      summary: {
        es: "Plataforma corporativa que centraliza agentes de RRHH (RAG en Qdrant) y Help-Desk (servidor MCP con SQLite y RBAC) detrás de un Gateway FastAPI con Guardrail PII y trazas end-to-end.",
        en: "Corporate GenAI platform centralizing HR (Qdrant RAG) and IT Help-Desk (FastMCP + SQLite + RBAC) agents behind a FastAPI Gateway with deterministic PII guardrails and full observability."
      },
      repoName: "technova-genai-hub",
      repoUrl: "https://github.com/Rub3ns1to/technova-genai-hub",
      demoUrl: "",
      status: "wip",
      statusLabel: {
        es: "En desarrollo · Prototipo",
        en: "In development · Prototype"
      },
      categories: ["ai", "systems"],
      metrics: [
        { es: "RAG Qdrant + FastEmbed", en: "Qdrant + FastEmbed RAG" },
        { es: "Servidor MCP + RBAC", en: "MCP Server + RBAC" },
        { es: "Guardrail PII Regex", en: "Regex PII Guardrail" },
        { es: "Langfuse + Grafana", en: "Langfuse + Grafana" }
      ],
      stack: [
        "FastAPI",
        "Qdrant",
        "FastMCP",
        "SQLite",
        "PostgreSQL 16",
        "Langfuse",
        "Prometheus",
        "Grafana",
        "Nginx",
        "Docker Compose"
      ],
      challenge: {
        es: "Unificar en un entorno reproducible el perfil de Sistemas (ASIR) y el de IA Generativa resolviendo problemas reales de empresa: fuga de datos personales, control de permisos y auditoría de costes y latencias.",
        en: "Bridging Systems Administration (ASIR) and Generative AI in one reproducible stack while addressing real enterprise concerns: PII leakage, role-based access control, and latency/cost auditing."
      },
      solution: {
        es: "Reverse proxy Nginx hacia un Gateway FastAPI que aplica control RBAC simulado (Empleado / Admin ASIR), anonimiza DNI, NIE, emails y teléfonos antes de llamar a OpenRouter, consulta Qdrant para citas obligatorias de normativa interna y ejecuta herramientas IT vía FastMCP.",
        en: "Nginx reverse proxy feeding a FastAPI Gateway with simulated RBAC (Employee / ASIR Admin), deterministic masking of IDs, emails, and phones prior to OpenRouter calls, Qdrant retrieval with mandatory policy citations, and IT ticket tooling over Streamable HTTP MCP."
      },
      highlightsList: {
        es: [
          "Estado actual: prototipo en desarrollo con la arquitectura base operativa y pendiente de futuras iteraciones.",
          "Model Adapter desacoplado para alternar modelos LLM en caliente desde la UI (rol Admin ASIR).",
          "Trazas y spans detallados en Langfuse v2 respaldado por PostgreSQL 16.",
          "Métricas /metrics raspadas por Prometheus y dashboard auto-aprovisionado en Grafana 11."
        ],
        en: [
          "Current stage: prototype in development with core architecture operational and pending future iterations.",
          "Decoupled Model Adapter allowing admins to switch LLM models dynamically from the UI.",
          "Detailed request traces and spans in Langfuse v2 backed by PostgreSQL 16.",
          "Prometheus scraping on /metrics with auto-provisioned Grafana 11 observability dashboards."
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
        es: "Administración de sistemas Linux/Windows, bases de datos SQL/NoSQL, redes TCP/IP, virtualización y servicios en red.",
        en: "Linux/Windows systems administration, SQL/NoSQL databases, TCP/IP networking, virtualization, and network services."
      }
    },
    {
      id: "bachillerato",
      period: { es: "2019 – 2022", en: "2019 – 2022" },
      current: false,
      title: {
        es: "Bachillerato",
        en: "High School Diploma (Bachillerato)"
      },
      institution: {
        es: "Educación Secundaria Postobligatoria",
        en: "Upper Secondary Education"
      },
      focus: {
        es: "Base científico-tecnológica previa a la especialización en sistemas e IA.",
        en: "Science and technology foundation prior to systems and AI specialization."
      }
    }
  ],

  skills: [
    {
      id: "databases",
      icon: "database",
      title: { es: "Bases de Datos & Big Data", en: "Databases & Big Data" },
      subtitle: { es: "Relacionales, NoSQL y vectoriales", en: "Relational, NoSQL & Vector Stores" },
      items: ["PostgreSQL", "MySQL", "MariaDB", "SQL", "SQLite (WAL)", "MongoDB", "Qdrant", "JSON & ETL"]
    },
    {
      id: "ai-dev",
      icon: "code",
      title: { es: "Programación, IA & ERP", en: "Programming, AI & ERP" },
      subtitle: { es: "ML tabular, LLMs y desarrollo backend", en: "Tabular ML, LLMs & Backend Dev" },
      items: ["Python", "FastAPI", "XGBoost", "LightGBM", "scikit-learn", "NumPy", "LLMs / Function Calling", "RAG & MCP", "Odoo", "HTML / CSS / JS / PHP"]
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
      navAbout: "Sobre mí",
      navProjects: "Proyectos",
      navExperience: "Experiencia",
      navEducation: "Formación",
      navSkills: "Habilidades",
      navContact: "Contacto",
      ctaProjects: "Ver proyectos",
      ctaContact: "Contactar",
      ctaGithub: "GitHub",
      ctaDownloadCv: "Descargar CV",
      themeToLight: "Cambiar a modo claro",
      themeToDark: "Cambiar a modo oscuro",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      aboutEyebrow: "Perfil profesional",
      aboutTitle: "Infraestructura sólida al servicio de los datos y la IA",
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
      extraReposTitle: "Más repositorios en GitHub",
      extraReposSubtitle: "Sincronizados automáticamente desde github.com/Rub3ns1to",
      expEyebrow: "Trayectoria",
      expTitle: "Experiencia laboral",
      expLead: "Mi base técnica en desarrollo y bases de datos junto a la experiencia previa que refuerza mi trato al cliente, responsabilidad y ritmo de trabajo.",
      expFilterAll: "Todas",
      expFilterTech: "Solo Tech",
      eduEyebrow: "Formación académica",
      eduTitle: "Educación, idiomas y extras",
      languagesTitle: "Idiomas",
      extrasTitle: "Datos adicionales",
      skillsEyebrow: "Stack técnico",
      skillsTitle: "Habilidades y herramientas",
      skillsLead: "Competencias construidas entre la administración de sistemas (ASIR), el entorno ERP y la especialización en IA y Big Data.",
      contactEyebrow: "Contacto",
      contactTitle: "¿Hablamos sobre un proyecto o incorporación?",
      contactLead: "Estoy abierto a prácticas, posiciones junior en Datos / IA / Sistemas y colaboraciones técnicas en Madrid o en remoto.",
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
      navAbout: "About",
      navProjects: "Projects",
      navExperience: "Experience",
      navEducation: "Education",
      navSkills: "Skills",
      navContact: "Contact",
      ctaProjects: "View projects",
      ctaContact: "Get in touch",
      ctaGithub: "GitHub",
      ctaDownloadCv: "Download CV",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      aboutEyebrow: "Professional profile",
      aboutTitle: "Reliable infrastructure powering data and AI systems",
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
      extraReposTitle: "More repositories on GitHub",
      extraReposSubtitle: "Automatically synced from github.com/Rub3ns1to",
      expEyebrow: "Career path",
      expTitle: "Work experience",
      expLead: "My technical foundation in software development and databases alongside earlier roles that strengthened client focus, accountability, and operational pace.",
      expFilterAll: "All roles",
      expFilterTech: "Tech only",
      eduEyebrow: "Education",
      eduTitle: "Academic background, languages & extras",
      languagesTitle: "Languages",
      extrasTitle: "Additional info",
      skillsEyebrow: "Technical stack",
      skillsTitle: "Skills & tooling",
      skillsLead: "Capabilities built across Systems Administration (ASIR), ERP engineering, and applied AI & Big Data.",
      contactEyebrow: "Contact",
      contactTitle: "Interested in collaborating or hiring?",
      contactLead: "Open to internships, junior roles in Data / AI / Systems, and technical collaborations in Madrid or remote.",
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
