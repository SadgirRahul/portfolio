// All of the portfolio's text lives in this file.
// Edit it here and every section of the site updates.

export const profile = {
  name: 'Rahul Sadgir',
  fullName: 'Rahul Balasaheb Sadgir',
  role: 'Full Stack & AI Developer',
  tagline:
    'I build end-to-end web applications with React, Node.js and Python, and put LLMs and computer vision to work inside them.',
  location: 'Pune, India',
  email: 'rahulsadgir31@gmail.com',
  status: 'Open to SDE internships',
  // Resume on Google Drive (shared as "Anyone with the link"). To update it,
  // replace the file in Drive with "Manage versions" so the link stays the same.
  // `resume` opens it in Drive's viewer; `resumeDownload` downloads the PDF.
  resume: 'https://drive.google.com/file/d/1R9xbo31zdWJH1wx3O_lmfXGnK9j7ImwN/view',
  resumeDownload: 'https://drive.google.com/uc?export=download&id=1R9xbo31zdWJH1wx3O_lmfXGnK9j7ImwN',
  links: {
    github: 'https://github.com/SadgirRahul',
    linkedin: 'https://www.linkedin.com/in/rahul-sadgir-987777329',
    leetcode: 'https://leetcode.com/u/Rahul_Sadgir/',
  },
};

export const about = {
  paragraphs: [
    "I'm a final-year B.Tech student at Vishwakarma Institute of Technology, Pune, and I came into engineering through a Diploma in Computer Technology. I enjoy building complete products: the interface people use, the APIs behind it, the database, and the AI pieces in between.",
    'My biggest project, Smart SDLC, takes a software project from a requirements document all the way to deployment readiness, with AI helping at every phase. I like work where clean architecture and practical AI meet.',
  ],
  facts: [
    { label: 'Based in', value: 'Pune, India' },
    { label: 'Studying', value: 'B.Tech E&TC, VIT Pune (2027)' },
    { label: 'CGPA', value: '8.29 / 10' },
    { label: 'Speaks', value: 'English, Hindi, Marathi' },
  ],
};

export const skills = [
  {
    title: 'Frontend',
    icon: 'Layers',
    items: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    title: 'Backend',
    icon: 'Server',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'AI & ML',
    icon: 'Brain',
    items: ['LLM integration', 'Gemini API', 'OpenRouter', 'Prompt engineering', 'YOLOv11', 'OpenCV'],
  },
  {
    title: 'Databases',
    icon: 'Database',
    items: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Languages',
    icon: 'Braces',
    items: ['JavaScript', 'Python', 'Java', 'C/C++'],
  },
  {
    title: 'Tools & DevOps',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'VS Code'],
  },
];

