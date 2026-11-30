/* Every piece of content on the page lives here. Edit this file, not the layout. */

window.DATA = {
  identity: {
    name: "Jatin Choudhary",
    first: "Jatin",
    last: "Choudhary",
    role: "Software developer & UI/UX designer",
    location: "Indore & Vidisha, Madhya Pradesh, India",
    email: "choudharyjatin.3110@gmail.com",
    taglines: [
      "Software developer & UI/UX designer.",
      "Ideate. Design. Develop. Innovate.",
      "Scheduling engines, campus platforms, quiet interfaces.",
      "270+ problems solved. Still counting."
    ],
    about:
      "I'm a Computer Science undergraduate at SATI, Vidisha, and most of what I build starts as an awkward constraint. KrayaSetu bundles railway maintenance blocks so two possessions never collide on the same corridor. CORE runs a campus on role-based access instead of group chats. CodeFluent keeps 270+ solved problems from quietly evaporating. I write the backend in Python and C++, the interfaces in React, Next.js and Tailwind, and I design the thing in Figma before it exists — which is also what I did commercially for Xenon Media. I'd rather ship a quiet, correct tool than a loud demo.",
    spec: [
      { k: "Name", v: "Jatin Choudhary" },
      { k: "Institution", v: "SATI, Vidisha" },
      { k: "Program", v: "B.Tech, Computer Science & Engineering" },
      { k: "Batch", v: "2025 – 2029 · GPA 8.00" },
      { k: "Base", v: "Indore & Vidisha, MP, India" },
      { k: "Focus", v: "Algorithms, backend systems, UI/UX" },
      { k: "Status", v: "Open to internships & freelance work" }
    ],
    telemetry: [
      "22.72°N 75.86°E · Indore, IN",
      "270+ LeetCode problems",
      "GPA 8.00 / 10.00",
      "B.Tech CSE '29"
    ]
  },

  experience: [
    {
      company: "Xenon Media India",
      role: "Junior UI/UX Designer",
      start: "Oct 2025",
      end: "May 2026",
      location: "India",
      bullets: [
        "Designed website and mobile app interfaces in Figma and Elementor, building reusable layout, type and component systems that held across client projects.",
        "Ran digital content workflows end to end — editorial templates in Canva, publishing timelines and performance tracking that tightened delivery turnaround."
      ],
      tech: ["Figma", "Elementor", "Canva", "Design systems"]
    }
  ],

  education: [
    {
      institution: "SATI, Vidisha",
      degree: "B.Tech, Computer Science & Engineering",
      when: "2025 — 2029",
      gpa: "GPA 8.00 / 10.00",
      focus: ["Algorithms", "Backend systems", "UI/UX design"],
      note:
        "Coursework in data structures, operating systems and databases, with the interfaces for KrayaSetu and CORE built alongside it."
    },
    {
      institution: "Holy Family Convent School, Indore",
      degree: "Senior Secondary (Class XII) & Secondary (Class X) — PCM + Computer Science",
      when: "2014 — 2025",
      gpa: "Class XII 85% · Class X 94%",
      focus: ["CBSE", "PCM", "Computer Science"],
      note: "Central Board of Secondary Education, Indore, Madhya Pradesh."
    }
  ],

  projects: [
    {
      category: "Optimization engine",
      status: "Active build",
      title: "KrayaSetu",
      world: "krayasetu",
      glow: "#7fe6ff",
      description:
        "Railway block bundling and possession scheduling. A corridor engine that bundles compatible maintenance blocks so no two possessions collide — NetworkX for the conflict graph, Google OR-Tools for the solver, PostGIS spatial modelling behind FastAPI.",
      tech: ["React", "Next.js", "FastAPI", "PostgreSQL", "PostGIS", "OR-Tools", "NetworkX"],
      live: "",
      case: "krayasetu.html",
      source: "https://github.com/JatinChoudhary-07/KrayaSetuAI"
    },
    {
      category: "Campus platform",
      status: "Deployed",
      title: "CORE",
      world: "core",
      glow: "#ffb267",
      description:
        "Campus operations and resource engine with dedicated dashboards for students, faculty, authorities and administrators, real-time grievance tracking and authenticated access workflows.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase Auth", "Firestore", "Firebase Hosting"],
      live: "https://aegis-protocol-bd795.web.app",
      source: "https://github.com/JatinChoudhary-07/CORE---Campus-Operations-and-Resource-Engine"
    },
    {
      category: "DSA tracker",
      status: "Live",
      title: "CodeFluent",
      world: "codefluent",
      glow: "#63e6ff",
      description:
        "A browser-only tracker for organising solved problems by topic and revisiting them before they fade. No framework, no build step — pages that load before you finish clicking.",
      tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      live: "https://jatinchoudhary-07.github.io/CodeFluent",
      source: "https://github.com/JatinChoudhary-07/CodeFluent"
    },
    {
      category: "Attendance",
      status: "Live",
      title: "75Sync",
      world: "sync75",
      glow: "#b58cff",
      description:
        "Attendance tracking that knows your B.Tech timetable: Firestore sync across devices, live percentage projections, and exclusions for holidays and cancelled lectures.",
      tech: ["JavaScript", "Firebase Firestore", "Firebase Hosting", "GitHub Pages"],
      live: "https://jatinchoudhary-07.github.io/75Sync-Attendance-Manager-for-college-students",
      source: "https://github.com/JatinChoudhary-07/75Sync-Attendance-Manager-for-college-students"
    },
    {
      category: "Data analytics",
      status: "Local tool",
      title: "Galactic Civilization Dashboard",
      world: "galactic",
      glow: "#8b78ff",
      description:
        "A Python dashboard comparing civilisation metrics across dimensions with dynamic Plotly charts and automatically generated PDF briefings via ReportLab.",
      tech: ["Python", "Streamlit", "Pandas", "Plotly", "ReportLab"],
      live: "",
      source: "https://github.com/JatinChoudhary-07/galactic-civilization-dashboard"
    },
    {
      category: "Java desktop",
      status: "Local tool",
      title: "Library Management System",
      world: "library",
      glow: "#d3b98a",
      description:
        "Swing-based library administration on a modular OOP core: catalogue inventory, member registration, issue and return flows, overdue fine calculation and persistent local storage.",
      tech: ["Java", "Java Swing", "OOP", "File I/O"],
      live: "",
      source: "https://github.com/JatinChoudhary-07/Advanced_Library_Management_System_Java"
    }
  ],

  /* UI/UX and graphic work. Cards with an `image` show it; cards with `mark`
     fall back to a typographic poster, so no placeholder art is needed. */
  design: [
    {
      kind: "Product UI",
      title: "KrayaSetu",
      subtitle: "Scheduling console & case study",
      summary:
        "The dashboard behind the solver: a corridor gantt, conflict markers and a block inspector. Designed in Figma, built in Next.js and Tailwind, then written up as a full case study.",
      tags: ["Figma", "Next.js", "Tailwind", "Case study"],
      image: "assets/krayasetu-gantt.webp",
      imageAlt: "KrayaSetu dashboard showing the corridor gantt and block inspector",
      link: "krayasetu.html",
      action: "Case study"
    },
    {
      kind: "Product UI",
      title: "CORE",
      subtitle: "Four dashboards, one system",
      summary:
        "Screens for students, faculty, authorities and administrators that share one component language, so four audiences read the same interface differently.",
      tags: ["Figma", "HTML/CSS", "Firebase"],
      mark: "CORE",
      link: "https://aegis-protocol-bd795.web.app",
      action: "Live app",
      external: true
    },
    {
      kind: "Client work · 2025–26",
      title: "Xenon Media",
      subtitle: "Interfaces & content systems",
      summary:
        "Website and mobile layouts in Figma and Elementor, plus the type, spacing and component rules that kept client projects consistent; editorial templates in Canva.",
      tags: ["Figma", "Elementor", "Canva", "Design systems"],
      mark: "XENON",
      link: "#experience",
      action: "Work history"
    }
  ],

  papers: [
    {
      title: "Integrated Railway Maintenance Block Bundling",
      subtitle:
        "A Conceptual Decision Support Framework for Coordinated Railway Maintenance Block Planning",
      status: "Selected for publication",
      meta: "Manuscript · IEEE format · co-authored with five teammates",
      authors: ["Pranav Dubey", "Dhruv Rajput", "Ananya Mishra", "Azeem Ahmad", "Jyotirmaya Lodhi", "Jatin Choudhary"],
      guide: "Garima Jain",
      summary:
        "A decision-support framework that bundles compatible maintenance blocks so fewer track possessions are needed without breaching operational rules — a compatibility model separating spatial proximity from operational compatibility, constraint programming for the feasible schedule, and machine-learning estimates that inform the plan rather than decide it. Evaluated on synthetic Indian Railways data.",
      note: "Accepted for publication — not yet published.",
      image: "assets/paper-first-page.webp",
      imageAlt: "First page of the manuscript: title, six authors and the abstract"
    }
  ],

  skills: [
    {
      category: "Languages",
      items: ["C", "C++", "Python", "Java", "JavaScript", "TypeScript", "SQL"]
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Streamlit", "Three.js", "Elementor"]
    },
    {
      category: "Backend & Data",
      items: ["FastAPI", "Node.js", "PostgreSQL", "PostGIS", "Firebase", "Supabase"]
    },
    {
      category: "CS & Data",
      items: ["DSA", "OOP", "Operating Systems", "Computer Organization", "Pandas", "Plotly", "ReportLab", "NetworkX", "OR-Tools"]
    },
    {
      category: "Design & Tools",
      items: ["Figma", "Canva", "Git", "GitHub", "VS Code", "Antigravity IDE"]
    }
  ],

  hackathons: [
    { name: "Smart India Hackathon", note: "Internal round · 2026", cert: "assets/cert-sih.webp" },
    { name: "KrackHack", note: "GDG IIT Mandi · 48 hours", cert: "assets/cert-krackhack.webp" },
    { name: "Technovision 2026", note: "CodeCraft 2.0", cert: "assets/cert-technovision.webp" },
    { name: "DUHacks 5.0", note: "" },
    { name: "Hackxios 2K25", note: "29 Dec 2025 · Team Innovatex", cert: "assets/cert-hackxios.webp" },
    { name: "Sui Overflow 2026", note: "2026" }
  ],

  /* Each entry gets a `cat` — the gallery filter builds itself from these. */
  gallery: [
    {
      src: "assets/portrait.webp",
      alt: "Portrait of Jatin Choudhary",
      caption: "Portrait",
      cat: "Me"
    },
    {
      src: "assets/desk.webp",
      alt: "The desk at night: posters on the wall, laptop open, monitor glowing blue",
      caption: "The desk, after hours",
      cat: "Studio"
    },
    {
      src: "assets/cert-football.webp",
      alt: "Football runners-up certificate and medal from Samrat Utsav 2026",
      caption: "Football · runners-up, Samrat Utsav 2026",
      cat: "Sport"
    },
    {
      src: "assets/krayasetu-gantt.webp",
      alt: "KrayaSetu scheduling dashboard with the corridor gantt",
      caption: "KrayaSetu console",
      cat: "Design"
    },
    {
      src: "assets/paper-first-page.webp",
      alt: "First page of the railway maintenance manuscript",
      caption: "Manuscript, first page",
      cat: "Campus"
    },
    {
      src: "assets/space-telemetry.jpg",
      alt: "Nebula and star field used behind the hero",
      caption: "Hero backdrop",
      cat: "Studio"
    }
  ],

  /* Newest first. `image` is the scan shown in the card; `kind` labels the card
     and the lightbox caption. The order here is also the order of the cards. */
  certifications: [
    {
      kind: "Publication",
      title: "Integrated Railway Maintenance Block Bundling",
      issuer: "SATH 2026 · SATI Vidisha",
      meta: "29 Sep – 1 Oct 2026",
      summary:
        "Presented the paper at the 2nd National Conference on Advanced Computer Science and Information Technology, held at SATI Vidisha with the Madhya Pradesh Council of Science and Technology.",
      note: "Paper · six authors",
      image: "assets/cert-sath.webp",
      imageAlt: "Certificate of presentation for the railway maintenance block bundling paper, SATH 2026"
    },
    {
      kind: "Hackathon",
      title: "Smart India Hackathon 2026",
      issuer: "Startup Cell · SATI Vidisha",
      meta: "10 Sep 2026 · Internal round",
      summary:
        "Cleared the internal round of SIH 2026, run by the Institute Startup Cell and MIIC-SATI with the Department of CSE & AI.",
      note: "Hackathon · internal round",
      image: "assets/cert-sih.webp",
      imageAlt: "Certificate of participation for the internal round of Smart India Hackathon 2026"
    },
    {
      kind: "Course",
      title: "Design and Analysis of Algorithms",
      issuer: "NPTEL · IIT Madras",
      meta: "Jul – Sep 2026 · 8 weeks",
      summary:
        "Algorithm design paradigms, asymptotic analysis and correctness arguments, closed out with a proctored exam — the theory behind the solvers in KrayaSetu.",
      note: "Score 58% · 20.43/25 assignments",
      image: "assets/cert-nptel.webp",
      imageAlt: "NPTEL online certification for Design and Analysis of Algorithms, IIT Madras"
    },
    {
      kind: "Course",
      title: "Google Cloud & Generative AI",
      issuer: "GDG on Campus · SATI Vidisha",
      meta: "Oct 2025 · 19 modules",
      summary:
        "Google Cloud Study Jams 2025: Cloud Storage, Pub/Sub, API Gateway, Cloud Functions, Vertex AI prompt design and Gemini with Streamlit — 19 modules plus the arcade game.",
      note: "19 modules + 1 arcade game",
      image: "assets/cert-gcloud.webp",
      imageAlt: "Google Cloud Study Jams 2025 certificate for completing 19 modules"
    },
    {
      kind: "Competition",
      title: "CodeCraft 2.0",
      issuer: "Technovision 2026 · SATI",
      meta: "19 – 20 Feb 2026",
      summary:
        "Coding competition in first year, second semester — timed problem solving against the clock.",
      note: "Competition · participation",
      image: "assets/cert-technovision.webp",
      imageAlt: "Technovision 2026 certificate of participation for CodeCraft 2.0"
    },
    {
      kind: "Sport",
      title: "Football · second place",
      issuer: "Samrat Utsav 2026 · SATI",
      meta: "Annual sports meet 2025–26",
      summary:
        "Runners-up with the college team at Samrat Utsav 2026, the institute's annual social gathering and sports meet.",
      note: "Sport · team",
      image: "assets/cert-football.webp",
      imageAlt: "Football runners-up certificate and medal from Samrat Utsav 2026"
    },
    {
      kind: "Hackathon",
      title: "KrackHack",
      issuer: "GDG on Campus · IIT Mandi",
      meta: "48-hour hackathon",
      summary:
        "Completed GDG IIT Mandi's 48-hour hackathon — problem framing, collaboration and a working prototype inside the deadline.",
      note: "Hackathon · completion",
      image: "assets/cert-krackhack.webp",
      imageAlt: "GDG IIT Mandi certificate of completion for KrackHack"
    },
    {
      kind: "Hackathon",
      title: "HackXios 2k25",
      issuer: "Axios · with AWS",
      meta: "29 Dec 2025 · Team Innovatex",
      summary:
        "Represented Team Innovatex at HackXios 2k25, the Axios hackathon held with AWS — problem framing, teamwork and a build inside the event window.",
      note: "Hackathon · participation",
      image: "assets/cert-hackxios.webp",
      imageAlt: "HackXios 2k25 certificate of participation from Axios and AWS"
    }
  ],

  profiles: [
    {
      platform: "GitHub",
      handle: "@JatinChoudhary-07",
      note: "Repositories & experiments",
      action: "Browse code",
      href: "https://github.com/JatinChoudhary-07"
    },
    {
      platform: "LinkedIn",
      handle: "jatin-choudhary-390336378",
      note: "Experience & references",
      action: "Connect",
      href: "https://www.linkedin.com/in/jatin-choudhary-390336378"
    },
    {
      platform: "LeetCode",
      handle: "JatinChoudhary-07",
      note: "270+ problems solved",
      action: "View profile",
      href: "https://leetcode.com/u/JatinChoudhary-07/"
    }
  ],

  contact: {
    /* Web3Forms access key — free, works on GitHub Pages, no server. Grab one at
       https://web3forms.com (paste the key it emails you). While this is empty
       the form tells visitors to copy the address instead of failing quietly. */
    formKey: "",
    purposes: [
      "Internship or role",
      "Freelance UI/UX work",
      "Project collaboration",
      "Technical question",
      "Just saying hello"
    ]
  }
};
