export const ABOUT_CONSTANTS = {
  tagline: "Staff Software Engineer with 10+ years of experience designing and scaling data-driven, event-based systems.",
  title: "Crafting Digital Experiences",
  bio: [
    "Staff Software Engineer with 10+ years of experience designing and scaling data-driven, event-based systems. Proven leader in designing and implementing high throughput APIs and microservices using Python, Kubernetes, and AWS.",
    "Expert in unifying legacy platforms, optimizing CI/CD pipelines (CircleCI), and mentoring cross-functional teams to deliver high-impact solutions. Possesses a passion of continuous learning and self improvement, proactively exploring new tools and systems to drive innovation.",
    "When I'm not coding, you'll find me building and maintaining a personal self-hosted infrastructure using Docker, Proxmox, TrueNAS, and Traefik for exploring new concepts and learning different tools."
  ],
  coreValues: {
    title: "Core Values",
    values: [
      "Clean Code",
      "User Focus",
      "Continuous Learning",
      "Collaboration"
    ]
  },
  quickFacts: {
    title: "Quick Facts",
    facts: [
      { label: "Experience", value: "10+ Years" },
      { label: "Projects Completed", value: "50+" },
      { label: "Technologies", value: "15+" },
      { label: "Open Source", value: "Active Contributor" }
    ]
  }
};

export const HERO_CONSTANTS = {
  eyebrow: "Engineer, Builder, Collaborator",
  name: "Kyle Snow",
  subtitle: "Building scalable services, resilient event-driven workflows, and high-trust engineering foundations.",
  ctaButtons: {
    primary: "Get in Touch",
    secondary: "View Resume"
  },
  supportingLine: "Explore selected projects, technical work, and outcomes from building production systems."
};

export const RESUME_CONSTANTS = {
  title: "Resume",
  description: "My professional experience and qualifications",
  downloadButton: "Download PDF",
  pdfPath: "/resume/K%20Snow%20Resume.pdf",
  lastUpdated: "2025-01-06",
  sections: [
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'development', label: 'Professional Development' }
  ],
  experience: [
    {
      title: 'Staff Software Engineer',
      company: 'Realtor.com',
      period: 'July 2025 - Present',
      description: 'Led the end-to-end migration of high-volume lead flows to the new allocation system, leveraging Kubernetes for resilient deployment and improved scaling. Collaborated with Product and Analytics teams to define, measure, and meet complex routing requirements and goals, ensuring 0% data loss during real-time lead processing.',
      achievements: [
        'Hardened lead reporting pipelines by simplifying reporting logic and improving data visibility and reliability for executive decision-making',
        'Ensured 0% data loss during real-time lead processing through robust system design'
      ]
    },
    {
      title: 'Senior Software Engineer',
      company: 'Realtor.com',
      period: 'August 2022 - July 2025',
      description: 'Led a critical cross functional initiative to unify multiple legacy lead allocation platforms into a single scalable event driven architecture using Kafka. This architecture directly improved lead quality and increased ROI for customers.',
      achievements: [
        'Developed a no-code business rules engine leveraging Python and gorules Zen Engine, equipped with automated testing and simulations',
        'Navigated and planned for last minute TCPA regulatory changes, worked with Legal and Product teams to ensure continuous product compliance',
        'Unified multiple legacy platforms into single scalable event-driven architecture using Kafka'
      ]
    },
    {
      title: 'Software Engineer',
      company: 'Realtor.com',
      period: 'May 2021 - August 2022',
      description: 'Re-architected and implemented a robust Python API integration with Salesforce to streamline the MVIP product sales process, improving product reservation tracking and error surfacing.',
      achievements: [
        'Led core technical debt projects to upgrade monolithic internal web application to modern React',
        'Built features for internal support users to better understand reservation state and edit data',
        'Collaborated on organizational-wide design system for unified design language and component library'
      ]
    },
    {
      title: 'Senior Data Support Engineer',
      company: 'Realtor.com',
      period: 'April 2020 - May 2021',
      description: 'Identified, triaged and fixed bugs across multiple teams and products. Worked with PMs, engineers and stakeholders to understand intended logic, identify root causes and implement fixes.',
      achievements: [
        'Implemented features to improve internal user creation, error surfacing, and product navigation',
        'Created, maintained and tested process to ingest and parse lead source data from third party sources'
      ]
    },
    {
      title: 'Manager, Data Operations',
      company: 'Comlinkdata',
      period: 'April 2015 - April 2020',
      description: 'Led data operations projects with terabyte-scale datasets using AWS (S3, Athena, EMR), Spark, and Hive. Developed ML models (Keras/Python) and automated data pipelines (SQL/R) to replace manual processes.',
      achievements: [
        'Developed ML models using Keras/Python for predictive analytics',
        'Built automated data pipelines using SQL and R to replace manual processes',
        'Managed terabyte-scale datasets using AWS services including S3, Athena, and EMR'
      ]
    }
  ],
  education: [
    {
      degree: 'Master of Science: Computer Information Systems',
      school: 'Boston University',
      period: 'August 2016',
      gpa: 'Concentration in Data Analytics',
      relevant: 'Boston University, Boston, MA'
    },
    {
      degree: 'Bachelor of Arts: Mathematics and Computer Science',
      school: 'Boston University',
      period: 'May 2013',
      gpa: '',
      relevant: 'Boston University, Boston, MA'
    },
    {
      degree: 'Certificate in Analytics using R',
      school: 'MITx',
      period: '2015',
      gpa: '',
      relevant: 'Professional Certification'
    },
    {
      degree: 'Certified AWS Cloud Practitioner',
      school: 'AWS',
      period: '2019',
      gpa: '',
      relevant: 'Professional Certification'
    }
  ],
  skills: {
    technical: [
      'Python', 'JavaScript/React', 'PostgreSQL', 'AWS', 'Kubernetes',
      'Docker', 'Helm', 'Kafka', 'CircleCI', 'Terraform', 'Spark', 'Hive'
    ],
    soft: [
      'System Design & Architecture', 'Leadership & Mentorship', 'Technical Communication',
      'Problem Solving', 'Project Management', 'Cross-functional Collaboration'
    ]
  },
  professionalDevelopment: [
    {
      title: 'Home Lab Infrastructure',
      description: 'Build and maintain a personal self-hosted infrastructure using Docker, Proxmox, TrueNAS, and Traefik for exploring new concepts and learning different tools.'
    },
    {
      title: 'Technical Publications',
      description: 'Realtor.com Tech Blog - Streamlining Lead Allocation to Improve the Home-Buying Experience'
    }
  ]
};

