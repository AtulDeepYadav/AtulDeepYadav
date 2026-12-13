// Profile content for the public site: experience, education, awards and the
// rest of the CV. It lives in code rather than Supabase because it changes a
// few times a year; projects, blogs, gallery, timeline and site settings stay
// editable from /admin.
//
// Source: CV (2026), LinkedIn profile and the IIM Lucknow CV verification pack.
// Only the owner's own achievements are published here; no personal IDs,
// addresses or third-party contact details.

export const identity = {
  name: "Atul Deep Yadav",
  initials: "ADY",
  headline: "Operations, strategy & digital transformation",
  roles: ["IIM Lucknow MBA '27", "Miebach Consulting", "Ex-Larsen & Toubro", "Mechanical Engineer"],
  location: "Lucknow · Jaipur, India",
  phone: "+91 81715 87973",
  phoneHref: "tel:+918171587973",
  secondaryEmail: "atuldeepyadav@gmail.com",
  medium: "https://medium.com/@atuldeepyadav",
  currently: {
    label: "Currently",
    title: "MBA candidate, IIM Lucknow",
    detail: "Strategy, Operations, IT & HRM · Class of 2027",
  },
};

// Headline numbers for the home page strip.
export const stats = [
  { value: "₹3,000 Cr", label: "of Jal Jeevan Mission water projects executed" },
  { value: "8L+", label: "rural residents served across 6 districts" },
  { value: "₹35 Cr+", label: "in savings from vendor deals & new tech" },
  { value: "28 mo", label: "to promotion, against a 42-month average" },
  { value: "17K+", label: "users on a platform I co-founded" },
];

// What I bring: the three threads that run through the CV.
export const pillars = [
  {
    icon: "bi-diagram-3",
    title: "Operations & supply chain",
    body:
      "Four years running mega water-infrastructure projects at L&T, then supply-chain diagnostics at Miebach. I like messy, physical systems with many moving parts, and I measure progress in handovers, OTIF and cash collected.",
  },
  {
    icon: "bi-compass",
    title: "Strategy & consulting",
    body:
      "Deal analysis, go-to-market roadmaps, AI-adoption studies and national case competitions. I start from the numbers, talk to the people closest to the problem, and turn both into a plan someone can execute on Monday.",
  },
  {
    icon: "bi-cpu",
    title: "Digital & product",
    body:
      "I build the tools I wish existed: a progress-tracker web app and e-sign system adopted across L&T sites, two start-up platforms, and an AI case-prep product. Engineer by training, builder by habit.",
  },
];

export const experience = [
  {
    company: "Miebach Consulting",
    role: "Consulting Intern",
    period: "Apr 2026 – Jun 2026",
    location: "Gurugram",
    summary:
      "Supply-chain consulting engagements across inventory, fulfilment and transportation for large clients.",
    highlights: [
      "Built a Rapid Supply Chain Diagnostic Tool with AI agents that standardises raw ERP extracts and maps them to KPIs, cutting diagnostic time by 20%.",
      "Delivered KPI-mapped diagnostic dashboards for 7 major clients.",
      "Created reusable Power BI templates covering 80+ KPIs across inventory, OTIF and transportation, so future engagements start from a working baseline.",
    ],
    tags: ["Supply chain", "AI agents", "Power BI", "KPI design"],
  },
  {
    company: "Larsen & Toubro",
    role: "Assistant Manager, Operations",
    period: "Aug 2021 – Apr 2025",
    location: "Rajasthan · Water & Effluent Treatment IC",
    summary:
      "Grew from Graduate Engineer Trainee in Dungarpur to Senior Engineer and Assistant Manager in the Jaipur cluster, running operations and digitalisation for rural water-supply projects under the Government of India's Jal Jeevan Mission.",
    progression: [
      { title: "Assistant Manager", period: "Jan 2025 – Apr 2025" },
      { title: "Senior Engineer", period: "Aug 2022 – Jan 2025" },
      { title: "Graduate Engineer Trainee", period: "Aug 2021 – Aug 2022" },
    ],
    groups: [
      {
        title: "Project management",
        points: [
          "Executed operations for mega construction projects worth ₹3,000 Cr; led 10 mega-projects with 90 team members.",
          "Handed over 9 water-supply projects worth ₹2,000 Cr on time, bringing tap water to 8L+ rural residents in 6 districts.",
        ],
      },
      {
        title: "Operations",
        points: [
          "SPOC for a ₹1,000 Cr PHED (Government of India) project: reached 40% progress in 8 months against a 30% average.",
          "Secured the NHAI permit for 22 km of pipeline in 4 months, clearing the critical bottleneck and speeding progress by 20%.",
        ],
      },
      {
        title: "Digital transformation",
        points: [
          "Built an end-to-end Progress Tracker web app: real-time site updates replaced 24-hour-delayed manual DPRs, lifting operations efficiency by 40% and site progress by 20%.",
          "Launched an e-Sign approval workflow that cut approval time by 50% and paper use by 60%, and made remote approvals possible.",
        ],
      },
      {
        title: "Cost & cash",
        points: [
          "Ran strategic reviews with the Cluster Head that cut stuck payments by 45% and accelerated ₹73 Cr of collections.",
          "Saved ₹30 Cr through vendor negotiations and ₹5 Cr+ by adopting new construction technology (precast).",
        ],
      },
      {
        title: "People",
        points: [
          "Delivered 50+ hours of digitalisation sessions to 40 colleagues across 10 projects.",
          "Mentored 2 graduate engineer trainees to independent ownership in 6 months, against a firm average of 11.",
        ],
      },
    ],
    recognition: [
      "Fast-track promotion in 28 months (42-month average)",
      "Top Performer, FY 2022-23 and FY 2023-24",
      "Certified Digital Ambassador of L&T (2023)",
      "Appreciated by the EVP & Head, WET IC for digital solutions",
    ],
    tags: ["Project execution", "Stakeholder management", "Vendor negotiation", "Digitalisation"],
  },
];

