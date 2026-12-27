export const PORTFOLIO_DATA = {
  profile: {
    name: 'Yash Raka',
    initials: 'YR',
    roleTitle: 'Computer Science Undergraduate',
    roleSubtitle: 'Cloud Computing & Automation · AWS Certified Solutions Architect · Backend & Cloud Learner',
    statusText: 'Open to Internships & Entry-Level SWE / Cloud Roles',
    graduationYear: '2027 Grad',
    summary:
      'Final-year CSE student at VIT Bhopal University specializing in Cloud Computing & Automation. Passionate about building backend systems, working with cloud infrastructure, and learning how reliable software runs in production.',
    resumeUrl: 'assets/resume/Yash_Raka_Resume.pdf',
    photoUrl: 'assets/profile/yash-raka.jpg',
    location: 'Bhopal, Madhya Pradesh, India',
    email: 'yashrakaa@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/yash-raka',
    linkedinDisplay: 'linkedin.com/in/yash-raka',
    githubUrl: 'https://github.com/yash-raka',
    githubDisplay: 'github.com/yash-raka',
    keyMetrics: [
      { value: '8.77', label: 'B.Tech CGPA · VIT', detail: 'Cloud Computing & Automation' },
    ],
  },

  opsSnapshot: {
    yaml: `engineer:
  name: Yash Raka
  degree: B.Tech CSE (Cloud & Automation)
  university: VIT Bhopal University
  cgpa: 8.77 / 10.0
  learning_focus:
    - Backend Systems & Core CS Fundamentals
    - Cloud Infrastructure (AWS, OCI)
    - Containers & Automation (Docker, K8s, Terraform, Jenkins)
    - Exploring AI (Amazon Bedrock, Foundational AI)
  certifications:
    - AWS Solutions Architect Associate
    - AWS Certified AI Practitioner
    - AWS Cloud Practitioner
    - Oracle Cloud Infrastructure Foundations
  status: open_to_opportunities`,
    stack: {
      cloud_devops: [
        'AWS',
        'Oracle Cloud (OCI)',
        'Docker',
        'Kubernetes',
        'Terraform',
        'Jenkins',
        'ArgoCD',
        'SonarQube',
        'Trivy',
        'Prometheus & Grafana',
      ],
      languages: ['C++', 'JavaScript', 'Python'],
      core_cs: ['DSA', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems'],
      databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
    },
  },

  about: {
    paragraphs: [
      'I am a final-year Computer Science & Engineering student at VIT Bhopal University, specializing in Cloud Computing & Automation. I enjoy building backend systems, working with cloud infrastructure, and understanding how reliable software runs in production.',
      'Alongside algorithmic problem-solving and strengthening my core CS fundamentals, I am actively learning automation workflows, containerization, and scalable system design—eager to tackle real-world challenges and grow as a backend and cloud engineer.',
    ],
    education: {
      degree: 'B.Tech. in Computer Science and Engineering',
      specialization: 'Specialization in Cloud Computing & Automation',
      institution: 'VIT Bhopal University',
      period: '2023 – 2027',
      cgpa: '8.77 / 10.0',
    },
    pillars: [
      {
        id: 'cloud',
        title: 'Cloud Architecture',
        description:
          'Building foundational multi-AZ AWS VPCs, IAM boundaries, and cloud deployments across AWS and OCI.',
      },
      {
        id: 'devops',
        title: 'Automation & Containers',
        description:
          'Learning Infrastructure as Code with Terraform, Docker containerization, Kubernetes deployments, CI workflows with Jenkins, and monitoring with Prometheus & Grafana.',
      },
      {
        id: 'ai',
        title: 'Exploring AI Systems',
        description:
          'Exploring Generative AI, Foundation Models, and Responsible AI concepts through AWS Certified AI Practitioner studies, with hands-on project integration using Amazon Bedrock.',
      },
    ],
  },

  experience: {
    primary: {
      role: 'Software Engineering Trainee',
      organization: 'MPOnline Limited',
      period: 'May 2026 – Jul 2026',
      type: 'Industrial Training',
      summary:
        'Completed an intensive software engineering training program covering C++ & OOP, relational database design, Git workflows, structured testing, and applied AI fundamentals.',
      contributions: [
        'Architected a full-stack Library Management System using Node.js, Express.js, React.js, and MySQL with a 3-tier REST API.',
        'Implemented Role-Based Access Control (RBAC) to cleanly isolate administrative and end-user workflows.',
        'Developed C++ and SQL backend logic automating real-time inventory tracking and overdue fine calculations.',
        'Validated end-to-end reliability through structured unit testing and API integration test suites.',
      ],
      stack: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'C++', 'RBAC', 'Git'],
    },
    highlights: [
      {
        id: 'hackathon',
        title: 'NextGen Hackathon 2026 Finalist',
        meta: 'Team Neural Ninjas · Top Finalist (150+ Teams)',
        description:
          'Built NNNIDS, a self-healing AI network intrusion detection system that auto-detects, blocks, and verifies threats for small offices.',
      },
      {
        id: 'elp',
        title: 'Experiential Learning Program',
        meta: 'VIT Bhopal · Pune & Hyderabad · 2025',
        description:
          'Completed hands-on networking and AWS workshops (Cisco Packet Tracer, VLANs, EC2, VPC) at I-MEDITA Pune and industry visits in Hyderabad.',
        photos: [
          {
            src: 'assets/experience/elp-workshop-group.jpg',
            caption: 'I-MEDITA × VIT Bhopal — 2-Day Hands-On Workshop (Networking, Security & Cloud)',
          },
          {
            src: 'assets/experience/elp-cisco-lab.jpg',
            caption: 'Hands-on Cisco Networking & Rack Lab Session at I-MEDITA, Pune',
          },
          {
            src: 'assets/experience/elp-imedita-certificate.jpg',
            caption: 'I-MEDITA Pune — Certificate of Participation (31 Oct 2025)',
          },
          {
            src: 'assets/experience/elp-hyderabad-visit.jpg',
            caption: 'Industry & Engineering Lab Visit — Hyderabad',
          },
        ],
      },
      {
        id: 'certs',
        title: 'Multi-Cloud Certified Engineer',
        meta: '3x AWS + Oracle Cloud · 2025–2026',
        description:
          'Earned AWS Solutions Architect Associate, AI Practitioner, Cloud Practitioner, and OCI Foundations credentials with verified digital badges.',
        photoFit: 'contain',
        photos: [
          {
            src: 'assets/badges/badge-aws-saa.png',
            caption: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
          },
          {
            src: 'assets/badges/badge-aws-ai.png',
            caption: 'AWS Certified AI Practitioner (Foundational)',
          },
          {
            src: 'assets/badges/badge-aws-clf.png',
            caption: 'AWS Certified Cloud Practitioner (CLF-C02)',
          },
          {
            src: 'assets/badges/badge-oci-foundations.jpg',
            caption: 'Oracle Cloud Infrastructure 2025 Foundations Associate',
          },
        ],
      },
    ],
  },

  skillCategories: [
    {
      id: 'cloud-devops',
      title: 'Cloud & DevOps',
      items: [
        'Amazon Web Services (AWS)',
        'Oracle Cloud Infrastructure (OCI)',
        'Docker',
        'Kubernetes',
        'Terraform',
        'Jenkins',
        'ArgoCD',
        'SonarQube',
        'Trivy',
        'GitHub Actions',
        'Prometheus',
        'Grafana',
        'Linux',
        'Git & GitHub',
      ],
    },
    {
      id: 'languages',
      title: 'Programming Languages',
      items: ['C++', 'JavaScript', 'Python'],
    },
    {
      id: 'fullstack',
      title: 'Full-Stack & APIs',
      items: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'Tailwind CSS'],
    },
    {
      id: 'core-cs',
      title: 'Core CS Subjects',
      items: [
        'Data Structures & Algorithms (DSA)',
        'Object-Oriented Programming (OOP)',
        'Database Management Systems (DBMS)',
        'Computer Networks',
        'Operating Systems',
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      items: ['MySQL', 'MongoDB', 'PostgreSQL'],
    },
  ],

  projects: [
    {
      id: 'swiggy-devsecops',
      category: 'Cloud & DevOps',
      featured: true,
      title: 'Swiggy Clone — End-to-End DevSecOps & GitOps Delivery Platform',
      subtitle: '7-Stage Jenkins CI · SonarQube & Trivy · ArgoCD GitOps · Prometheus & Grafana',
      description:
        'Wraps a 5-page React + Node.js/Express + MongoDB Atlas food-ordering application in a complete automated delivery workflow—connecting continuous integration, security scanning, automated Kubernetes rollouts, and live observability into one unified system.',
      aboutProject:
        'Built to understand how modern software teams automatically test, package, deploy, and monitor web applications without manual intervention. This project wraps a full-stack food-ordering web application in a complete automated delivery workflow—connecting continuous integration, security scanning, automated Kubernetes rollouts, and live observability into one unified system.',
      architectureBreakdown: [
        {
          label: 'Full-Stack Application',
          detail:
            'A 5-page React frontend served with Nginx (configured for smooth client-side routing), a Node.js/Express REST API backend, and a cloud-hosted MongoDB Atlas database.',
        },
        {
          label: 'Lightweight Containerization (Docker)',
          detail:
            'Created multi-stage Dockerfiles running as non-root users to keep production images lean and secure (96MB frontend and 221MB backend).',
        },
        {
          label: '7-Stage Automated CI Pipeline (Jenkins)',
          detail:
            'Every code push triggers an automated workflow that pulls the latest code, runs static code quality checks with SonarQube, builds versioned Docker images, scans them for security vulnerabilities with Trivy, pushes verified images to Docker Hub, and updates the Kubernetes configuration files in GitHub.',
        },
        {
          label: 'Automated Kubernetes Deployment (ArgoCD)',
          detail:
            'Connected ArgoCD to the GitHub repository so Kubernetes automatically detects updated image versions and rolls them out. Enabled self-healing so any manual or unexpected changes in the cluster are automatically reverted to match Git.',
        },
        {
          label: 'Live Performance Monitoring (Prometheus & Grafana)',
          detail:
            'Instrumented the Node.js backend with a /metrics endpoint scraped by Prometheus and visualized in a custom Grafana dashboard tracking live CPU usage, memory consumption, and event loop lag.',
        },
      ],
      engineeringHighlights: [
        {
          label: 'Traceable Releases',
          detail:
            'Tagged every Docker image with its Jenkins build number instead of :latest, making deployments easy to audit and rollbacks predictable.',
        },
        {
          label: 'Git as Single Source of Truth',
          detail:
            'Configured Jenkins to update Kubernetes YAML files directly in GitHub rather than running manual cluster commands, keeping deployments clean and synced with ArgoCD.',
        },
        {
          label: 'Early Security Checks',
          detail:
            'Integrated automated code quality and container vulnerability scanning directly into the build pipeline so issues are flagged before reaching the cluster.',
        },
      ],
      visuals: [
        {
          title: 'Swiggy Clone UI',
          role: 'Hero / Thumbnail',
          src: 'assets/projects/01-swiggy-app-ui.png',
          filename: '01-swiggy-app-ui.png',
        },
        {
          title: 'Jenkins 7-Stage Build Pipeline',
          role: 'Pipeline Proof',
          src: 'assets/projects/10-jenkins-pipeline.png',
          filename: '10-jenkins-pipeline.png',
        },
        {
          title: 'ArgoCD Kubernetes Resource Tree',
          role: 'Deployment Proof',
          src: 'assets/projects/08-argocd-swiggy-app-tree.png',
          filename: '08-argocd-swiggy-app-tree.png',
        },
        {
          title: 'Grafana Live Backend Dashboard',
          role: 'Monitoring Proof',
          src: 'assets/projects/09-grafana-backend-dashboard.png',
          filename: '09-grafana-backend-dashboard.png',
        },
      ],
      technologies: [
        'Jenkins',
        'Docker',
        'Kubernetes',
        'ArgoCD',
        'SonarQube',
        'Trivy',
        'Prometheus',
        'Grafana',
        'React',
        'Node.js',
        'Nginx',
        'MongoDB Atlas',
      ],
      highlights: ['96MB/221MB Non-Root Images', '7-Stage DevSecOps CI', 'ArgoCD Self-Healing GitOps'],
      codeUrl: 'https://github.com/yash-raka',
      demoUrl: '',
    },
    {
      id: 'gramconnect',
      category: 'Full-Stack',
      featured: true,
      title: 'GramConnect',
      subtitle: 'Civic-Tech Governance & Accountability Platform',
      description:
        'Designed a 3-tier civic governance platform with a MySQL database and REST API backend targeting AWS (S3 + CloudFront, EC2, RDS) for transparent citizen grievance tracking.',
      architectureDetails:
        'Supports geo-tagged multimedia and multilingual voice complaints, an interactive Leaflet heat map, an OTP-verified Satisfaction Lock to prevent premature ticket closure, and a 7-day automatic escalation SLA timer to State authorities.',
      visuals: [
        {
          title: 'GramConnect Citizen View',
          role: 'Citizen Portal',
          src: 'assets/projects/gramconnect-citizen-view.png',
          filename: 'gramconnect-citizen-view.png',
        },
        {
          title: 'GramConnect Admin Dashboard',
          role: 'Admin Portal',
          src: 'assets/projects/gramconnect-admin-view.png',
          filename: 'gramconnect-admin-view.png',
        },
      ],
      technologies: ['React.js', 'Node.js', 'REST API', 'MySQL', 'AWS', 'Leaflet Maps'],
      highlights: ['OTP Satisfaction Lock', '7-Day Auto-Escalation SLA', 'Interactive Heat Map'],
      codeUrl: 'https://tinyurl.com/gramconnect',
      demoUrl: '',
    },
    {
      id: 'voice-billing',
      category: 'AI & Security',
      featured: true,
      title: 'AI-Powered Voice Billing System',
      subtitle: 'Multilingual Wholesale Point-of-Sale Platform',
      description:
        'Full-stack wholesale billing app using the Web Speech API for hands-free ordering in Marathi, Hindi, and English with a custom Levenshtein fuzzy parser.',
      architectureDetails:
        'Handles Devanagari and Romanized item aliases with fuzzy matching, JWT role-based access (Admin/Billing), bulk CSV/JSON inventory import, PostgreSQL persistence, and thermal-print receipt generation deployed across Vercel, Render & Supabase.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Web Speech API', 'JWT'],
      highlights: ['Marathi, Hindi & English Voice', 'Fuzzy Levenshtein Parser', 'Live Cloud Deployment'],
      codeUrl: 'https://tinyurl.com/voicebs',
      demoUrl: '',
    },
    {
      id: 'agrismart',
      category: 'Cloud & DevOps',
      featured: true,
      title: 'AgriSmart Disease Detection',
      subtitle: 'Cloud-Native AI Crop Diagnostics on AWS',
      description:
        'Built and deployed an AI crop disease detection platform on AWS using Terraform and Docker containers orchestrated on Kubernetes (K3s) on EC2 with Nginx Ingress and autoscaling.',
      architectureDetails:
        'Provisioned VPC, EC2, S3, DynamoDB, Cognito, and SNS alerts via Terraform IaC. Containerized FastAPI inference service (TensorFlow CNN) and React frontend running behind Nginx Ingress on K3s, paired with Amazon Bedrock (Titan) for localized treatment recommendations.',
      technologies: ['AWS', 'Terraform', 'Kubernetes (K3s)', 'Docker', 'FastAPI', 'TensorFlow', 'React', 'Amazon Bedrock'],
      highlights: ['95% CNN Accuracy', 'Terraform + K3s on EC2', 'Bedrock AI Advice'],
      codeUrl: 'https://tinyurl.com/agrisdd',
      demoUrl: '',
    },
    {
      id: 'aws-multi-az',
      category: 'Cloud & DevOps',
      featured: false,
      title: 'AWS Multi-AZ Scalable Web Infrastructure',
      subtitle: 'High-Availability VPC & Auto Scaling Architecture',
      description:
        'Architected a multi-AZ VPC (192.168.0.0/24) in ap-south-1 with isolated private EC2 subnets behind an Application Load Balancer and dynamic Auto Scaling policies.',
      architectureDetails:
        'Enforced strict two-layer security groups (ALB-SG to Web-SG) so backend instances have zero direct public exposure, paired with health-checked target groups and horizontal scaling triggers.',
      technologies: ['AWS VPC', 'EC2', 'ALB', 'Auto Scaling', 'Security Groups'],
      highlights: ['Multi-AZ High Availability', 'Zero Public EC2 Exposure'],
      codeUrl: 'https://github.com/yash-raka',
      demoUrl: '',
    },
  ],

  certifications: [
    {
      name: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
      issuer: 'Amazon Web Services',
      badge: 'AWS',
      validity: 'May 2026 – May 2029',
      verifyUrl: 'https://www.credly.com/badges/122f79b6-0dbe-4249-8c1b-1e8f5900ff19/linked_in_profile',
    },
    {
      name: 'AWS Certified AI Practitioner',
      issuer: 'Amazon Web Services',
      badge: 'AWS',
      validity: 'Jul 2026 – Jul 2029',
      verifyUrl: 'https://www.credly.com/badges/a6da899a-92ee-4a68-ace6-8a9d7aab1576/public_url',
    },
    {
      name: 'AWS Certified Cloud Practitioner (CLF-C02)',
      issuer: 'Amazon Web Services',
      badge: 'AWS',
      validity: 'Mar 2026 – Mar 2029',
      verifyUrl: 'https://www.credly.com/badges/2c04f04a-4b3c-44cb-861e-19625cf82e13/linked_in_profile',
    },
    {
      name: 'Oracle Cloud Infrastructure 2025 Foundations Associate',
      issuer: 'Oracle',
      badge: 'OCI',
      validity: 'Oct 2025 – Oct 2027',
      verifyUrl:
        'https://catalog-education.oracle.com/pls/certview/sharebadge?id=C7731386E085A6AAF0C30701988928DFD54078EF989BBC24CDD0D5B383E3F28A',
    },
  ],

  notableCoursework: [
    {
      name: 'Cloud Computing and Distributed Systems',
      issuer: 'NPTEL · Mar 2026',
      verifyUrl:
        'https://storage.googleapis.com/2026-mar-halltickets/certificate-generation-mar26/final/regular/noc26-cs29/NOC26CS29S65280117103130439.pdf',
    },
    {
      name: 'Supervised Machine Learning: Regression & Classification',
      issuer: 'DeepLearning.AI · Aug 2025',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/Y45728GILELU',
    },
    {
      name: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google (Coursera) · Nov 2024',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/records/XXNQSMB1GHQ2',
    },
  ],
};