export const PROJECTS_CONSTANTS = {
  title: "Projects",
  description: "A selection of my recent work and open-source contributions",
  categories: [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web Apps' },
    { id: 'tools', label: 'Tools' },
    { id: 'opensource', label: 'Open Source' }
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
      link: '#',
      github: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Developer CLI Tool',
      category: 'tools',
      description: 'Command-line tool for automating common development tasks and project scaffolding.',
      tech: ['Node.js', 'TypeScript', 'Commander.js'],
      link: '#',
      github: '#',
      featured: false
    },
    {
      id: 3,
      title: 'React Component Library',
      category: 'opensource',
      description: 'Open-source component library with 50+ reusable components and comprehensive documentation.',
      tech: ['React', 'TypeScript', 'Storybook', 'Tailwind'],
      link: '#',
      github: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Analytics Dashboard',
      category: 'web',
      description: 'Real-time analytics dashboard with data visualization and reporting capabilities.',
      tech: ['React', 'D3.js', 'Node.js', 'MongoDB'],
      link: '#',
      github: '#',
      featured: false
    }
  ],
  githubButton: "View More on GitHub"
};

export const CONTACT_CONSTANTS = {
  title: "Get in Touch",
  description: "I'm always interested in hearing about new opportunities and exciting projects. Feel free to reach out!",
  connectTitle: "Let's Connect",
  connectDescription: "Whether you have a project in mind, want to discuss potential collaborations, or just want to chat about technology - I'd love to hear from you.",
  contactMethods: [
    {
      label: 'Email',
      value: 'kjsnow11@gmail.com',
      href: 'mailto:kjsnow11@gmail.com'
    },
    {
      label: 'GitHub',
      value: 'github.com/kjsnow',
      href: 'https://github.com/kjsnow/'
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/kylesnow',
      href: 'https://www.linkedin.com/in/snowkyle/'
    }
  ],
  form: {
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'your.email@example.com',
    messagePlaceholder: 'Tell me about your project or just say hello...',
    submitButton: 'Send Message',
    submittingButton: 'Sending...'
  }
};

export const NAVIGATION_CONSTANTS = {
  logo: 'kjsnow',
  navItems: [
    { href: '#about', label: 'About' },
    { href: '#resume', label: 'Resume' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
  ],
  themes: [
    { name: 'light', label: 'Light' },
    { name: 'dark', label: 'Dark' },
    { name: 'minimal', label: 'Minimal' }
  ]
};

export const FOOTER_CONSTANTS = {
  copyright: "© 2025 Kyle Snow. Built with Next.js and Tailwind CSS."
};