export const internships = [
  {
    org: "Innovate Solutions Enterprises",
    role: "Design Lead",
    period: "Jan – Jul 2021 · 6 months",
    points: [
      "Conceptualised an affordable ₹4,500 mini dishwasher, 88% cheaper than standard models, for metro-city households.",
      "Designed 200+ CAD parts, ran 100+ hours of testing and critical CFD for 70°C water flow.",
    ],
  },
  {
    org: "Precision Advanced Systems",
    role: "R&D Intern",
    period: "Dec 2020 – Jun 2021 · 6 months",
    points: [
      "Modelled and programmed the Arduino controller for portable oxygen concentrators that served 150+ COVID-19 patients.",
      "Accelerated assembly with Just-in-Time methods; the product earned ISO 13485:2016 certification.",
      "Implemented Kaizen and TQM, reducing machine breakdowns by 60% and product variation by 30%.",
    ],
  },
  {
    org: "Shrida Udyog",
    role: "R&D Intern",
    period: "Jun – Aug 2020",
    points: ["Worked in the R&D division of a manufacturer of mortise locks and hardware, learning production end to end."],
  },
  {
    org: "IIT Indore",
    role: "Summer Research Intern",
    period: "Jun – Jul 2019",
    points: ["Reviewed research on proton-exchange-membrane fuel cells and CFD for bluff-body flows in the Department of Mechanical Engineering."],
  },
];

export const ventures = [
  {
    name: "EnnJoy",
    role: "Founder",
    period: "Dec 2024 – Mar 2026",
    link: "https://ennjoy.in",
    blurb:
      "An aggregator for the fragmented micro-events ecosystem: tools for hosts, and psychographic matching that connects people to events they'll actually enjoy.",
    points: [
      "Won Pitch Fest 2026 at the IIM Lucknow EIC Pre-Incubation Cohort 5.0, powered by Moonpreneur.",
      "Built the end-to-end platform in React and Bootstrap.",
      "Organised a cricket tournament for 150+ players and raised ₹50K through sponsorships and promotions.",
    ],
  },
  {
    name: "College Canteen",
    role: "Co-founder",
    period: "May 2020 – Sep 2021",
    link: "https://collegecanteen.in",
    blurb:
      "An ed-tech platform that connects students with alumni, opportunities and notes, so juniors can learn from the people who walked the path before them.",
    points: [
      "Scaled to 17K+ users and 333K+ events across 20+ countries.",
      "Led a cross-functional team of 13 across social media, frontend and alumni relations.",
      "Helped 100+ students land jobs and internships; published 40+ alumni success stories read by 1.2K+ users a day.",
    ],
  },
];

export const education = [
  {
    school: "Indian Institute of Management Lucknow",
    degree: "MBA · Strategy, Operations, IT & HRM",
    period: "2025 – 2027",
    result: "81.38%",
    notes: ["Term IV institute rank 60 of 558 (86.46%)", "Admits from 9 IIMs, 4 IITs and MDI"],
  },
  {
    school: "Aligarh Muslim University",
    degree: "B.Tech · Mechanical Engineering",
    period: "2017 – 2021",
    result: "86.75%",
    notes: ["First Division with Honours", "90%+ in each of the last 3 semesters, peaking at 95.79%", "41 A+/A grades in 65 subjects"],
  },
  {
    school: "Aligarh Muslim University",
    degree: "Senior Secondary (PCBM)",
    period: "2016",
    result: "78.20%",
    notes: [],
  },
  {
    school: "Wisdom Public School, Aligarh (CBSE)",
    degree: "Secondary",
    period: "2014",
    result: "8.83 CGPA",
    notes: ["International rank 938, National Science Olympiad"],
  },
];

