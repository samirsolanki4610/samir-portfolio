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
  },
};

export const aboutText = {
  intro:
    "I'm an IT student at L.D. College of Engineering with a strong interest in full-stack web development.",
  paragraphs: [
    "I enjoy building responsive, user-friendly, and modern web applications while continuously improving my problem-solving skills through Data Structures and Algorithms.",
    "My current technical toolkit includes HTML, CSS, Tailwind CSS, JavaScript, React, Python, FastAPI, MySQL, Git, and GitHub. I'm currently focused on strengthening my backend development skills and growing as a software developer.",
    "I'm always open to learning, collaborating, and connecting with other developers and professionals.",
  ],
};

// Honest, non-fabricated highlights — dates and counts come directly
// from the resume rather than invented client/project numbers.
export const aboutStats = [
  { value: 2024, suffix: '', label: 'Started my B.E.' },
  { value: 2028, suffix: '', label: 'Expected graduation' },
  { value: 10, suffix: '', label: 'Technologies I use' },
  { value: 3, suffix: 'rd', label: 'Year IT student' },
];

// Skills grouped by category, pulled directly from the resume's
// technical skills list. Levels are self-assessed familiarity, not
// a formal/verified rating.
export const skillGroups = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML & CSS', level: 85 },
      { name: 'JavaScript', level: 75 },
      { name: 'React', level: 70 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'FastAPI', level: 75 },
      { name: 'MySQL', level: 80 },
    ],
  },
  {
    category: 'Tools & Practice',
    skills: [
      { name: 'Git', level: 78 },
      { name: 'GitHub', level: 80 },
      { name: 'Problem Solving (DSA)', level: 70 },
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
