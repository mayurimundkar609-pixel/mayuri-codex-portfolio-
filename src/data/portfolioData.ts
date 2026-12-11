export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  category: string;
  status: string;
  demoUrl?: string;
  image: string;
  imageAlt: string;
  overview: string;
  problem: string;
  objectives: string[];
  approach: string;
  architectureSummary: string;
  confirmedImplementation: string;
  contribution: string;
  technologies: string[];
  challenges: string[];
  learning: string;
  futureScope: string[];
  diagram: {
    legend: { label: string; kind: "implemented" | "proposed" }[];
    nodes: {
      id: string;
      label: string;
      layer: "input" | "process" | "output";
      kind: "implemented" | "proposed";
      detail: string;
    }[];
    edges: { from: string; to: string; label: string; kind: "implemented" | "proposed" }[];
  };
}

export interface CertificateRecord {
  id: string;
  issuer: string;
  title: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
  isPlaceholder: boolean;
}

export interface AchievementRecord {
  id: string;
  title: string;
  context: string;
  date: string;
  details: string;
  isPlaceholder: boolean;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  handle: string;
  url: string;
  summary: string;
  isVerified: boolean;
}

export interface EditorialNote {
  id: string;
  title: string;
  category: "Build Log" | "Learning Note";
  date: string;
  readingTime: string;
  intro: string;
  body: string[];
}

export const VERIFIED_PROFILE = {
  name: "Mayuri Mundkar",
  headline: "Aspiring AI Software Engineer",
  education: "Second-Year B.Tech Computer Engineering",
  college: "Dr. D. Y. Patil College of Engineering and Innovation, Varale Campus, Talegaon Dabhade",
  cgpa: "8.16",
  location: "Maharashtra, India",
  email: "mayurimundkar609@gmail.com",
  github: "https://github.com/mayurimundkar609-pixel",
  linkedin: "https://www.linkedin.com/in/mayuri-mundkar-119822396/",
  portfolio: "https://mayurimundkar609-pixel.github.io/mayuri-mundkar-portfolio/",
  portraitImage: "/src/assets/images/mayuri_editorial_portrait_1797005851030.jpg",
  workspaceImage: "/src/assets/images/codex_workspace_detail_1797005851885.jpg",
  interests: [
    "Artificial Intelligence",
    "Programming",
    "Software Development",
    "Internet of Things (IoT)",
    "Emerging Technologies",
    "Japanese Learning",
  ],
};

