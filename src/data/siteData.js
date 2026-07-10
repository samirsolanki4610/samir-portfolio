// ---------------------------------------------------------------
// SITE DATA
// All the text/content for the portfolio lives here, separate from
// the components that display it. This means you can update your
// name, bio, projects, etc. WITHOUT touching any component code.
// ---------------------------------------------------------------

export const personalInfo = {
  name: 'Samir Solanki',
  role: 'Full-Stack Web Developer',
  tagline:
    'I build modern, responsive web applications with a focus on clean design, performance, and user experience.I am passionate about creating practical solutions and continuously growing as a full-stack developer.',
  location: 'Ahmedabad, Gujarat, India',
  availability: 'Open to learning & collaborating',
  email: 'samirsolanki4610@gmail.com',
  phone: '+91 87583 88424',
  // Only include links you actually have — an empty/missing value
  // hides that icon instead of pointing nowhere.
  socials: {
    linkedin: 'https://www.linkedin.com/in/samirsolanki4610',
    github: 'https://github.com/samirsolanki4610'
  },
};

export const aboutText = {
  paragraphs: [
    "I'm an IT student at L.D. College of Engineering with a passion for building modern web applications and continuously growing as a software developer.",
  
    "I enjoy turning ideas into real-world applications that are clean, intuitive, and easy to use. Every project gives me an opportunity to improve my problem-solving skills, write better code, and gain a deeper understanding of software engineering.",

    "I believe the best way to learn is by building. Whether I'm exploring new technologies, improving an existing project, or understanding development best practices, I'm always looking for ways to grow both technically and professionally.",

    "Outside of coding, I enjoy playing cricket, staying active through fitness, and connecting with other developers. I'm always open to learning, collaborating, and contributing to meaningful projects."
  ],
};

// Skills grouped by category, pulled directly from the resume's
// technical skills list. Levels are self-assessed familiarity, not
// a formal/verified rating.
export const skillGroups = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML' },
      { name: 'CSS'},
      { name: 'JavaScript'},
      { name: 'React'},
      { name: 'Tailwind CSS'},
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Python'},
      { name: 'FastAPI'},
      { name: 'MySQL' },
      { name: 'Rest APIs' },
      { name: 'SQLite'},
    ],
  },
  {
    category: 'Developer Tools',
    skills: [
      { name: 'Git'},
      { name: 'GitHub'},
      { name: 'VS Code' },
      { name: 'Postman' },
      { name: 'Vercel'},
    ],
  },
  {
    category: 'AI Tools',
    skills: [
      { name: 'ChatGPT' },
      { name: 'Emergent AI' },
      { name: 'Claude' },
      { name: 'Gemini' },
      { name: 'Canva' },
    ],
  },
];

// No completed projects yet — Projects.jsx renders elegant
// "Coming Soon" placeholders instead of fake work. Add real
// projects here later using the same shape as a normal project.
export const projects = [];

export const comingSoonNote =
  "I'm currently building real-world React projects. They will be added here soon.";

// Education timeline, most recent first — this stands in for a
// work-experience section since there isn't one yet.
export const education = [
  {
    id: 1,
    role: 'Bachelor of Engineering, Information Technology',
    company: 'L.D. College of Engineering',
    period: '2024 — 2028',
    description:
      "Currently pursuing my B.E. with a focus on full-stack web development, backend fundamentals, and Data Structures & Algorithms.",
  },
  {
    id: 2,
    role: 'Higher Secondary Education',
    company: 'Sahajanand School, Bapa Sitaram Chowk, Ahmedabad',
    period: '2023 — 2024',
    description: 'Completed higher secondary education before starting my engineering degree.',
  },
];
