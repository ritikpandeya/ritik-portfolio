// ============================================================
// CENTRAL CONTENT FILE — edit this file to update the website.
// ============================================================

export const personal = {
  name: 'Ritik Pandey',
  location: 'Greater Noida, Uttar Pradesh, India',
  phone: '+91-7380445658',
  email: 'ritikpandeya32@gmail.com',
  heroLabel: 'COMPUTER SCIENCE ENGINEERING · AI & ML',
  heroHeading: 'Building useful digital experiences through code.',
  heroText:
    "I'm Ritik Pandey, a Computer Science Engineering student interested in full-stack development, backend engineering, and practical AI applications.",
  availability: 'Open to internships and entry-level opportunities.',
  footerTagline: 'Designed and built with care.',
}

export const social = {
  github: 'https://github.com/ritikpandeya',
  linkedin: 'https://www.linkedin.com/in/ritik-pandey-408946299/',
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  heading: 'A little about me.',
  paragraphs: [
    'I\u2019m pursuing a B.Tech in Computer Science Engineering with a specialisation in Artificial Intelligence and Machine Learning at IILM University, Greater Noida.',
    'I enjoy turning ideas into practical applications, exploring web technologies, and learning how software systems work behind the scenes.',
    'My interests include full-stack development, backend engineering, databases, and applying AI to real-world problems. I am continuously improving my programming and problem-solving skills through hands-on projects and structured learning.',
  ],
  looking:
    'Currently looking for: internships and entry-level roles in software development, full-stack development, backend development, Graduate Engineer Trainee programmes, QA/testing, and AI application development.',
}

// To add a project, copy one block. Set `featured: true` for the large flagship layout.
// `live` is optional — leave it out if there is no public demo.
export const projects = [
  {
    id: 'smartspend-ai',
    name: 'SmartSpend AI',
    badge: 'Flagship project',
    featured: true,
    description:
      'SmartSpend AI is a personal expense tracking application designed to help users manage transactions, monitor budgets, understand spending patterns, and review their financial activity.',
    stack: ['React', 'Vite', 'Node.js', 'Express.js', 'SQLite', 'JavaScript'],
    features: [
      'Dashboard with financial summaries',
      'Income and expense tracking',
      'Transaction management',
      'Budget management',
      'Reports and spending insights (rule-based)',
      'Gmail-related transaction import functionality',
    ],
    github: 'https://github.com/ritikpandeya/smartspend-ai',
  },
  {
    id: 'ecommerce-store',
    name: 'E-Commerce Store',
    description:
      'A full-stack e-commerce application with product browsing, cart management, user authentication, and an order checkout flow.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'SQLite', 'JWT', 'bcrypt'],
    features: [
      'Product listing and product details',
      'Add, remove, and update cart quantities',
      'Automatic cart totals',
      'Checkout and order flow',
      'User registration and login',
      'JWT-based authentication',
      'Password hashing using bcrypt',
      'Protected backend routes',
    ],
    github: 'https://github.com/ritikpandeya/ecommerce-store',
  },
  {
    id: 'focusflow',
    name: 'FocusFlow',
    description:
      'A study and productivity web application built around the Pomodoro technique to help users organise tasks and maintain focused study sessions.',
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    features: [
      '25-minute focus timer',
      '5-minute break timer',
      'Circular countdown',
      'Session counter',
      'Task management',
      'LocalStorage persistence',
      'Dark/light theme',
      'Audio alerts',
      'Motivational quotes',
      'Responsive design',
    ],
    github: 'https://github.com/ritikpandeya/FocusFlow',
    live: 'https://studyfocusflow.netlify.app/',
  },
  {
    id: 'iilm-unibot',
    name: 'IILM UniBot',
    description:
      'A university FAQ chatbot developed to help prospective students find information about IILM University, Greater Noida. It is a keyword-matching FAQ bot, not an LLM or machine-learning model.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Answers queries about admissions',
      'Course and fee information',
      'Scholarships',
      'Hostel facilities',
      'Placement information',
      'Quick-select FAQ buttons',
      'Keyword-matching response logic',
      'Fallback responses',
      'Responsive chat interface',
    ],
    github: 'https://github.com/ritikpandeya/IILMCHATBOT-',
    live: 'https://iilmunibot.netlify.app/',
  },
]

// Beginner-level skills are marked in the item text itself.
export const skills = [
  { category: 'Programming Languages', items: ['JavaScript', 'Java (Basics; currently learning DSA)', 'Python (Basics)', 'C (Basics)', 'SQL'] },
  { category: 'Frontend', items: ['HTML5', 'CSS3', 'React'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'Flask'] },
  { category: 'Databases', items: ['SQLite', 'MySQL'] },
  { category: 'AI / ML', items: ['NumPy', 'Pandas', 'Scikit-learn', 'Natural Language Processing (NLP)'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Visual Studio Code'] },
]

// Put PDF files in /public/certificates and reference them as '/certificates/<filename>.pdf'.
export const certifications = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    meta: ['Issued 12 September 2025'],
    link: {
      label: 'Verify Credential',
      href: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=8BCEEEA9D1C3C4368A08AC16E10AE1AF43DC2DAFFF151973AE49DC89ED84E5CA',
      external: true,
    },
  },
  {
    title: 'Social Networks',
    issuer: 'NPTEL',
    meta: ['July–October 2026', '12-week course', 'Recommended credits: 4', 'Indian Institute of Technology Ropar'],
    link: { label: 'View Certificate', href: '/certificates/social-networks.pdf' },
  },
  {
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    meta: ['July–October 2026', '12-week course', 'Recommended credits: 4', 'International Institute of Information Technology Hyderabad'],
    link: { label: 'View Certificate', href: '/certificates/privacy-and-security-online-social-media.pdf' },
  },
]

export const education = {
  school: 'IILM University, Greater Noida',
  degree: 'B.Tech – Computer Science Engineering',
  specialisation: 'Specialisation: Artificial Intelligence and Machine Learning',
  period: 'August 2023 – May 2027 (Expected)',
  coursework: [
    'Data Structures',
    'Algorithm Analysis',
    'Database Management Systems',
    'Artificial Intelligence',
    'Operating Systems',
    'Computer Architecture',
  ],
}

export const contact = {
  heading: 'Have an opportunity or an interesting idea? Let\u2019s connect.',
}
