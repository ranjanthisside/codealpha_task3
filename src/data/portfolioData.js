export const PROFILE = {
  name: 'Prabhakar Ranjan',
  firstName: 'Prabhakar',
  greetingTitle: "Hii, I'm Prabhakar",
  greetingSubtitle:
    'Full-Stack Software Developer experienced in building scalable backend services with Java, Spring Boot & Kafka and modern web applications with React.js, Node.js, AWS, MySQL & MongoDB.',
  role: 'Full-Stack Software Developer',
  avatar: '/assets/profile.jpg',
  location: 'Haldia, West Bengal, India',
  email: 'ranjanprabhakar204@gmail.com',
  openForOpportunities: 'Yes',
  bio: "I'm a B.Tech. undergraduate at Haldia Institute of Technology who loves turning complex problems into reliable, clean, and user-friendly software.",
  socials: {
    github: 'https://github.com/ranjanthisside',
    linkedin: 'https://www.linkedin.com/in/prabhakarranjan2004/',
    leetcode: 'https://leetcode.com/u/prabhakarranjan2004/',
    email: 'mailto:ranjanprabhakar204@gmail.com',
  },
};

export const NAV_LINKS = [
  { id: 'skills', label: 'Skills' },
  { id: 'proficiency', label: 'Proficiency' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact Me' },
];

export const WHAT_I_DO = {
  title: 'What I do',
  subtitle: 'FULL-STACK DEVELOPER FOCUSED ON SCALABLE BACKENDS & CLEAN INTERFACES',
  bullets: [
    'Develop responsive, interactive frontend interfaces using React.js and modern JavaScript.',
    'Design reliable REST APIs and event-driven services with Java, Spring Boot, Kafka, Node.js & Express.js.',
    'Manage relational & NoSQL data with MySQL and MongoDB, collaborating via Git/GitHub and deploying on AWS.',
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'Java', iconKey: 'java', color: '#f89820' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#f7df1e' },
      { name: 'C', iconKey: 'c', color: '#659ad2' },
      { name: 'Node.js', iconKey: 'nodejs', color: '#68a063' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    items: [
      { name: 'Spring Boot', iconKey: 'springboot', color: '#6db33f' },
      { name: 'Kafka', iconKey: 'kafka', color: '#f1f5f9' },
      { name: 'React.js', iconKey: 'react', color: '#61dafb' },
      { name: 'Express.js', iconKey: 'express', color: '#d1d5db' },
    ],
  },
  {
    id: 'technologies',
    title: 'Technologies',
    items: [
      { name: 'Git', iconKey: 'git', color: '#f05032' },
      { name: 'GitHub', iconKey: 'github', color: '#f8fafc' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    items: [{ name: 'AWS', iconKey: 'aws', color: '#ff9900' }],
  },
  {
    id: 'database',
    title: 'Database',
    items: [
      { name: 'MySQL', iconKey: 'mysql', color: '#4479a1' },
      { name: 'MongoDB', iconKey: 'mongodb', color: '#47a248' },
    ],
  },
];

export const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.items);

export const PROFICIENCY = [
  { stack: 'Backend (Java, Spring Boot, Kafka, Node.js)', percentage: 85, tone: 'red' },
  { stack: 'Frontend (React.js, JavaScript, Responsive UI)', percentage: 88, tone: 'navy' },
  { stack: 'Databases (MySQL & MongoDB)', percentage: 80, tone: 'red' },
  { stack: 'Programming & Problem Solving (Java, C, JS)', percentage: 82, tone: 'navy' },
  { stack: 'Cloud & Version Control (AWS, Git, GitHub)', percentage: 75, tone: 'red' },
];

export const EDUCATION = [
  {
    id: 'hit',
    initials: 'HIT',
    logo: '/assets/hit-logo.png',
    institution: 'Haldia Institute of Technology',
    degree: 'B.Tech. in Electrical Engineering',
    duration: 'Undergraduate',
    location: 'Haldia, West Bengal, India',
    description:
      'Building a strong engineering and analytical foundation while actively specializing in full-stack software development, backend architectures, and data structures.',
    accent: 'red',
  },
  {
    id: 'jnv',
    initials: 'JNV',
    logo: '/assets/jnv-logo.png',
    institution: 'J.N.V. Dhanbad',
    degree: 'Senior Secondary Education',
    duration: 'Completed',
    location: 'Dhanbad, Jharkhand, India',
    description:
      'Completed senior secondary schooling at Jawahar Navodaya Vidyalaya with PCM (Physics, Chemistry, Mathematics) as primary subjects.',
    accent: 'navy',
  },
];

export const EXPERIENCE = [
  {
    id: 'codealpha',
    role: 'Web Development Intern',
    company: 'CodeAlpha',
    date: 'Internship · Remote',
    banner: 'red',
    initials: 'CA',
    description:
      'Designed and delivered multiple responsive web applications focusing on clean layouts, interactive JavaScript, and user experience.',
    bullets: [
      'Built an interactive Music Player with shuffle, loop, seek scrubbing, and playlist controls.',
      'Delivered a Responsive Image Gallery and Basic Calculator deployed live on GitHub Pages.',
    ],
  },
  {
    id: 'fullstack-projects',
    role: 'Full-Stack Project Developer',
    company: 'Independent Builds',
    date: 'Ongoing · MERN & Java',
    banner: 'navy',
    initials: 'PR',
    description:
      'Architecting end-to-end full-stack applications integrating authenticated REST APIs, databases, and cloud deployments.',
    bullets: [
      'Shipped a Notes App with Authentication using React.js, Node.js, Express.js, and MongoDB.',
      'Exploring microservices, event streaming with Kafka, Spring Boot, and AWS deployments.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'notes-app',
    title: 'Notes App with Authentication',
    category: 'Full-Stack',
    featured: true,
    image: '/assets/notes-app.png',
    summary:
      'A full-stack note-keeping web application with secure signup/login authentication letting users create, organize, and persist notes online.',
    highlights: [
      'Protected user signup and login authentication flows',
      'REST API backend built with Node.js, Express.js, and MongoDB',
      'Clean React.js frontend deployed live on Vercel',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://note-keeping-web-app.vercel.app/signup',
    repoUrl: 'https://github.com/ranjanthisside/Note-Keeping-Web-app',
  },
  {
    id: 'music-player',
    title: 'Interactive Music Player',
    category: 'Frontend',
    featured: true,
    image: '/assets/music-player.png',
    summary:
      'An interactive browser music player featuring playlist switching, real-time audio scrubbing, volume control, shuffle, and loop modes.',
    highlights: [
      'Live seek bar with elapsed and total track duration readout',
      'Shuffle, previous/next, and repeat playback controls',
      'Dedicated volume slider and clean responsive card interface',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://ranjanthisside.github.io/codealpha_task4/',
    repoUrl: 'https://github.com/ranjanthisside/codealpha_task4',
  },
  {
    id: 'image-gallery',
    title: 'Responsive Image Gallery',
    category: 'Frontend',
    featured: false,
    image: '/assets/image-gallery.png',
    summary:
      'A modern responsive image gallery built with fluid grid layouts, smooth hover states, and clean viewing across desktop and mobile screens.',
    highlights: [
      'Adaptive responsive grid for desktop, tablet, and mobile',
      'Clean visual presentation with smooth hover feedback',
      'Zero-dependency frontend hosted on GitHub Pages',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://ranjanthisside.github.io/codealpha_task1/',
    repoUrl: 'https://github.com/ranjanthisside/codealpha_task1',
  },
  {
    id: 'calculator',
    title: 'Basic Calculator',
    category: 'Frontend',
    featured: false,
    image: '/assets/calculator.png',
    summary:
      'A crisp, intuitive web calculator supporting standard arithmetic, percentages, backspace editing, clear reset, and instant display updates.',
    highlights: [
      'Instant arithmetic and percentage calculations',
      'Clear color hierarchy separating actions, operators, and digits',
      'Responsive grid keypad built for mouse and touch input',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://ranjanthisside.github.io/codealpha_task2/',
    repoUrl: 'https://github.com/ranjanthisside/codealpha_task2',
  },
];