export const projects = [
  {
    id: 'smart-sdlc',
    title: 'Smart SDLC',
    subtitle: 'AI-powered software development lifecycle platform',
    featured: true,
    visual: 'sdlc',
    // To use a screenshot instead of the drawn visual, put the file in public/
    // and set image: '/smart-sdlc.png'
    image: null,
    // Short silent preview on the card (files in public/demos). It replaces the
    // drawn visual; remove this block to go back to it.
    video: {
      mp4: '/demos/smart-sdlc-preview.mp4',
      webm: '/demos/smart-sdlc-preview.webm',
      poster: '/demos/smart-sdlc-poster.jpg',
      alt: 'Screen recording of Smart SDLC taking one project idea through all six phases',
      caption: 'One project idea taken through all six phases, with code review and tests on a real GitHub repo. AI waits are sped up.',
    },
    description:
      'Takes a software project from a requirements document to deployment readiness. Six linked phases (requirements, design, development, testing, deployment and maintenance) each build on the approved output of the phase before, and every artefact traces back to a requirement ID.',
    highlights: [
      'Generates structured requirements from PDF and DOCX uploads with LLMs, scores their quality, and finds duplicates by meaning using embeddings and an AI judge.',
      'Produces system designs with auto-generated Mermaid architecture diagrams.',
      'A Python FastAPI service runs Semgrep, ESLint, Pylint, Bandit and Radon on a linked GitHub repository and maps the code back to requirements.',
      'Generates tests and runs them through GitHub Actions, checks deployment readiness, and triages maintenance issues.',
      'Exports the SRS, SDD, test report and traceability matrix; the whole stack runs with Docker Compose.',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Python', 'FastAPI', 'Gemini API', 'GitHub Actions', 'Docker'],
    github: 'https://github.com/SadgirRahul/SDLC',
    // Add a YouTube or Loom link here once you record a demo video.
    demo: null,
  },
  {
    id: 'roadraksha',
    title: 'RoadRaksha',
    subtitle: 'Real-time road damage detection',
    featured: false,
    visual: 'road',
    image: null,
    description:
      'Detects potholes, cracks and surface damage in road images and video with a YOLOv11 model, and shows the flagged damage on an interactive dashboard.',
    highlights: [
      'YOLOv11 detection model served through a FastAPI backend.',
      'OpenCV processes images and video frames and draws bounding boxes around detected damage.',
      'Next.js dashboard for reviewing flagged damage at a glance.',
    ],
    tech: ['Python', 'YOLOv11', 'OpenCV', 'FastAPI', 'Next.js'],
    github: 'https://github.com/SadgirRahul/RoadRaksha',
    demo: null,
  },
];

export const experience = [
  {
    role: 'Web Development Intern',
    company: 'NP IT Solutions',
    period: 'Jun 2023 – Jul 2023',
    summary: 'Completed a 7-week training in web design and development.',
    certificate: 'https://drive.google.com/file/d/1p6pttIxYsoUm004KrDwvV9mRtPZCIPbZ/view?usp=drivesdk',
  },
];

export const certificates = [
  {
    title: 'IBM Full Stack Software Developer Professional Certificate',
    issuer: 'IBM · Coursera',
    link: 'https://drive.google.com/file/d/15yLzSJT54d1sAOceMY3vHENS2si5Kh5D/view',
  },
  {
    title: 'IBM Basics of Software Development',
    issuer: 'SDLC, version control, agile practices',
    link: 'https://drive.google.com/file/d/1atxThCMIxoFw4rNSDtjGuXkIXKGBIaa0/view?usp=drive_link',
  },
  {
    title: 'Generative AI Fundamentals',
    issuer: 'LLM concepts, prompt engineering, AI-powered apps',
    link: 'https://drive.google.com/file/d/1I4-ykudJAxBaYCfg5siQKBxFq6s24_uD/view?usp=drive_link',
  },
  {
    title: 'Frontend Engineering',
    issuer: 'Frontend architecture, responsive design, components',
    link: 'https://drive.google.com/file/d/1D9JgJctqMNfT4u0gFhVGNPxnixYs0K2b/view?usp=drive_link',
  },
  {
    title: 'Backend Engineering',
    issuer: 'Server-side development, REST APIs, databases',
    link: 'https://drive.google.com/file/d/1T-Zk5eT24263Hdbmob37Mzd4R5au9mkH/view?usp=drive_link',
  },
  {
    title: 'NCC Leader',
    issuer: 'National Cadet Corps',
    link: 'https://drive.google.com/file/d/1MzxiLed47Iw9mKXLE1vYVzWFM9teG3ko/view?usp=drivesdk',
  },
];

export const education = [
  {
    degree: 'B.Tech, Electronics & Telecommunications',
    school: 'Vishwakarma Institute of Technology, Pune',
    period: 'Sep 2024 – 2027',
    score: 'CGPA 8.29 / 10',
  },
  {
    degree: 'Diploma in Computer Technology',
    school: 'Amrutvahini Polytechnic, Sangamner',
    period: 'Sep 2021 – May 2024',
    score: '80.97%',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
