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
    { name: "Smart India Hackathon", note: "Internal round" },
    { name: "DUHacks 5.0", note: "" },
    { name: "Hackxios 2K25", note: "2025" },
    { name: "Sui Overflow 2026", note: "2026" }
  ],

  gallery: [
    {
      src: "assets/desk.webp",
      alt: "The desk at night: posters on the wall, laptop open, monitor glowing blue",
      caption: "The desk, after hours"
    },
    {
      src: "assets/paper-first-page.webp",
      alt: "First page of the railway maintenance manuscript",
      caption: "Manuscript, first page"
    },
    {
      src: "assets/portrait.webp",
      alt: "Portrait of Jatin Choudhary",
      caption: "Portrait"
    },
    {
      src: "assets/space-telemetry.jpg",
      alt: "Nebula and star field used behind the hero",
      caption: "Hero backdrop"
    }
  ],

  certifications: [
    {
      title: "Algorithm Design and Analysis",
      issuer: "NPTEL",
      meta: "8-week online course",
      summary:
        "Completed the NPTEL certification covering algorithm design paradigms, asymptotic analysis and correctness arguments — the theory behind the solvers in KrayaSetu.",
      href: "",
      note: "Credential ID available on request"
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