// At IIM Lucknow, beyond the classroom.
export const atIIML = [
  {
    title: "Research: Human–AI offloading",
    body:
      "Researching cognitive and autonomous offloading to AI in organisations with Dr. Nabila Khan; designed a workplace validation study and surveyed 70+ professionals.",
  },
  {
    title: "Live project: Arka BRENStech",
    body:
      "Mapped AI-adoption opportunities in compressed biogas operations through 12 stakeholder interviews, targeting 10% productivity gains, and built the go-to-market roadmap.",
  },
  {
    title: "Mentorship",
    body: "Mentor for the 2026 placement season: CV reviews and mock interviews for juniors.",
  },
];

export const competitions = [
  { title: "Pitch Fest 2026 — Winner", org: "IIML EIC × Moonpreneur", detail: "With EnnJoy, at Pre-Incubation Cohort 5.0" },
  { title: "Inflection Point 6.0 — 2nd Runner-up", org: "BizTech PM Club, IIM Lucknow", detail: "Product case competition" },
  { title: "CASEino — National Semi-finalist", org: "Grant Thornton Bharat", detail: "Among 600+ teams and 2,400+ participants" },
  { title: "Young Turks S4 — Top 5%", org: "MakeMyTrip", detail: "115 of 2,300+ teams with 'TripBoard'" },
  { title: "IIT Bombay Ideathon — AIR 3", org: "Indian Road Safety Campaign × Abhyuday", detail: "Smart street-light system to prevent fog collisions" },
  { title: "Techniche — Top 25", org: "IIT Guwahati", detail: "Praised by NASA & ISRO scientists; featured in Dainik Jagran" },
  { title: "RoboCalypse — AIR 3", org: "IIT Guwahati", detail: "Mechanical design head" },
  { title: "ABU Robocon 2020 — AIR 22 of 105", org: "Asia's largest robotics contest", detail: "Team captain, directing a team of 22" },
  { title: "IICDC 2019 — Quarter-finalist", org: "Texas Instruments", detail: "Among 18K teams and 75K students" },
];

export const leadership = [
  {
    role: "Coordinator, AMU Roboclub",
    period: "2018 – 2021",
    detail:
      "Led a team of 19 that ran 50+ robotics workshops and alumni meets for 1,000+ students, raised ₹4L+ through sponsorships and registrations, and mentored 400+ students in robot design.",
  },
  {
    role: "CSR Coordinator, L&T Rajasthan",
    period: "2022 – 2025",
    detail:
      "Planted 3L+ saplings across 10 project sites with 80+ volunteers, and supported rural and blind government schools with 25 kW of solar panels, restoration work and 10K+ desks.",
  },
  {
    role: "Students' Member, MHRD's Institution's Innovation Council",
    period: "AMU",
    detail: "Organised 20 science and robotics events, engaging 2,000+ school and undergraduate students.",
  },
  {
    role: "Co-Web Coordinator, ASCE AMU · Technical POC, Zarf'18",
    period: "AMU",
    detail: "Ran the student chapter's web presence and the technical side of the cultural festival.",
  },
];

export const robotics = {
  summary: "Raised ₹6L+ in funding across 8 robotics projects at AMU.",
  points: [
    "Best Final Year Project in the department among 45: an all-terrain robot with origami-based solar panels, awarded ₹1 lakh in funding and an A+.",
    "ABU Robocon 2020: raised ₹2L+ from sponsors and alumni, top-scored in all 3 rounds, built with sustainable components.",
  ],
};

export const beyondWork = [
  { icon: "bi-dribbble", title: "Football", detail: "6× state-level goalkeeper (U-16, U-19, Open); Gold at IIM Ahmedabad's Sangharsh '26." },
  { icon: "bi-trophy", title: "Racket sports", detail: "Table Tennis silver (2nd of 104) and Squash bronze at IIM Lucknow Foundation Day." },
  { icon: "bi-grid-3x3", title: "Chess", detail: "Won the L&T cluster tournament among 60+ players — 'Grandmaster' at work, 1700-rated online." },
  { icon: "bi-music-note-beamed", title: "Music", detail: "Regional group-singing winner (2009)." },
  { icon: "bi-heart-pulse", title: "Community", detail: "Blood-donation drive for 30 donors (2023), disaster-management camp training 100+ people (2017), logistics for 10K+ attendees at AMU's bicentenary NRSC (2017)." },
];

export const skills = [
  { group: "Operations", items: ["Project execution", "Supply-chain diagnostics", "Lean / Kaizen / TQM", "Just-in-Time", "Vendor negotiation"] },
  { group: "Strategy", items: ["Market sizing & GTM", "M&A analysis", "Stakeholder interviews", "Case problem-solving"] },
  { group: "Data & digital", items: ["Power BI", "Excel", "Plotly.js", "Prompt engineering", "AI agents", "Data analysis"] },
  { group: "Build", items: ["React", "PostgreSQL", "Supabase", "Arduino", "SolidWorks (CSWP)", "CFD"] },
];

export const certifications = [
  "Certified SolidWorks Professional — Mechanical Design (Dassault Systèmes, 2019)",
  "Digital Ambassador of L&T (Academy of Digital Transformation, 2023)",
];

export const languages = ["Hindi (native)", "English (professional)", "German (elementary)"];