export const SKILL_CATEGORIES = [
  {
    category: "Programming",
    items: [
      { name: "C", level: "Core Foundation" },
      { name: "C++", level: "Core Foundation" },
      { name: "Python", level: "Beginner" },
    ],
  },
  {
    category: "Computer Science",
    items: [{ name: "Data Structures & Algorithms (DSA)", level: "Active Practice" }],
  },
  {
    category: "AI",
    items: [{ name: "AI / ML Fundamentals", level: "Foundational Study" }],
  },
  {
    category: "Development",
    items: [
      { name: "Software Development Fundamentals", level: "Foundational Study" },
      { name: "Web Development Fundamentals", level: "Applied Projects" },
    ],
  },
  {
    category: "Emerging Technology",
    items: [{ name: "IoT Fundamentals", level: "System Concepts" }],
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: "btech",
    period: "Current (Second Year)",
    degree: "B.Tech in Computer Engineering",
    institution: "Dr. D. Y. Patil College of Engineering and Innovation, Varale Campus, Talegaon Dabhade",
    metric: "CGPA 8.16",
    notes: "Focusing on programming foundations (C, C++, Python), Data Structures & Algorithms, and introductory AI/IoT systems.",
    editable: true,
  },
  {
    id: "prior-academic",
    period: "Editable Academic Milestone",
    degree: "Higher Secondary / Pre-Engineering Record",
    institution: "Add institution name and year when ready",
    metric: "Editable Record",
    notes: "Placeholder row preserved for verified prior academic details without invented dates or percentages.",
    editable: true,
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "iot-plastic-waste",
    number: "01",
    title: "IoT Based Plastic Waste Management System for Smart City Application",
    shortDescription:
      "Smart city waste monitoring application pairing web-based tracking with proposed IoT bin sensor telemetry.",
    category: "Smart City & IoT",
    status: "Live Web Demo · Hardware Proposed",
    demoUrl: "https://io-t-l8e9.vercel.app/",
    image: "/src/assets/images/project_plastic_waste_1797005849343.jpg",
    imageAlt: "Minimalist smart city IoT waste sorting station with brushed aluminum housing",
    overview:
      "An engineering project designed to explore how connected waste monitoring interfaces can assist municipal plastic waste collection in smart city environments.",
    problem:
      "Urban plastic waste containers often overflow before scheduled collection routes arrive, leading to inefficient municipal dispatch and unsegregated plastic accumulation.",
    objectives: [
      "Model clear fill-level visibility across municipal waste collection points.",
      "Provide an accessible web interface for inspecting waste status and collection alerts.",
      "Establish a modular architectural bridge between field sensors and web dashboards.",
    ],
    approach:
      "Separates the web visualization layer (implemented and deployed online) from the proposed field-level hardware sensing layer so system workflows can be evaluated cleanly.",
    architectureSummary:
      "Proposed ultrasonic/fill sensing nodes transmit threshold states to a gateway layer, feeding the deployed web interface for operator monitoring.",
    confirmedImplementation:
      "The web application interface is deployed and accessible at io-t-l8e9.vercel.app. Physical IoT sensor enclosures and municipal field deployments remain proposed hardware architecture rather than deployed physical units.",
    contribution:
      "Designed the system concept, structured the smart-city workflow logic, and built/deployed the web interface demonstrating the monitoring experience.",
    technologies: ["Web Development Fundamentals", "IoT Fundamentals", "Software Design"],
    challenges: [
      "Designing a clean monitoring layout that communicates threshold alerts without visual clutter.",
      "Documenting realistic boundaries between software simulation and physical sensor calibration.",
    ],
    learning:
      "Gained foundational clarity on separating edge sensing responsibilities from centralized web monitoring interfaces.",
    futureScope: [
      "Integrate physical ultrasonic and weight sensors on microcontroller prototypes.",
      "Add route optimization logic for municipal collection scheduling.",
      "Evaluate AI-assisted plastic polymer sorting concepts.",
    ],
    diagram: {
      legend: [
        { label: "Confirmed Web Implementation", kind: "implemented" },
        { label: "Proposed Future Hardware / Cloud Layer", kind: "proposed" },
      ],
      nodes: [
        {
          id: "bin-sensor",
          label: "Smart Bin Fill Sensor",
          layer: "input",
          kind: "proposed",
          detail: "Proposed ultrasonic / weight sensing module inside urban plastic collection units to measure capacity.",
        },
        {
          id: "mcu-gateway",
          label: "Microcontroller & Telemetry Node",
          layer: "process",
          kind: "proposed",
          detail: "Proposed wireless microcontroller unit formatting periodic fill-level packets for gateway ingestion.",
        },
        {
          id: "web-dashboard",
          label: "Smart City Monitoring Web App",
          layer: "output",
          kind: "implemented",
          detail: "Confirmed live web application hosted on Vercel presenting waste status and smart city monitoring views.",
        },
      ],
      edges: [
        { from: "bin-sensor", to: "mcu-gateway", label: "Analog / Digital Signal", kind: "proposed" },
        { from: "mcu-gateway", to: "web-dashboard", label: "JSON Status Feed", kind: "implemented" },
      ],
    },
  },
  {
    id: "personal-adviser-bot",
    number: "02",
    title: "Personal Adviser Bot",
    shortDescription:
      "Interactive personal finance advisor web application offering structured guidance and accessible decision support.",
    category: "Web & Advisory Systems",
    status: "Live Web Demo",
    demoUrl: "https://personal-finance-advisor-bot-ten.vercel.app/",
    image: "/src/assets/images/project_adviser_bot_1797005848619.jpg",
    imageAlt: "Minimalist studio overhead view of laptop displaying financial ledger beside engineering notebook",
    overview:
      "A web-based conversational advisory tool built to make foundational personal finance guidance approachable through a structured prompt-and-response interface.",
    problem:
      "Students and early-career earners often lack a straightforward, distraction-free tool to organize basic budgeting questions and financial habits.",
    objectives: [
      "Deliver an intuitive conversational web interface for personal finance queries.",
      "Structure guidance clearly without overwhelming users with dense financial jargon.",
      "Deploy a fast, accessible browser experience.",
    ],
    approach:
      "Focused on clean web interaction flow, clear response formatting, and direct browser deployment for immediate usability.",
    architectureSummary:
      "Client-side web interface handling user queries, structured advisory logic, and formatted response presentation.",
    confirmedImplementation:
      "Live web application deployed at personal-finance-advisor-bot-ten.vercel.app.",
    contribution:
      "Conceptualized the advisory interaction model, crafted the web interface, and deployed the production build on Vercel.",
    technologies: ["Web Development Fundamentals", "Software Development Fundamentals", "UI Interaction Flow"],
    challenges: [
      "Keeping conversational prompts focused so responses remain clear and practical.",
      "Balancing simplicity of layout with readable advisory output.",
    ],
    learning:
      "Strengthened practical web deployment skills and user-centered conversational flow design.",
    futureScope: [
      "Introduce structured expense categorization and goal tracking.",
      "Connect persistent user preference profiles with explicit privacy controls.",
    ],
    diagram: {
      legend: [
        { label: "Confirmed Web Implementation", kind: "implemented" },
        { label: "Proposed Enhancement Layer", kind: "proposed" },
      ],
      nodes: [
        {
          id: "user-query",
          label: "User Financial Prompt",
          layer: "input",
          kind: "implemented",
          detail: "Confirmed browser input capturing budgeting, savings, or personal finance questions.",
        },
        {
          id: "advisor-engine",
          label: "Advisory Logic & Response Engine",
          layer: "process",
          kind: "implemented",
          detail: "Confirmed application logic structuring clear, actionable financial guidance in the deployed web app.",
        },
        {
          id: "persistence-layer",
          label: "User Budget History Store",
          layer: "output",
          kind: "proposed",
          detail: "Proposed future storage module for multi-session savings goals and trend summaries.",
        },
      ],
      edges: [
        { from: "user-query", to: "advisor-engine", label: "Structured Query", kind: "implemented" },
        { from: "advisor-engine", to: "persistence-layer", label: "Optional Session Archive", kind: "proposed" },
      ],
    },
  },
  {
    id: "water-pollution-alarm",
    number: "03",
    title: "Water Pollution Alarm System",
    shortDescription:
      "Embedded IoT concept evaluating water safety thresholds using TDS, turbidity sensing, and ESP32 architecture.",
    category: "IoT & Embedded Concepts",
    status: "Architecture Concept",
    image: "/src/assets/images/project_water_alarm_1797005850495.jpg",
    imageAlt: "ESP32 microcontroller wired to TDS and turbidity probes beside a glass beaker of water",
    overview:
      "An embedded systems design study examining real-time water contamination alerting through Total Dissolved Solids (TDS) and optical turbidity measurements.",
    problem:
      "Contaminated water supplies can exhibit elevated dissolved solids or particulate cloudiness long before manual laboratory testing identifies an issue.",
    objectives: [
      "Define dual-parameter monitoring combining TDS and turbidity sensor concepts.",
      "Design an ESP32-centered threshold evaluation and alarm workflow.",
      "Ensure low-complexity alert signaling for rapid local response.",
    ],
    approach:
      "Mapped sensor signal acquisition, analog-to-digital calibration concepts on ESP32, and local/remote threshold alarm triggers.",
    architectureSummary:
      "TDS and turbidity probes interface with an ESP32 controller that evaluates readings against safe water thresholds to trigger local alarms and status telemetry.",
    confirmedImplementation:
      "Defined as an engineering concept and architecture study centered on TDS, turbidity, and ESP32 principles; physical hardware assembly and field deployment are proposed rather than claimed as completed production hardware.",
    contribution:
      "Researched sensor selection, designed the ESP32 monitoring architecture, and documented threshold-based alarm logic.",
    technologies: ["IoT Fundamentals", "ESP32 Concepts", "TDS & Turbidity Sensing Concepts"],
    challenges: [
      "Accounting for sensor drift and temperature compensation in conceptual TDS calibration.",
      "Distinguishing transient particulate disturbances from sustained contamination events.",
    ],
    learning:
      "Developed practical understanding of microcontroller I/O constraints and environmental sensor signal conditioning.",
    futureScope: [
      "Assemble and calibrate physical ESP32 + TDS/turbidity test bench.",
      "Add pH sensing and automated alert logging to a web telemetry dashboard.",
    ],
    diagram: {
      legend: [
        { label: "Documented Architecture Design", kind: "implemented" },
        { label: "Proposed Physical Hardware & Alerting", kind: "proposed" },
      ],
      nodes: [
        {
          id: "tds-turbidity",
          label: "TDS & Turbidity Probes",
          layer: "input",
          kind: "proposed",
          detail: "Proposed water immersion sensors measuring dissolved solids (ppm) and suspended particulates (NTU).",
        },
        {
          id: "esp32-core",
          label: "ESP32 Processing Logic",
          layer: "process",
          kind: "implemented",
          detail: "Documented threshold comparison architecture designed around ESP32 ADC and Wi-Fi capabilities.",
        },
        {
          id: "alarm-output",
          label: "Local Buzzer & Alert Feed",
          layer: "output",
          kind: "proposed",
          detail: "Proposed immediate audio/visual alarm and remote notification when readings exceed safe limits.",
        },
      ],
      edges: [
        { from: "tds-turbidity", to: "esp32-core", label: "Analog Voltage Readings", kind: "proposed" },
        { from: "esp32-core", to: "alarm-output", label: "Threshold Trigger", kind: "proposed" },
      ],
    },
  },
  {
    id: "traffic-management-system",
    number: "04",
    title: "Traffic Management System",
    shortDescription:
      "Urban traffic analysis system modeling traffic density, congestion, average speed, signal delay, and accident-rate metrics.",
    category: "Data & Urban Systems",
    status: "Metric & System Design",
    image: "/src/assets/images/project_traffic_system_1797005850586.jpg",
    imageAlt: "Architectural aerial photograph of a modern urban four-way road intersection",
    overview:
      "A structured system study focused on quantifying urban intersection performance through five core operational traffic metrics.",
    problem:
      "Fixed-timer traffic intersections cannot adapt to shifting vehicle volume, resulting in avoidable signal delays, bottlenecks, and elevated collision risk.",
    objectives: [
      "Model core urban mobility indicators: traffic density, congestion, average speed, signal delay, and accident rate.",
      "Establish a clear analytical workflow linking road metrics to signal timing adjustments.",
      "Prepare an extensible foundation for future AI-based traffic prediction.",
    ],
    approach:
      "Decomposed intersection behavior into measurable metric streams so signal optimization and safety analysis can be reasoned about systematically.",
    architectureSummary:
      "Metric ingestion layer tracks density, speed, and delay indicators into a rule/analytics evaluator that surfaces congestion alerts and timing recommendations.",
    confirmedImplementation:
      "Structured system design and metric framework covering traffic density, congestion, average speed, signal delay, and accident-rate indicators; live municipal camera integration remains future scope.",
    contribution:
      "Defined the five-metric evaluation framework, mapped signal-delay relationships, and structured the system architecture.",
    technologies: ["Software Development Fundamentals", "DSA Logic", "AI/ML Fundamentals"],
    challenges: [
      "Balancing throughput optimization against pedestrian safety and accident-rate reduction.",
      "Normalizing disparate metrics like average speed and signal delay into actionable states.",
    ],
    learning:
      "Practiced translating real-world multi-variable urban problems into structured software metrics and algorithmic rules.",
    futureScope: [
      "Apply supervised ML models for peak-hour congestion forecasting.",
      "Simulate adaptive signal phase durations using real intersection datasets.",
    ],
    diagram: {
      legend: [
        { label: "Defined Metric Framework", kind: "implemented" },
        { label: "Proposed Predictive / Field Layer", kind: "proposed" },
      ],
      nodes: [
        {
          id: "traffic-metrics",
          label: "5-Metric Signal Model",
          layer: "input",
          kind: "implemented",
          detail: "Tracks traffic density, congestion, average speed, signal delay, and accident-rate metrics.",
        },
        {
          id: "congestion-eval",
          label: "Analytical & Rule Evaluator",
          layer: "process",
          kind: "implemented",
          detail: "Evaluates intersection load balance and identifies high-delay or elevated-risk corridors.",
        },
        {
          id: "adaptive-signal",
          label: "AI Adaptive Signal Controller",
          layer: "output",
          kind: "proposed",
          detail: "Proposed ML-assisted phase timing engine adjusting green-light cycles dynamically.",
        },
      ],
      edges: [
        { from: "traffic-metrics", to: "congestion-eval", label: "Normalized Metrics", kind: "implemented" },
        { from: "congestion-eval", to: "adaptive-signal", label: "Timing Recommendation", kind: "proposed" },
      ],
    },
  },
];

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: "cert-c-cpp",
    issuer: "C and C++",
    title: "C & C++ Programming Credential (Editable Placeholder Title)",
    date: "Date Placeholder",
    credentialId: "ID Placeholder",
    verificationUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-adobe",
    issuer: "Adobe",
    title: "Adobe Credential (Editable Placeholder Title)",
    date: "Date Placeholder",
    credentialId: "ID Placeholder",
    verificationUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-bajaj",
    issuer: "Bajaj",
    title: "Bajaj Credential (Editable Placeholder Title)",
    date: "Date Placeholder",
    credentialId: "ID Placeholder",
    verificationUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-nasscom",
    issuer: "NASSCOM",
    title: "NASSCOM Credential (Editable Placeholder Title)",
    date: "Date Placeholder",
    credentialId: "ID Placeholder",
    verificationUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-linkedin",
    issuer: "LinkedIn Learning",
    title: "LinkedIn Learning Credential (Editable Placeholder Title)",
    date: "Date Placeholder",
    credentialId: "ID Placeholder",
    verificationUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-cisco",
    issuer: "Cisco",
    title: "Cisco Credential (Editable Placeholder Title)",
    date: "Date Placeholder",
    credentialId: "ID Placeholder",
    verificationUrl: "",
    isPlaceholder: true,
  },
];

