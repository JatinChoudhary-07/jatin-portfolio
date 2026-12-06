/* Every piece of content on the page lives here. Edit this file, not the layout. */

window.DATA = {
  identity: {
    name: "Jatin Choudhary",
    first: "Jatin",
    last: "Choudhary",
    role: "Computer science student, backend engineering",
    location: "Indore, India",
    email: "choudharyjatin.3110@gmail.com",
    taglines: [
      "Second year computer science student. I build constraint solvers for railway maintenance and the interfaces around them, and I am working towards backend engineering."
    ],
    about:
      "I'm in my second year of a computer science degree, and most of what I know came from trying to build something and getting stuck. I like problems with hard rules: timetables, attendance, maintenance windows, the kind where a small mistake shows up straight away. KrayaSetu grew out of one of those and it is still the project I have spent the most time on. Most of my code is Python, with C++ for the parts that need it, React and Tailwind for interfaces, and Figma before any of that. Outside of that I read about space, Greek and Egyptian myth, play story heavy games and follow football. Right now I am looking for an internship where I can work on backend systems and learn from people who have been doing it longer than me.",
    spec: [
      { k: "Base", v: "Indore, India" },
      { k: "Focus", v: "Backend engineering, algorithms, interface design" },
      { k: "Status", v: "Open to internships" }
    ],
    telemetry: [
      "Indore, India \u00b7 IST (UTC+5:30)",
      "Working through Django and Flask, plus databases, operating systems and networks"
    ]
  },

  experience: [
    {
      company: "College Coding Club",
      role: "Team Member",
      start: "Sep 2026",
      end: "present",
      logo: "assets/coding_club_sati.webp",
      logoAlt: "College Coding Club logo",
      bullets: [
        "Help the core team plan hackathons and workshops, from the first planning call to the closing announcement.",
        "Write problems for the weekly online contests, which keeps problem solving sharp between events."
      ],
      tech: ["Event planning", "Problem setting", "C++", "DSA"]
    },
    {
      company: "Xenon Media India",
      role: "Junior UI/UX Designer",
      start: "Oct 2025",
      end: "May 2026",
      logo: "assets/xenon_media.webp",
      logoAlt: "Xenon Media India logo",
      bullets: [
        "Designed website and mobile layouts in Figma and Elementor for client projects, with reusable type, spacing and component rules so screens stayed consistent.",
        "Handled the content side too: editorial templates in Canva, publishing schedules and performance tracking."
      ],
      tech: ["Figma", "Elementor", "Canva", "Design systems"]
    }
  ],

  education: [
    {
      institution: "Samrat Ashok Technological Institute",
      place: "Vidisha, Madhya Pradesh",
      degree: "B.Tech, Computer Science and Engineering (Blockchain Technology)",
      when: "2025 to 2029",
      gpa: "GPA 8.00 / 10.00",
      focus: ["Algorithms", "Backend systems", "UI/UX design"],
      note:
        "Coursework in data structures, algorithms, operating systems and databases, alongside the projects on this page."
    },
    {
      institution: "Holy Family Convent School",
      place: "Indore, Madhya Pradesh",
      degree: "Senior Secondary (Class XII) and Secondary (Class X), PCM and Computer Science",
      when: "2014 to 2025",
      gpa: "Class XII 85.4% · Class X 94.7%",
      focus: ["CBSE", "PCM", "Computer Science"],
      note: "Central Board of Secondary Education."
    }
  ],

  projects: [
    {
      category: "Railway scheduling",
      status: "Live",
      title: "KrayaSetu",
      world: "krayasetu",
      glow: "#7fe6ff",
      description:
        "Maintenance jobs often need the same stretch of track at the same time. KrayaSetu groups compatible blocks into one closure and schedules them. The repository has a React and DHTMLX Gantt dashboard, a FastAPI backend, an OR Tools CP SAT solver with a greedy fallback, and clustering and duration models on top. The dashboard is live on Vercel, so sign in and try it.",
      tech: ["React", "TypeScript", "FastAPI", "OR Tools", "NetworkX", "XGBoost"],
      role: "Team of six: solver, ML modules and dashboard",
      limits: "Runs on synthetic corridor data, not live railway feeds.",
      shots: [
        {
          src: "assets/krayasetu-gantt.webp?v=20261206a",
          alt: "KrayaSetu Gantt dashboard showing corridors, blocks and the MP block plan",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/krayasetu-maintenance.webp",
          alt: "KrayaSetu maintenance block plan with the candidate timeline and solver status",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/krayasetu-station.webp",
          alt: "Itarsi Junction station layout with platforms, lines and a platform detail panel",
          width: 1400,
          height: 874
        }
      ],
      live: "https://kraya-setu-ai.vercel.app/login",
      demo: "https://www.youtube.com/watch?v=o1IN6zSxd50",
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
        "A campus platform where students, faculty and administrators each get a different view of the same data. Built as a static front end on Firebase Auth and Firestore, with role based screens and grievance tracking. This is where I first had to think about who is allowed to see what.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase Auth", "Firestore"],
      limits: "A static front end, so the access rules live in Firestore rules, not in a server.",
      shots: [
        {
          src: "assets/projects/core.webp",
          alt: "CORE node login with a node ID field, a security token and the robot mascot",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/core-action.webp",
          alt: "CORE Action Center with scholarship and event tickets over a desk",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/core-profile.webp",
          alt: "CORE student profile for Alex Johnson with the campus at night",
          width: 1400,
          height: 874
        }
      ],
      live: "https://aegis-protocol-bd795.web.app",
      demo: "https://youtu.be/t9xWkvJCmsc",
      source: "https://github.com/JatinChoudhary-07/CORE---Campus-Operations-and-Resource-Engine"
    },
    {
      category: "Attendance",
      status: "Live",
      title: "75Sync",
      world: "sync75",
      glow: "#b58cff",
      description:
        "An attendance tracker built around a real B.Tech timetable. It syncs through Firestore, works out how many lectures you can still miss before 75 percent, and ignores holidays and cancelled classes. It installs like an app through a service worker.",
      tech: ["JavaScript", "Firebase Auth", "Firestore", "PWA"],
      limits: "Built around one B.Tech timetable, so you enter your own subjects and holidays.",
      shots: [
        {
          src: "assets/projects/sync75.webp",
          alt: "75Sync Today view with the attendance ring, must attend count and day controls",
          width: 1400,
          height: 878
        },
        {
          src: "assets/projects/sync75-matrix.webp",
          alt: "75Sync subject wise attendance matrix with a forecast for each subject",
          width: 1400,
          height: 874
        }
      ],
      live: "https://jatinchoudhary-07.github.io/75Sync-Attendance-Manager-for-college-students",
      source: "https://github.com/JatinChoudhary-07/75Sync-Attendance-Manager-for-college-students"
    },
    {
      category: "Data visualisation",
      status: "Live",
      title: "Galactic Civilization Dashboard",
      world: "galactic",
      glow: "#8b78ff",
      description:
        "A Streamlit dashboard for invented civilisations, which started as an excuse to practise data work. Pandas holds the numbers, Plotly draws the comparisons and ReportLab writes the PDF briefing. The fun part was deciding which metrics make a civilisation worth watching.",
      tech: ["Python", "Streamlit", "Pandas", "Plotly", "ReportLab"],
      limits: "The civilisations are invented, so every number is illustrative.",
      shots: [
        {
          src: "assets/projects/galactic-overview.webp",
          alt: "Galactic Civilization Dashboard viewing Aether with population, economy and a population trend chart",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/galactic-rankings.webp",
          alt: "Galactic rankings for economy, technology and happiness beside the planet comparison table",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/galactic-earth-prime.webp",
          alt: "Galactic Civilization Dashboard viewing Earth Prime with technology and happiness in the sidebar",
          width: 1400,
          height: 874
        }
      ],
      live: "https://galactic-civilization-dashboard-bw3w5rjzfhanw896jfmvwm.streamlit.app/",
      source: "https://github.com/JatinChoudhary-07/galactic-civilization-dashboard"
    },
    {
      category: "Java desktop",
      status: "Local tool",
      title: "Library Management System",
      world: "library",
      glow: "#d3b98a",
      description:
        "A library desk application in Java Swing: catalogue, members, issue and return, overdue fines and local file storage. It began as a console project in first year and grew a GUI, which is where most of my OOP practice came from.",
      tech: ["Java", "Java Swing", "OOP", "File I/O"],
      limits: "One desktop at a time, and the records are local files.",
      shots: [
        {
          src: "assets/projects/library-main_gui.webp",
          alt: "Library desk window with book and member management and transaction buttons",
          width: 1185,
          height: 739
        },
        {
          src: "assets/projects/library-book_management.webp",
          alt: "Book management screen listing a record and the issue status",
          width: 1185,
          height: 739
        },
        {
          src: "assets/projects/library-transactions.webp",
          alt: "Issue book dialog asking for a book ID over the transactions tab",
          width: 1185,
          height: 737
        }
      ],
      source: "https://github.com/JatinChoudhary-07/Advanced_Library_Management_System_Java"
    },
    {
      category: "Practice tracker",
      status: "Live",
      title: "CodeFluent",
      world: "codefluent",
      glow: "#63e6ff",
      description:
        "I kept forgetting problems I had already solved, so this keeps them sorted by topic and difficulty with a review list. Plain HTML, CSS and JavaScript, Tailwind from a CDN, no build step, and everything stays in the browser. No account, no server, no AI.",
      tech: ["HTML", "CSS", "JavaScript", "Tailwind", "Chart.js"],
      limits: "Everything stays in this browser, so clearing site data clears the list.",
      shots: [
        {
          src: "assets/projects/codefluent.webp",
          alt: "CodeFluent landing screen with the wordmark over a dotted grid and the initialise system button",
          width: 1400,
          height: 878
        },
        {
          src: "assets/projects/codefluent-command.webp",
          alt: "CodeFluent Command Center with the streak, daily hour count and current objective",
          width: 1400,
          height: 874
        },
        {
          src: "assets/projects/codefluent-repository.webp",
          alt: "CodeFluent repository with the activity graph, completed patterns and recent problems",
          width: 1400,
          height: 874
        }
      ],
      live: "https://jatinchoudhary-07.github.io/CodeFluent",
      source: "https://github.com/JatinChoudhary-07/CodeFluent"
    }
  ],

  /* UI/UX and graphic work. Cards with an `image` show it; cards with `mark`
     fall back to a typographic poster, so no placeholder art is needed.
     The five Xenon Media pieces were team projects, and the wording here keeps
     that clear: the contribution was interface design, not the whole product. */
  design: [
    {
      kind: "UI design, Xenon Media",
      title: "PRISM",
      subtitle: "AR smart glasses concept",
      summary:
        "A smart glasses concept where the player, weather and time sit around the glasses instead of on a phone screen. UI design contribution at Xenon Media, with the rest of the team.",
      tags: ["Smart glasses", "UI concept"],
      image: "assets/design-prism.webp",
      imageAlt: "PRISM smart glasses concept with player, weather and time widgets floating around a portrait",
      width: 1400,
      height: 939,
      link: "https://www.behance.net/gallery/238828303/PRISM-Minimal-AR-Smart-Glasses-UI-Concept",
      action: "Behance",
      external: true
    },
    {
      kind: "UI design, Xenon Media",
      title: "Temptation",
      subtitle: "Beauty and skincare storefront",
      summary:
        "A beauty and skincare storefront: a hero with the products, a shop layout and a short review. UI design contribution at Xenon Media, not the whole build.",
      tags: ["Storefront UI", "UI concept"],
      image: "assets/design-temptation.webp",
      imageAlt: "Temptation beauty and skincare landing page shown on a laptop",
      width: 1400,
      height: 948,
      link: "https://www.behance.net/gallery/240214291/Temptation",
      action: "Behance",
      external: true
    },
    {
      kind: "UI design, Xenon Media",
      title: "FaithWays",
      subtitle: "Travel booking app",
      summary:
        "A travel app for temple town trips, from choosing a ride to comparing city packages and picking up where you left off. UI design contribution at Xenon Media.",
      tags: ["Mobile UI", "Travel"],
      image: "assets/design-faithways.webp",
      imageAlt: "FaithWays travel app screens with ride options and city packages",
      width: 1400,
      height: 936,
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7400229299980709888",
      action: "LinkedIn",
      external: true
    },
    {
      kind: "UI design, Xenon Media",
      title: "Bloop",
      subtitle: "Social marketplace for furniture",
      summary:
        "A social marketplace for furniture, with profiles, a collection grid and a short setup flow for new sellers. UI design contribution at Xenon Media.",
      tags: ["Mobile UI", "Marketplace"],
      image: "assets/design-bloop.webp",
      imageAlt: "Bloop app screens showing a profile, a collection grid and seller setup",
      width: 1400,
      height: 938,
      link: "https://www.behance.net/gallery/238122305/Social-E-Commerce-App-UI",
      action: "Behance",
      external: true
    },
    {
      kind: "UI design, Xenon Media",
      title: "Moo",
      subtitle: "Music player app",
      summary:
        "A music app with a now playing screen, a library and short reels beside the player. UI design contribution at Xenon Media.",
      tags: ["Mobile UI", "Music"],
      image: "assets/design-moo.webp",
      imageAlt: "Moo music app screens with a now playing view, library and reels",
      width: 1400,
      height: 935,
      link: "https://dribbble.com/shots/23706627-A-Music-App-UI",
      action: "Dribbble",
      external: true
    },
    {
      kind: "UI design",
      title: "Wheel Vault",
      subtitle: "Car collection app",
      summary:
        "A car collection app built around collect cars, make friends and flex: a shelf of cars, collector profiles and a garage to show off. Personal UI design project, with a dark high contrast cover and a phone mockup.",
      tags: ["Mobile UI", "Automotive"],
      image: "assets/design-car-collectors.webp",
      imageAlt: "Wheel Vault car collection app cover with a car on a track, the title and a phone mockup",
      width: 1400,
      height: 938,
      link: "https://www.behance.net/gallery/225231749/Car-Collectors-App-Design",
      action: "Behance",
      external: true
    }
  ],

  /* The graphic design shelf: campaign, social and print pieces, each kept at
     its own proportions so nothing is cropped. `kind` names the format and
     `width`/`height` reserve the space before the file arrives. */
  graphics: [
    {
      title: "Endgame",
      kind: "OTT app UI",
      group: "App UI",
      image: "assets/graphic-endgame.webp",
      width: 1440,
      height: 800,
      imageAlt:
        "Endgame key art inside a phone frame, with the words Hall and the cast behind"
    },
    {
      title: "IONiC LEO",
      kind: "Product ad",
      group: "Print",
      image: "assets/graphic-ionic-leo.webp",
      width: 864,
      height: 1536,
      imageAlt:
        "IONiC LEO ad with a robot arm holding a phone, starting from 45,999 and an Amazon mark"
    },
    {
      title: "Liquor Home",
      kind: "Social post",
      group: "Social",
      image: "assets/graphic-liquor-home.webp",
      width: 1080,
      height: 1080,
      imageAlt:
        "Liquor Home post with a blue tonic glass, ice cubes and the Lulu Mall address"
    },
    {
      title: "Lucknow and Ganpati",
      kind: "Reel cover",
      group: "Reels",
      image: "assets/graphic-ganpati.webp",
      width: 864,
      height: 1536,
      imageAlt:
        "Reel cover for a mini documentary on Lucknow and Ganpati, a Ganesha idol against warm type"
    },
    {
      title: "Clean Kick Start",
      kind: "Social post",
      group: "Social",
      image: "assets/graphic-clean-kick.webp",
      width: 1080,
      height: 1080,
      imageAlt:
        "Sneaker care teaser with a glowing shoe, the words Coming Soon and the tag CleanKickStart"
    },
    {
      title: "Valedictory Voyage",
      kind: "Invitation",
      group: "Print",
      image: "assets/graphic-valedictory.webp",
      width: 990,
      height: 1392,
      imageAlt:
        "Floral farewell invitation for Holy Family Convent School, February 03 2024"
    }
  ],

  papers: [
    {
      title: "Integrated Railway Maintenance Block Bundling",
      subtitle:
        "A Conceptual Decision Support Framework for Coordinated Railway Maintenance Block Planning",
      status: "Conference paper",
      case: "krayasetu.html",
      meta: "National Conference on Advanced Computer Science and Information Technology · with five teammates",
      authors: ["Pranav Dubey", "Dhruv Rajput", "Ananya Mishra", "Azeem Ahmad", "Jyotirmaya Lodhi", "Jatin Choudhary"],
      guide: "Garima Jain",
      summary:
        "A framework that groups compatible railway maintenance blocks so fewer track closures are needed without breaking operating rules. It separates physical closeness from operational compatibility, turns the plan into a constraint problem, and treats machine learning estimates as inputs rather than decisions. Tested on synthetic Indian Railways data.",
      note: "Accepted for publication, not yet published.",
      image: "assets/paper-first-page.webp",
      imageAlt: "First page of the manuscript: title, six authors and the abstract",
      cert: {
        src: "assets/conference_presentation.webp",
        alt: "Certificate of presentation for the integrated railway maintenance block bundling paper",
        label: "Presentation certificate"
      }
    }
  ],

  skills: [
    {
      category: "Languages",
      items: ["C", "C++", "Python", "Java", "JavaScript", "SQL"]
    },
    {
      category: "Frontend",
      items: ["HTML and CSS", "React", "Tailwind CSS"]
    },
    {
      category: "Backend and Data",
      items: ["FastAPI", "Firebase", "Pandas", "Plotly", "ReportLab", "NetworkX", "OR Tools"]
    },
    {
      category: "Learning",
      items: ["Django", "Flask", "Node.js", "PostgreSQL"]
    },
    {
      category: "Core CS",
      items: ["DSA", "OOP", "DBMS", "Operating systems", "Computer networks"]
    },
    {
      category: "Tools and Design",
      items: ["Figma", "Canva", "Elementor", "Git", "GitHub", "VS Code"]
    }
  ],

  /* Every scan sits beside its own row as a small preview. `cert` points at the
     same file as the matching entry in `certifications`, which is what the
     preview and the lightbox read. */
  hackathons: [
    { name: "Smart India Hackathon", note: "Internal round · 2026", cert: "assets/sih_internal_2026.webp" },
    { name: "KrackHack", note: "GDG IIT Mandi · 48 hours", cert: "assets/krackhack_iit_mandi.webp" },
    { name: "Technovision 2026", note: "CodeCraft 2.0", cert: "assets/technovision_2026.webp" },
    { name: "HackXios 2K25", note: "29 Dec 2025 · Team Innovatex", cert: "assets/hackxios_2k25.webp" },
    /* No line about what was built yet, so these stay off the page. Delete the
       flag once there is a note and a result to show. */
    { name: "DUHacks 5.0", note: "", hidden: true },
    { name: "Sui Overflow 2026", note: "2026", hidden: true }
  ],

  /* The courses sit in their own list under the hackathons. */
  courses: [
    { name: "Google Cloud and Generative AI Foundation", note: "GDG on Campus · Oct 2025", cert: "assets/google_cloud_genai.webp" },
    { name: "Design and Analysis of Algorithms", note: "NPTEL, IIT Madras · 2026", cert: "assets/nptel_daa.webp" }
  ],

  /* The personal half of the page. The four photographs were supplied for the
     page: a floodlit pitch, a game screenshot, a nebula and a classical
     illustration. */
  interests: [
    {
      title: "Football",
      note:
        "Playing, watching, and then looking up the numbers behind the match.",
      image: "assets/interest-football.webp",
      imageAlt: "Floodlit five a side pitch at night with players spread across the grass"
    },
    {
      title: "Video games",
      note:
        "Story driven single player games, with the occasional big release. I play for the plot more than the score.",
      image: "assets/interest-games.webp",
      imageAlt: "A rider on horseback looking out over a green valley in a video game"
    },
    {
      title: "Space and astrophysics",
      note:
        "Mostly reading: missions, orbital mechanics, and why certain stars behave the way they do.",
      image: "assets/interest-space.webp",
      imageAlt: "Nebula clouds in deep red and blue around a bright young star"
    },
    {
      title: "Ancient mythology",
      note:
        "Greek and Egyptian myths, especially the older versions where the gods are petty and the stories get strange.",
      image: "assets/interest-myth.webp",
      imageAlt: "Classical illustration of a warrior in a plumed helmet reaching towards a goddess, beside a smoking altar"
    }
  ],

  /* Newest first, with the conference paper first because it is featured:
     `feature: true` gives it the full width banner at the top of the grid.
     `image` is the scan, `event` and `meta` are what the hover overlay shows. */
  certifications: [
    {
      kind: "Conference",
      title: "Integrated Railway Maintenance Block Bundling",
      event: "National Conference on Advanced Computer Science and Information Technology",
      issuer: "Madhya Pradesh Council of Science and Technology",
      meta: "29 September to 1 October 2026",
      summary:
        "Presented the paper at the national conference in September 2026.",
      note: "Paper presentation · six authors",
      feature: true,
      image: "assets/conference_presentation.webp",
      imageAlt: "Certificate of presentation for the integrated railway maintenance block bundling paper"
    },
    {
      kind: "Course",
      title: "Google Cloud and Generative AI Foundation",
      event: "Google Cloud Study Jams 2025",
      issuer: "GDG on Campus",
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
      issuer: "Institute Startup Cell",
      meta: "10 September 2026",
      summary:
        "Cleared the internal round of SIH 2026, run by the institute startup cell and the Department of CSE and AI.",
      note: "Internal round",
      image: "assets/sih_internal_2026.webp",
      imageAlt: "Certificate of participation for the internal round of Smart India Hackathon 2026"
    },
    {
      kind: "Competition",
      title: "Technovision 2026 CodeCraft 2.0",
      event: "Technovision 2026, CodeCraft 2.0",
      issuer: "Technovision 2026",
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
      note: "275 problems solved",
      action: "View profile",
      href: "https://leetcode.com/u/JatinChoudhary-07/"
    },
    {
      platform: "Instagram",
      handle: "@thedarknight3110",
      note: "Personal, private account",
      action: "View profile",
      href: "https://www.instagram.com/thedarknight3110/"
    }
  ],

  /* Numbers from the profile page, kept here so the card renders from data. */
  leetcode: {
    handle: "JatinChoudhary-07",
    href: "https://leetcode.com/u/JatinChoudhary-07/",
    solved: 275,
    total: 4133,
    breakdown: [
      { label: "Easy", solved: 87, total: 978, tone: "easy" },
      { label: "Medium", solved: 154, total: 2158, tone: "medium" },
      { label: "Hard", solved: 34, total: 997, tone: "hard" }
    ],
    rating: "1,645",
    top: "19.21%",
    streak: "97 days"
  },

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
