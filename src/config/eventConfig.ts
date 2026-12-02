// ============================================================
// TECHXTREME — THE HEIST
// Central Event Configuration File
// Update all event details here — no other file needs to change
// ============================================================

export const EVENT_CONFIG = {
  // ── Event Identity ─────────────────────────────────────────
  eventName: "TECHXTREME",
  tagline: "THE HEIST",
  subTagline: "BREAK THE CODE. TAKE THE GOLD.",
  edition: "2026",

  // ── Key Dates ──────────────────────────────────────────────
  eventDate: new Date("2026-12-15T09:00:00+05:30"),
  registrationDeadline: "5TH DECEMBER",

  // ── External Links ─────────────────────────────────────────
  registrationUrl: "#register",
  problemStatementUrl: "#problem",
  loginUrl: "/login",
  brochureUrl: "#brochure",   // Replace with actual PDF URL

  // ── Venue & College ────────────────────────────────────────
  collegeName: "[YOUR COLLEGE NAME]",
  venue: "[VENUE / AUDITORIUM NAME]",
  city: "[CITY, STATE]",
  mapUrl: "https://maps.google.com",

  // ── Contact Details ────────────────────────────────────────
  contactEmail: "techxtreme@college.edu",
  contactPhone: "+91 00000 00000",

  // ── Organizers ─────────────────────────────────────────────
  organizers: [
    { name: "[Organizer Name 1]", role: "Chief Organizer",  phone: "+91 00000 00001", email: "organizer1@college.edu" },
    { name: "[Organizer Name 2]", role: "Technical Lead",   phone: "+91 00000 00002", email: "organizer2@college.edu" },
    { name: "[Organizer Name 3]", role: "Design Lead",      phone: "+91 00000 00003", email: "organizer3@college.edu" },
  ],

  // ── Social Media ───────────────────────────────────────────
  social: {
    instagram: "https://instagram.com/techxtreme",
    twitter:   "https://twitter.com/techxtreme",
    linkedin:  "https://linkedin.com/company/techxtreme",
    youtube:   "https://youtube.com/@techxtreme",
  },

  // ── Schedule / Events ──────────────────────────────────────
  schedule: [
    {
      date: "December 10, 2026",
      events: [
        { time: "09:00 AM", title: "Registration & Check-in",        desc: "Participant badge collection and team verification.",              tag: "KICKOFF"    },
        { time: "10:00 AM", title: "Opening Ceremony",                desc: "Welcome address by dignitaries and event overview.",              tag: "CEREMONY"   },
        { time: "11:00 AM", title: "Workshop: Advanced Algorithms",   desc: "Deep dive into competitive programming essentials.",              tag: "WORKSHOP"   },
        { time: "02:00 PM", title: "Round 1 — Crack the Vault",       desc: "Aptitude and logical reasoning challenge.",                      tag: "ROUND 1"    },
        { time: "04:00 PM", title: "Results Announcement — Round 1",  desc: "Shortlisted teams move to the next level.",                      tag: "RESULTS"    },
      ],
    },
    {
      date: "December 11, 2026",
      events: [
        { time: "09:30 AM", title: "Round 2 — Heist Planning",        desc: "Design thinking and system design challenge.",                   tag: "ROUND 2"    },
        { time: "12:00 PM", title: "Networking Lunch",                 desc: "Connect with mentors, sponsors and fellow participants.",         tag: "NETWORKING" },
        { time: "02:00 PM", title: "Round 3 — Execute the Heist",     desc: "Final coding and project implementation round.",                 tag: "ROUND 3"    },
        { time: "06:00 PM", title: "Project Showcase",                 desc: "Teams present their solutions to the judging panel.",            tag: "SHOWCASE"   },
      ],
    },
    {
      date: "December 12, 2026",
      events: [
        { time: "10:00 AM", title: "Judging & Evaluation",            desc: "Panel judges review and score all submissions.",                 tag: "JUDGING"    },
        { time: "12:00 PM", title: "Award Ceremony & Closing",        desc: "Prize distribution, certificates and closing remarks.",          tag: "FINALE"     },
      ],
    },
  ],

  // ── Sponsors ───────────────────────────────────────────────
  sponsors: {
    title:     ["[PLATINUM SPONSOR A]", "[PLATINUM SPONSOR B]"],
    gold:      ["[GOLD SPONSOR A]", "[GOLD SPONSOR B]", "[GOLD SPONSOR C]"],
    silver:    ["[SILVER SPONSOR A]", "[SILVER SPONSOR B]", "[SILVER SPONSOR C]", "[SILVER SPONSOR D]"],
    community: ["[COMMUNITY A]", "[COMMUNITY B]", "[COMMUNITY C]"],
  },

  // ── Problem Statements ─────────────────────────────────────
  problemStatements: [
    { id: "PS01", title: "Algorithmic Vault Cracking",      category: "Algorithms",     difficulty: "Hard",   description: "Design an optimized algorithm to crack a multi-layered encrypted vault using dynamic programming and graph traversal.", tags: ["Dynamic Programming", "Graph Theory", "Optimization"] },
    { id: "PS02", title: "Smart City Infrastructure Heist", category: "System Design",  difficulty: "Medium", description: "Architect a resilient distributed system simulating real-time traffic diversion for the perfect getaway.",              tags: ["System Design", "Distributed Systems", "Real-time"]   },
    { id: "PS03", title: "AI-Powered Surveillance Bypass",  category: "AI / ML",        difficulty: "Hard",   description: "Build a machine learning model that detects and predicts surveillance blind spots using computer vision.",             tags: ["Machine Learning", "Computer Vision", "Python"]        },
    { id: "PS04", title: "Blockchain Treasure Ledger",      category: "Blockchain",     difficulty: "Medium", description: "Implement a secure blockchain-based ledger for tracking anonymous asset transfers.",                                  tags: ["Blockchain", "Cryptography", "Smart Contracts"]        },
    { id: "PS05", title: "Zero-Day Exploit Simulation",     category: "Cybersecurity",  difficulty: "Expert", description: "Simulate a controlled zero-day vulnerability exploit within a sandboxed environment.",                               tags: ["Cybersecurity", "Penetration Testing", "Networking"]   },
    { id: "PS06", title: "Mobile App — The Heist Companion",category: "App Dev",        difficulty: "Easy",   description: "Build a mobile companion app with team coordination, task tracker, real-time leaderboard and encrypted messaging.",  tags: ["React Native", "Firebase", "Mobile Dev"]               },
  ],

  // ── FAQ ────────────────────────────────────────────────────
  faq: [
    { q: "Who can participate in TECHXTREME?",               a: "TECHXTREME is open to all undergraduate and postgraduate students. Both individual participants and teams are welcome." },
    { q: "What is the team size for THE HEIST?",             a: "Teams can consist of 2 to 4 members. Solo registrations are accepted for certain events." },
    { q: "Is there a registration fee?",                     a: "Registration fees and payment details will be communicated via email after you submit the registration form." },
    { q: "What technology stack can we use?",                a: "Participants are free to use any programming language, framework or technology unless specified otherwise in the problem statement." },
    { q: "Will accommodation be provided?",                  a: "Details regarding accommodation for outstation participants will be shared after registration confirmation. Please check your email." },
    { q: "Can we participate in multiple events?",           a: "Yes, you can register for multiple events. However, make sure there is no schedule conflict." },
    { q: "Will there be mentors during the hackathon?",      a: "Yes, experienced mentors from industry and academia will be available throughout the event." },
    { q: "How will winners be selected?",                    a: "Projects will be evaluated based on innovation, technical complexity, feasibility and presentation." },
  ],
};
