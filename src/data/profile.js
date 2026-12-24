/* ═══════════════════════════════════════════════════════════════
   SIRF YE FILE EDIT KARO — poori site isi se update hoti hai.

   TODO wali cheezein apni real values se replace kar do.
   ═══════════════════════════════════════════════════════════════ */

export const PROFILE = {
  name: "Mahak",
  fullName: "Mahak",
  photo: "/mahak-hero.png", // hero section ki image — badalni ho to yahan path change karo

  // ── Hero (locked copy) ──
  kicker: "MAHAK • WEB DEVELOPER",
  headline: "Building Digital Experiences That Make an Impact.",
  roleLine: "Web Developer | Software Solutions & Business Growth",
  intro:
    "I build clean, responsive and user-friendly websites that help businesses establish a strong digital presence. Alongside my development journey, I run Okiiee as a Business Partner — connecting businesses with practical technology solutions.",

  email: "mahakmimi01@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahak-webdev/",
  github: "https://github.com/Mahak-012",
  instagram: "https://www.instagram.com/mahak_codes22",
};

/* ── About (locked copy) ── */
export const ABOUT = {
  kicker: "A LITTLE ABOUT ME",
  title: "I Build for the Web. I Think Beyond the Code.",
  lead: "I'm Mahak — Web Developer & Technology Enthusiast.",
  company: {
    name: "Okiiee",
    role: "Business & Growth Partner",
    logo: "/okiiee-logo.png",
    desc: "I run Okiiee — a software company helping businesses grow with practical technology solutions and clean digital experiences.",
  },
  paragraphs: [
    "I'm a Web Developer from Lahore, Pakistan, passionate about building clean, responsive and user-friendly digital experiences.",
    "My journey started with frontend development, where I learned to turn designs and ideas into functional websites using HTML, CSS, Tailwind CSS and JavaScript. I'm continuously expanding my skills in React, Next.js and modern web technologies.",
    "Alongside my development journey, I run Okiiee as a Business Partner — leading the company's growth, marketing and client communication, and connecting businesses with practical software solutions.",
    "Working across both technology and business has helped me understand that good digital products aren't just about how they look — they're about solving real problems.",
    "I'm always learning, building and looking for opportunities to create meaningful digital experiences.",
  ],
  focusedLabel: "Currently focused on",
  focused: ["Web Development", "MERN Stack", "Next.js", "Business Technology"],
  cards: [
    {
      title: "Web Development",
      desc: "Responsive, clean and user-friendly interfaces.",
    },
    {
      title: "Business Growth",
      desc: "Running marketing, communication and client relationships at Okiiee.",
    },
    {
      title: "Continuous Learning",
      desc: "Exploring modern technologies and better solutions.",
    },
  ],
};

/* ── Skills (sirf confident wali — icon + ek line note) ── */
export const SKILLS = [
  { name: "HTML", note: "Semantic, clean page structure", group: "Structure" },
  { name: "CSS", note: "Styling & responsive layouts", group: "Styling" },
  { name: "Tailwind CSS", note: "Utility-first, fast styling", group: "Styling" },
  { name: "JavaScript", note: "Interactive, dynamic behaviour", group: "Logic" },
  { name: "React", note: "Component-based user interfaces", group: "Framework" },
  { name: "Next.js", note: "Modern React framework", group: "Framework" },
];

/* ── Featured Projects (4 live sites + GitHub repos) ── */
export const PROJECTS = [
  {
    id: "mahakcouture",
    name: "MAHAKCOUTURE",
    tag: "E-commerce",
    tech: "Fashion storefront · React · Tailwind CSS",
    url: "https://e-commerce-app-eta-dun.vercel.app",
    domain: "e-commerce-app-eta-dun.vercel.app",
    repo: "https://github.com/Mahak-012/e-commerce-app",
    screen: "/screens/mahakcouture.jpg",
  },
  {
    id: "brightsmile",
    name: "BrightSmile Dental Clinic",
    tag: "Healthcare",
    tech: "Clinic website · Responsive design",
    url: "https://dental-clinic-seven-iota.vercel.app",
    domain: "dental-clinic-seven-iota.vercel.app",
    repo: "https://github.com/Mahak-012/dental-clinic",
    screen: "/screens/brightsmile.jpg",
  },
  {
    id: "techstem",
    name: "TechStem Technologies",
    tag: "Education",
    tech: "Institute website · React · Responsive UI",
    url: "https://techstem-technologies.vercel.app",
    domain: "techstem-technologies.vercel.app",
    repo: "https://github.com/Mahak-012/Techstem-Technologies",
    screen: "/screens/techstem.jpg",
  },
  {
    id: "veylora",
    name: "Veylora — Fine Dining",
    tag: "Restaurant",
    tech: "Fine dining website · React · Responsive UI",
    url: "https://veylora-the-fine-dining.vercel.app",
    domain: "veylora-the-fine-dining.vercel.app",
    repo: "https://github.com/Mahak-012/Veylora-the-fine-dining",
    screen: "/screens/veylora.jpg",
  },
];

/* ── Experience (4 entries — Okiiee featured) ── */
export const EXPERIENCE = [
  {
    role: "Business & Growth Partner",
    org: "Okiiee",
    logo: "/okiiee-logo.png",
    featured: true,
    period: "November 2026 – Present",
    points: [
      "Running business development and lead generation end-to-end.",
      "Shaping Okiiee's marketing and social media strategy.",
      "Owning client communication and long-term relationships.",
      "Driving the growth of Okiiee's software and digital solutions.",
    ],
  },
  {
    role: "Freelance Web Developer",
    org: "",
    period: "1+ Year · Independent",
    points: [
      "Developing responsive websites for clients.",
      "Figma to Code and frontend development.",
      "Building business and e-commerce websites.",
      "Website deployment and project delivery.",
    ],
  },
  {
    role: "Web Development Instructor",
    org: "",
    period: "Independent Teaching",
    points: [
      "Teaching HTML and CSS fundamentals.",
      "Teaching responsive web design with Tailwind CSS.",
      "Guiding beginners through practical projects.",
      "Helping students understand frontend development.",
    ],
  },
  {
    role: "Personal Branding & Digital Presence",
    org: "",
    period: "Independent · Freelancer",
    points: [
      "Building and managing a professional online presence.",
      "Creating content for LinkedIn and Instagram.",
      "Showcasing development projects and technical skills.",
      "Developing a personal portfolio and professional identity.",
    ],
  },
];