export const INITIAL_ACHIEVEMENTS: AchievementRecord[] = [
  {
    id: "ach-academic",
    title: "Second-Year B.Tech Academic Standing — CGPA 8.16",
    context: "Dr. D. Y. Patil College of Engineering and Innovation, Varale Campus",
    date: "Verified Current Record",
    details: "Consistent academic performance in Computer Engineering foundational coursework.",
    isPlaceholder: false,
  },
  {
    id: "ach-placeholder-1",
    title: "Editable Milestone Slot",
    context: "Competition / Hackathon / Academic Recognition",
    date: "Date Placeholder",
    details: "Reserved editable entry for future verified achievements without fabricated awards.",
    isPlaceholder: true,
  },
];

export const JOURNEY_MILESTONES = [
  {
    phase: "01",
    title: "Programming Foundations",
    summary:
      "Built algorithmic thinking, problem decomposition, and disciplined syntax habits from first principles.",
  },
  {
    phase: "02",
    title: "C and C++",
    summary:
      "Developed core proficiency in procedural and object-oriented programming, memory awareness, and structured problem solving.",
  },
  {
    phase: "03",
    title: "Beginner Python",
    summary:
      "Started applying Python for rapid scripting, clean logic prototyping, and future AI/ML library readiness.",
  },
  {
    phase: "04",
    title: "Data Structures & Algorithms (DSA)",
    summary:
      "Practicing arrays, linked structures, trees, searching, sorting, and complexity analysis in C++.",
  },
  {
    phase: "05",
    title: "AI / ML Fundamentals",
    summary:
      "Studying foundational machine learning concepts, model evaluation principles, and intelligent system workflows.",
  },
  {
    phase: "06",
    title: "IoT & Development Projects",
    summary:
      "Applied web development and IoT architecture concepts across Smart City Waste Management, Personal Adviser Bot, Water Pollution Alarm, and Traffic Management projects.",
  },
  {
    phase: "07",
    title: "Future AI Engineering Goals",
    summary:
      "Advancing toward production-grade AI software engineering, applied machine learning systems, and cross-cultural technical fluency alongside Japanese language study.",
  },
];

