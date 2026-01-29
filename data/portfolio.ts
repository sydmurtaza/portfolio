// Portfolio data structure - Update this with your actual information

export const portfolioData = {
  personal: {
    name: 'Syed Hussain Murtaza',
    title: 'Software Engineer | Under Grad',
    email: 'syedhussainmurtaza06@gmail.com',
    linkedin: 'https://www.linkedin.com/in/syedhussainmurtaza/',
    github: 'https://github.com/sydmurtaza',
    location: 'Islamabad, Pakistan',
    valueProposition: 'Dedicated student of software engineering with a focus on building scalable, secure and reliable software solutions. Crafting Solutions in QA, DevOps, Reverse Engineering, and Cloud Computing problems.',
  },

  about: {
    introduction: `I am a graduating Software Engineer with a profound dedication to the rigorous application of engineering principles within both legacy and modern computational paradigms. My academic trajectory has been characterized by a commitment to technical excellence and a systematic inquiry into complex software architectures. I am particularly motivated by the challenges of reverse engineering, quality assurance, and the emerging decentralized landscape of Web3, consistently seeking to bridge the gap between theoretical frameworks and robust, scalable implementations.`,

    qualities: [
      'Systematic approach to software architecture and legacy system re-engineering',
      'Commitment to rigorous quality assurance and formal verification methodologies',
      'Intellectual curiosity driving deep exploration of decentralized technologies',
      'Demonstrated leadership within structured academic and collaborative environments',
      'Analytical resilience and adaptability in high-stakes technical contexts',
    ],
  },
  projects: [
    {
      id: 3,
      title: 'Aureya Smart AI Fashion Platform | FYP',
      descriptionPoints: [
        'Platform Development: Developed AUREYA, an AI-powered SaaS fashion platform aggregating local and international brands.',
        'AI Personalization: Implemented AI-based personalization, including skin tone detection for color-optimized fashion recommendations.',
        'Sentiment Analysis: Built a verified brand rating system using BERT-based sentiment analysis to prevent fake reviews.',
        'Semantic Search: Designed semantic fashion search using NLP embeddings and vector similarity for intent-based queries.',
        'Automation: Automated product aggregation and recommendation workflows across multiple fashion brands.',
      ],
      technologies: [
        'Next.js',
        'React.js',
        'Node.js (Fastify)',
        'BERT & CNN',
        'FastAPI',
      ],
      github: 'https://github.com/Aureya-Labs/Aureya.git',
      image: '/Aureya.png',
    },
    {
      id: 1,
      title: 'Secure Full-Stack Application Deployment on AWS',
      descriptionPoints: [
        'Cloud Architecture: Designed and deployed a secure full-stack application on AWS with decoupled frontend and backend modules.',
        'API Connectivity: Implemented secure communication between modules through RESTful APIs and cloud-based authentication.',
        'Infrastructure Management: Managed cloud-based databases and media storage using Amazon RDS and S3.',
        'Security & Scalability: Followed production-level practices including IAM-based security, containerized deployment, and scalable infrastructure.',
      ],
      technologies: [
        'Amazon EC2',
        'Amazon VPC',
        'Amazon RDS',
        'Amazon S3',
        'AWS IAM',
        'Security Groups',
        'AWS Elastic Beanstalk',
      ],
      image: '/aws.png',
    },
    {
      id: 2,
      title: 'Re Engineering of Legacy POS system',
      descriptionPoints: [
        'Inventory Analysis: Performed inventory and static code analysis using SonarQube to identify bugs, code smells, and technical debt.',
        'Reverse Engineering: Applied reverse engineering to extract architecture, class diagrams, and data structures from the legacy POS system.',
        'Refactoring: Conducted code restructuring and refactoring to improve modularity, readability, and maintainability.',
        'Data Migration: Executed data restructuring, migrating data from .txt files to a structured database schema.',
        'Forward Engineering: Implemented forward engineering to convert the desktop POS into a modern web-based system with improved architecture.',
      ],
      technologies: [
        'Java',
        'Node.js',
        'PostgreSQL',
        'Sonarqube',
      ],
      github: 'https://github.com/sydmurtaza/RE_Legacy_POS.git',
      image: '/Re-Eng.jpg',
    },
    {
      id: 4,
      title: 'Local Kubernetes Deployment of MERN Application',
      descriptionPoints: [
        'Cluster Setup: Set up a single-node Kubernetes cluster on Ubuntu using Minikube and kubectl.',
        'Containerization: Containerized a MERN stack application with Docker and configured networking for backend, frontend, and MongoDB.',
        'Kubernetes Manifests: Created Kubernetes manifests for deployments, services, and persistent storage (PVC) to manage application lifecycle.',
        'CI/CD Automation: Automated builds and deployment using GitHub Actions with a self-hosted runner and Docker Hub integration.',
        'Verification & Config: Verified deployment, configured namespaces, and ensured seamless access to frontend and backend services.',
      ],
      technologies: [
        'Minikube',
        'Kubernetes',
        'Docker',
        'Node.js',
        'GitHub Actions',
      ],
      github: 'https://github.com/sydmurtaza/mern-k8s-deployment.git',
      image: '/devops.jpg',
    },
    {
      id: 5,
      title: 'NADRA Authentication System | SQA',
      descriptionPoints: [
        'Comprehensive Testing: Conducted end-to-end testing of NADRA\'s Java-based authentication system.',
        'Security Validation: Ensured secure MFA, OTP validation, and encryption mechanisms.',
        'Reliability: Focused on functional, security, and performance testing to enhance system resilience.',
        'Defect Documentation: Performed rigorous testing and documented each identified defect on Jira for systematic tracking and resolution.',
        'Code Analysis: Utilized SonarQube for analyzing code quality metrics and implemented refactoring techniques to enhance system reliability.',
      ],
      technologies: [
        'Java',
        'Jira',
        'Sonarqube',
      ],
      github: 'https://github.com/sydmurtaza/NADRA-Authentication-Testing.git',
      image: '/qa.jpg',
    },
  ],

  skills: {
    technical: [
      { category: 'Web Development', items: ['AI Full Stack Development', 'MERN Stack Development'] },
      { category: 'Programming Languages', items: ['C++', 'Java', 'Python', 'JavaScript'] },
      { category: 'Industrial Practices', items: ['Cloud Computing', 'Requirement Engineering', 'Software Design and Architecture', 'Software Quality Assurance', 'Re Engineering'] },
    ],
    tools: [
      { category: 'Cloud', items: ['AWS', 'EC2', 'S3', 'RDS', 'VPC', 'Lambda', 'DynamoDB', 'API Gateway', 'IAM'] },
      { category: 'Version Control', items: ['Git', 'GitHub'] },
      { category: 'DevOps & Containers', items: ['Docker', 'Kubernetes', 'Jenkins'] },
      { category: 'Development Tools', items: ['Cursor', 'VS Code', 'Anti Gravity', 'Postman'] },
      { category: 'Software Project Management', items: ['Trello', 'Jira'] },
      { category: 'Reverse Engineering', items: ['Sonarqube', 'Ghidra', 'Understand'] },
    ],
    soft: [
      'Leadership and team management',
      'Communication and presentation',
      'Critical thinking and problem-solving',
      'Adaptability',
      'Time management and organization',
    ],
  },

  experience: [
    {
      id: 1,
      title: 'QA and DevOps Engineer',
      organization: 'NCRA UAV Dependability Lab | FAST NUCES',
      location: 'Islamabad, Pakistan',
      duration: 'June 2025 - August 2025',
      type: 'Internship',
      responsibilities: [
        'Quality Assurance Testing: Performed comprehensive QA testing for UAV software systems, identifying and tracking bugs.',
        'LLM-Based Test Case Verification: Conducted research on verifying test cases generated by GPT-4 using automation and VALTEST techniques.',
        'RAG Research: Explored Retrieval-Augmented Generation methodologies to enhance test case accuracy and context-aware verification.',
        'DevOps & CI/CD Management: Managed Git repositories and CI/CD pipelines for efficient code integration and deployment.',
        'Containerized Deployment: Deployed software using Docker for environment consistency across platforms.',
      ],
      achievements: [
        'Docker',
        'Git',
        'LLMs',
        'Python',
        'Testing',
        'CI/CD pipelines',
        'RAG',
      ],
    },
    {
      id: 2,
      title: 'Software Engineer',
      organization: 'Pakistan Telecommunication Limited',
      location: 'Rawalpindi, Pakistan',
      duration: 'July 2024 - August 2024',
      type: 'Internship',
      responsibilities: [
        'Network Surveying & Digitization: Conducted surveying, digitization, and base map preparation for the Pakistan Telecommunication Limited fiber network infrastructure.',
        'Flash Fiber Planning: Planned the Flash fiber pocket at Chakwal with an ODN of 128 lines for optimal coverage.',
        'Project Management: Managed project tasks to meet assigned KPIs and deliver results on schedule.',
        'Professional Development: Demonstrated self-motivation to learn new skills and maintained punctual performance.',
      ],
      achievements: [
        'Networking',
        'ArcGIS',
        'Base map',
      ],
    },
  ],

  achievements: [],

  certifications: [
    {
      id: 1,
      title: 'Internship Certificate',
      issuer: 'NCRA UAV Dependability Lab',
      year: '2025',
      link: 'https://drive.google.com/file/d/15PoBM5i-uMUEOH07b4jpjQQOSfp-p-w-/view?usp=drivesdk',
    },
    {
      id: 2,
      title: 'Internship Certificate',
      issuer: 'Pakistan Telecommunication Limited',
      year: '2024',
      link: 'https://drive.google.com/file/d/1OJMsp5lgAoZA0PwimA5DYZbKkn-R9CKS/view?usp=drivesdk',
    },
    {
      id: 3,
      title: 'AWS Academy Graduate - Cloud Foundations',
      issuer: 'Amazon Web Services',
      year: '2026',
      link: 'https://www.credly.com/badges/06f67f84-c86b-4d72-8480-13fc3caae866/public_url',
      credentialId: '', // Optional
    },
  ],
  interests: {
    title: 'Area of Interests',
    description: 'I am driven by the curiosity of blockchain ecosystem and am actively exploring the transformative potential of Web3. My focus is on understanding decentralized architectures, zero-knowledge proofs, and the evolving landscape of scalable blockchain solutions that are redefining digital trust.',
    technologies: ['Base', 'Ethereum', 'Solana', 'BNB Chain'],
    communities: [
      {
        name: 'Billions',
        description: 'Actively exploring the ecosystem and participating in the community to deepen my understanding of Zero-Knowledge (ZK) proofs on the Base network and broader blockchain technologies.'
      }
    ]
  },
}

