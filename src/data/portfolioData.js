import profilePhoto from '@/assets/dhivya-profile.jpeg'

export const RESUME_URL = '/Dhivya_Resume.pdf'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_DATA = {
  introLabel: "HELLO, I'M",
  name: 'Dhivya',
  headline: 'Data Science Student | Aspiring Data Scientist',
  introduction:
    "I'm an Integrated M.Sc. Data Science student passionate about transforming data into meaningful insights and building practical technology solutions.",
  supportingText:
    'Exploring the intersection of data, technology and problem-solving through academic projects and hands-on development.',
  primaryCta: {
    label: 'Explore My Work',
    href: '#projects',
  },
  secondaryCta: {
    label: 'Get In Touch',
    href: '#contact',
  },
  profileImage: {
    src: profilePhoto,
    alt: 'Portrait of Dhivya, Integrated M.Sc. Data Science student',
  },
}

export const HIGHLIGHTS_DATA = [
  {
    id: 'cgpa',
    value: '8.75/10',
    label: 'Current CGPA',
    icon: 'award',
  },
  {
    id: 'degree',
    value: 'Integrated M.Sc.',
    label: 'Data Science',
    icon: 'graduation-cap',
  },
  {
    id: 'certification',
    value: 'NPTEL',
    label: 'Cloud Computing Certified',
    icon: 'cloud',
  },
]

export const ABOUT_PREVIEW_DATA = {
  eyebrow: 'About',
  heading: 'A Little About Me',
  description:
    'I am pursuing an Integrated M.Sc. in Data Science at Amrita Vishwa Vidyapeetham, Coimbatore. I enjoy working with data, solving analytical problems and developing technology-driven solutions. Through academic projects and independent exploration, I am continuously improving my technical and problem-solving abilities.',
  ctaLabel: 'More About Me',
  ctaHref: '#about-details',
}

export const ABOUT_SECTION_DATA = {
  eyebrow: 'Background',
  heading: 'About Me',
  subheading: 'Curious Mind. Analytical Thinker. Problem Solver.',
  paragraphs: [
    'I am Dhivya, an Integrated M.Sc. Data Science student at Amrita Vishwa Vidyapeetham, Coimbatore.',
    'I am passionate about exploring data, discovering meaningful patterns and developing technology-driven solutions to real-world problems.',
    'My academic journey has helped me develop analytical thinking, programming knowledge and problem-solving skills. I enjoy working on projects that combine data, technology and practical applications.',
    'I believe in continuous learning and improving my technical abilities through hands-on projects and new technologies.',
  ],
}

export const EDUCATION_DATA = {
  eyebrow: 'Academic Profile',
  heading: 'Education',
  degree: 'Integrated Master of Science (M.Sc.) in Data Science',
  institution: 'Amrita Vishwa Vidyapeetham, Coimbatore',
  cgpa: '8.75 / 10',
}

export const INTERESTS_DATA = {
  eyebrow: 'Focus Areas',
  heading: 'Areas of Interest',
  items: [
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      description:
        'Exploring datasets, extracting insights and supporting data-driven decisions.',
      icon: 'bar-chart',
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      description:
        'Understanding predictive models and developing intelligent solutions.',
      icon: 'cpu',
    },
    {
      id: 'deep-learning',
      title: 'Deep Learning',
      description:
        'Exploring neural networks and deep learning applications.',
      icon: 'network',
    },
    {
      id: 'problem-solving',
      title: 'Problem Solving',
      description:
        'Applying analytical and computational thinking to practical challenges.',
      icon: 'lightbulb',
    },
  ],
}

export const SKILLS_DATA = {
  eyebrow: 'Capabilities',
  heading: 'Technical Skills',
  categories: [
    {
      id: 'programming',
      title: 'Programming',
      icon: 'code',
      skills: ['Python'],
    },
    {
      id: 'database-management',
      title: 'Database Management',
      icon: 'database',
      skills: ['MySQL', 'PostgreSQL'],
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      icon: 'table',
      skills: ['Pandas', 'NumPy', 'Microsoft Excel'],
    },
    {
      id: 'data-visualization',
      title: 'Data Visualization',
      icon: 'chart',
      skills: ['Matplotlib', 'Seaborn', 'Tableau', 'Power BI'],
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      icon: 'cpu',
      skills: ['Machine Learning', 'Scikit-learn'],
    },
    {
      id: 'deep-learning-nlp',
      title: 'Deep Learning and NLP',
      icon: 'network',
      skills: ['Deep Learning', 'Natural Language Processing (NLP)'],
    },
    {
      id: 'statistics-time-series',
      title: 'Statistics and Time Series',
      icon: 'trending',
      skills: ['Statistical Analysis', 'Time Series Analysis'],
    },
    {
      id: 'cloud-computing',
      title: 'Cloud Computing',
      icon: 'cloud',
      skills: ['Cloud Computing'],
    },
    {
      id: 'web-development',
      title: 'Web Development',
      icon: 'globe',
      skills: ['HTML', 'CSS', 'React', 'FastAPI'],
    },
    {
      id: 'version-control',
      title: 'Version Control',
      icon: 'git',
      skills: ['GitHub'],
    },
  ],
}

export const PROJECTS_DATA = {
  eyebrow: 'Selected Work',
  heading: 'Projects',
  items: [
    {
      id: 'solvebridge',
      title: 'SolveBridge / ProblemMatch',
      featured: true,
      description:
        'A problem-matching and solution-discovery platform designed to connect real-world challenges with structured, technology-driven solutions.',
      technologies: ['React', 'FastAPI', 'Python', 'PostgreSQL'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'floodnet',
      title: 'FloodNet – Flood Image Segmentation',
      featured: false,
      description:
        'A deep learning computer vision project focused on semantic segmentation of flood imagery to identify affected regions accurately.',
      technologies: ['Python', 'Deep Learning', 'Machine Learning'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'boutique-management',
      title: 'Boutique Management System',
      featured: false,
      description:
        'A structured management system for organizing boutique inventory, customer orders, and daily operational workflows.',
      technologies: ['Python', 'MySQL', 'HTML', 'CSS'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'campus-connect',
      title: 'Campus Connect',
      featured: false,
      description:
        'A campus-focused web application built to streamline student communication, updates, and academic collaboration.',
      technologies: ['React', 'HTML', 'CSS', 'FastAPI'],
      githubUrl: '',
      liveUrl: '',
    },
  ],
}

export const CERTIFICATIONS_DATA = {
  eyebrow: 'Credentials',
  heading: 'Certifications',
  subtitle: 'Continuous learning and professional development.',
  items: [
    {
      id: 'nptel-cloud-computing',
      name: 'Cloud Computing',
      issuer: 'NPTEL – National Programme on Technology Enhanced Learning',
      status: 'Completed',
      certificateUrl: '',
    },
  ],
}

export const CONTACT_DATA = {
  eyebrow: 'Get In Touch',
  heading: 'Contact',
  description:
    'Open to connecting on data science projects, academic collaborations, and learning opportunities.',
  email: 'dhivyasree111@gmail.com',
  linkedin: {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/dhivya-sree',
    url: 'https://www.linkedin.com/in/dhivya-sree',
  },
  github: {
    label: 'GitHub',
    handle: 'github.com/Dhivya29-prog',
    url: 'https://github.com/Dhivya29-prog',
  },
}

export const FOOTER_DATA = {
  brand: 'DHIVYA',
  copyright: '© 2026 Dhivya. All rights reserved.',
}