export const INITIAL_CODING_PROFILES: CodingProfileItem[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "Placeholder — Add handle",
    url: "",
    summary: "DSA practice profile (link & statistics awaiting verification)",
    isVerified: false,
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    handle: "Placeholder — Add handle",
    url: "",
    summary: "C, C++, and problem-solving tracks (awaiting verification)",
    isVerified: false,
  },
  {
    id: "kaggle",
    platform: "Kaggle",
    handle: "Placeholder — Add handle",
    url: "",
    summary: "AI/ML datasets and beginner notebooks (awaiting verification)",
    isVerified: false,
  },
  {
    id: "huggingface",
    platform: "Hugging Face",
    handle: "Placeholder — Add handle",
    url: "",
    summary: "Open-source AI exploration profile (awaiting verification)",
    isVerified: false,
  },
];

export const EDITORIAL_NOTES: EditorialNote[] = [
  {
    id: "note-iot-waste-log",
    title: "Build Log: Separating Web Telemetry from Proposed Edge Sensors in Smart Waste Systems",
    category: "Build Log",
    date: "Project Build Note",
    readingTime: "3 min read",
    intro:
      "Documenting how the IoT Based Plastic Waste Management web interface models smart city collection states cleanly before hardware deployment.",
    body: [
      "When designing early-stage smart city systems as a computer engineering student, clarity about system boundaries matters as much as the interface itself.",
      "For the IoT Based Plastic Waste Management System (io-t-l8e9.vercel.app), the live web layer focuses on clear operator visibility: presenting fill thresholds and status flows cleanly.",
      "Keeping the proposed physical sensing layer distinct from the deployed web application ensures honest engineering documentation and simplifies future ESP32 or ultrasonic integration.",
    ],
  },
  {
    id: "note-adviser-bot-log",
    title: "Build Log: Designing Calm Conversational Flows for Personal Adviser Bot",
    category: "Build Log",
    date: "Project Build Note",
    readingTime: "2 min read",
    intro:
      "Notes on structuring a distraction-free personal finance advisory web tool for everyday budgeting clarity.",
    body: [
      "Personal finance tools often intimidate first-time users with dense tables and unfamiliar terminology.",
      "While building Personal Adviser Bot (personal-finance-advisor-bot-ten.vercel.app), the primary design goal was keeping prompt interactions straightforward and readable.",
      "Deploying early on Vercel allowed iterative testing of response clarity across desktop and mobile viewports.",
    ],
  },
  {
    id: "note-esp32-water-concepts",
    title: "Learning Note: TDS, Turbidity, and Threshold Logic in ESP32 Water Monitoring",
    category: "Learning Note",
    date: "Technical Study Note",
    readingTime: "3 min read",
    intro:
      "Exploring how Total Dissolved Solids and optical turbidity complement each other in conceptual water contamination alarms.",
    body: [
      "Monitoring water quality effectively requires measuring more than a single physical property.",
      "TDS sensors estimate conductive dissolved ions, while turbidity sensors detect suspended particles that scatter light. Together, they cover distinct contamination profiles.",
      "In the Water Pollution Alarm System concept, mapping both inputs into an ESP32 threshold evaluation loop highlights the importance of calibration before any physical field deployment.",
    ],
  },
  {
    id: "note-traffic-metrics",
    title: "Learning Note: Five Core Metrics for Analytical Traffic Management",
    category: "Learning Note",
    date: "Technical Study Note",
    readingTime: "2 min read",
    intro:
      "Why evaluating traffic density, congestion, average speed, signal delay, and accident rate together avoids single-metric blind spots.",
    body: [
      "Optimizing an urban intersection solely for maximum vehicle speed can inadvertently increase conflict points and accident risk.",
      "In the Traffic Management System design, tracking five interrelated metrics—traffic density, congestion, average speed, signal delay, and accident rate—creates a balanced analytical baseline.",
      "This multi-metric structure provides a clean foundation for future AI/ML forecasting work as my Python and machine learning toolkit deepens.",
    ],
  },
];
