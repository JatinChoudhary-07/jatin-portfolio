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
      company: "SATI Coding Club",
      role: "Team Member",
      start: "Sep 2026",
      end: "Present",
      location: "Vidisha",
      logo: "assets/coding_club_sati.webp",
      logoAlt: "SATI Coding Club logo",
      bullets: [
        "Hackathons and workshops for the college coding club, planned with the core team from the first call to the closing announcement.",
        "Weekly online contests fill the gaps between them, and both keep planning, teamwork and problem solving sharp."
      ],
      tech: ["Event planning", "Problem setting", "C++", "DSA"]
    },
    {
      company: "Xenon Media India",
      role: "Junior UI/UX Designer",
      start: "Oct 2025",
      end: "May 2026",
      location: "India",
      logo: "assets/xenon_media.webp",
      logoAlt: "Xenon Media India logo",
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

  /* The section on the page: hackathons first, then the paper, the course and
     the cloud certificate, so every scan sits beside its own row as a small
     preview. `cert` points at the same file as the matching entry in
     `certifications`, which is what the preview and the lightbox read. */
  hackathons: [
    { name: "Smart India Hackathon", note: "Internal round · 2026", cert: "assets/sih_internal_2026.webp" },
    { name: "KrackHack", note: "GDG IIT Mandi · 48 hours", cert: "assets/krackhack_iit_mandi.webp" },
    { name: "Technovision 2026", note: "CodeCraft 2.0", cert: "assets/technovision_2026.webp" },
    { name: "DUHacks 5.0", note: "" },
    { name: "Hackxios 2K25", note: "29 Dec 2025 · Team Innovatex", cert: "assets/hackxios_2k25.webp" },
    { name: "Sui Overflow 2026", note: "2026" },
    { name: "SATH 2026 paper presentation", note: "Conference · Sep to Oct 2026", cert: "assets/conference_presentation.webp" },
    { name: "Google Cloud and Generative AI Foundation", note: "GDG on Campus · Oct 2025", cert: "assets/google_cloud_genai.webp" },
    { name: "Design and Analysis of Algorithms", note: "NPTEL, IIT Madras · 2026", cert: "assets/nptel_daa.webp" }
  ],

  /* Beyond code: the photo wall is parked for now — the markup and the
     renderer are removed, this data and the .shot styles stay for later.
     Three tabs of things that are not code. Every item is one
     tile: `src`, alt text and a caption. Nothing is hidden behind a second
     click, so every photo a tab holds is on screen at once. */
  beyond: {
    blurb: "Gaming, football and campus life: the parts of the week that are not code.",
    tabs: [
      {
        id: "gaming",
        label: "Gaming",
        blurb: "Long story modes, one ranked queue, and a TV that stays on too late.",
        items: [
          {
            src: "assets/gaming_header.webp",
            alt: "Jatin wearing headphones in front of a wall of framed game posters",
            caption: "Headphones on, posters behind, the evening gone"
          },
          {
            src: "assets/rdr2.webp",
            alt: "Red Dead Redemption 2, Arthur on horseback looking out at mountains and a green valley",
            caption: "Red Dead Redemption 2, my all time favourite"
          },
          {
            src: "assets/valorant.webp",
            alt: "Jatin at his desk in a red lit room, playing Valorant on the monitor",
            caption: "Valorant, one more round at the desk"
          },
          {
            src: "assets/spiderman_night.webp",
            alt: "Three friends sitting on the floor playing Spider Man on a TV with snacks spread in front",
            caption: "Game night, Spider Man on the TV"
          },
          {
            src: "assets/forza.webp",
            alt: "Forza Horizon on a TV in a dark room, a car racing down a coastal road",
            caption: "Forza Horizon, open road"
          },
          {
            src: "assets/fifa.webp",
            alt: "A floodlit football stadium seen from the stands",
            caption: "FIFA, a seat in the stands until I add a screenshot"
          }
        ]
      },
      {
        id: "sports",
        label: "Sports",
        blurb: "Football with the college team, and the season that came with it.",
        items: [
          {
            src: "assets/football_team.webp",
            alt: "The college football team lined up together in black and orange jerseys",
            caption: "The team, before kick off"
          },
          {
            src: "assets/football_medal.webp",
            alt: "Samrat Utsav 2026 football certificate with a blue medal resting on it",
            caption: "Samrat Utsav 2026, second place"
          },
          {
            src: "assets/football_boots.webp",
            alt: "White and green Adidas football boots on a table",
            caption: "The boots that did the running"
          }
        ]
      },
      {
        id: "campus",
        label: "Campus life",
        blurb: "Swag, trails, and a campus that keeps handing out stories.",
        items: [
          {
            src: "assets/gdg_swag.webp",
            alt: "GDG on Campus backpack, white t shirt and a sheet of stickers laid out on a desk",
            caption: "GDG on Campus swag, unopened"
          },
          {
            src: "assets/trail_friends.webp",
            alt: "Six friends standing together on a forest trail",
            caption: "A trail, six of us, no signal"
          },
          {
            src: "assets/core_nexus.webp",
            alt: "Jatin in a white CORE NEXUS t shirt standing in an open parking lot",
            caption: "CORE NEXUS tee, the day it arrived"
          },
          {
            src: "assets/diwali_gift.webp",
            alt: "Jatin on a sofa holding an open Diwali hamper with a box of chocolates and sweets",
            caption: "Diwali hamper, the sweets did not last"
          },
          {
            src: "assets/ethnic_wear.webp",
            alt: "Jatin in a grey bandhgala jacket inside a clothing store with wedding posters behind him",
            caption: "Bandhgala on, wedding season ready"
          }
        ]
      }
    ]
  },

  /* Newest first, with the conference paper first because it is featured:
     `feature: true` gives it the full width banner at the top of the grid.
     `image` is the scan, `event` and `meta` are what the hover overlay shows. */
  certifications: [
    {
      kind: "Conference",
      title: "Integrated Railway Maintenance Block Bundling",
      event: "SATH 2026 paper presentation",
      issuer: "2nd National Conference on Advanced Computer Science and Information Technology, SATI Vidisha",
      meta: "29 September to 1 October 2026",
      summary:
        "Presented the paper at SATH 2026, the conference held at SATI Vidisha with the Madhya Pradesh Council of Science and Technology.",
      note: "Paper presentation · six authors",
      feature: true,
      image: "assets/conference_presentation.webp",
      imageAlt: "Certificate of presentation for the integrated railway maintenance block bundling paper at SATH 2026"
    },
    {
      kind: "Course",
      title: "Google Cloud and Generative AI Foundation",
      event: "Google Cloud Study Jams 2025",
      issuer: "GDG on Campus, SATI Vidisha",
      meta: "October 2025",
      summary:
        "Cloud Storage, Pub/Sub, API Gateway, Cloud Functions, Vertex AI prompt design and Gemini with Streamlit across 19 modules, closed out with the Arcade game.",
      note: "19 modules plus 1 Arcade game",
      image: "assets/google_cloud_genai.webp",
      imageAlt: "Google Cloud and Generative AI Foundation certificate from GDG on Campus, 19 courses"
    },
    {
      kind: "Course",
      title: "Design and Analysis of Algorithms",
      event: "NPTEL, IIT Madras",
      issuer: "NPTEL, IIT Madras, funded by the Ministry of Education",
      meta: "July to September 2026",
      summary:
        "An eight week NPTEL course on algorithm design, closed with a proctored exam and a consolidated score of 58 percent.",
      note: "8 week course · 3 credits",
      image: "assets/nptel_daa.webp",
      imageAlt: "NPTEL online certification for Design and Analysis of Algorithms from IIT Madras"
    },
    {
      kind: "Hackathon",
      title: "KrackHack",
      event: "KrackHack, GDG on Campus IIT Mandi",
      issuer: "GDG on Campus, IIT Mandi",
      meta: "48 hour hackathon",
      summary:
        "Completed GDG IIT Mandi's 48 hour hackathon: problem framing, collaboration and a working prototype inside the deadline.",
      note: "Hackathon · completion",
      image: "assets/krackhack_iit_mandi.webp",
      imageAlt: "GDG on Campus IIT Mandi certificate of completion for KrackHack",
      verify: {
        href: "https://verification.givemycertificate.com/",
        label: "Verification page"
      }
    },
    {
      kind: "Hackathon",
      title: "HackXios 2K25",
      event: "HackXios 2K25, Axios with AWS",
      issuer: "Axios, with AWS",
      meta: "29 December 2025",
      summary:
        "Represented Team Innovatex at HackXios 2K25, the Axios hackathon held with AWS.",
      note: "Team Innovatex",
      image: "assets/hackxios_2k25.webp",
      imageAlt: "HackXios 2K25 certificate of participation from Axios and AWS"
    },
    {
      kind: "Hackathon",
      title: "Smart India Hackathon 2026",
      event: "Smart India Hackathon 2026, internal round",
      issuer: "Startup Cell, SATI Vidisha",
      meta: "10 September 2026",
      summary:
        "Cleared the internal round of SIH 2026, run by the Institute Startup Cell and MIIC SATI with the Department of CSE and AI.",
      note: "Internal round",
      image: "assets/sih_internal_2026.webp",
      imageAlt: "Certificate of participation for the internal round of Smart India Hackathon 2026"
    },
    {
      kind: "Competition",
      title: "Technovision 2026 CodeCraft 2.0",
      event: "Technovision 2026, CodeCraft 2.0",
      issuer: "SATI Vidisha",
      meta: "19 to 20 February 2026",
      summary:
        "Coding competition in first year, second semester, timed problem solving against the clock.",
      note: "Participation",
      image: "assets/technovision_2026.webp",
      imageAlt: "Technovision 2026 certificate of participation for CodeCraft 2.0"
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
