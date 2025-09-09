import { PortfolioData } from '../types/portfolio.js';

// Sample portfolio data - replace with your actual information
export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Raymart O. Villena",
    title: "Senior Research Assistant & Computer Engineer",
    bio: "CPECB Certified Computer Engineer and Senior Research Assistant at NBERIC Research Directorate, Mariano Marcos State University. Specializing in renewable energy systems, IoT platforms, AI/ML applications, and bioethanol technology. Published researcher with filed patents and extensive conference presentations. Expert in Industry 4.0 technologies, computer vision, and sustainable energy solutions.",
    profileImage: "/api/placeholder/400/400",
    resumeUrl: "/CV-Raymart Villena - Short Resume.docx",
    contact: {
      email: "rovillena@mmsu.edu.ph",
      phone: "+63912-806-6924",
      location: "Ilocos Norte, Philippines",
      website: "https://raymartvillena.dev",
      linkedin: "https://linkedin.com/in/raymartvillena",
      github: "https://github.com/raymartvillena",
      twitter: "https://twitter.com/raymartvillena"
    }
  },
  projects: [
    {
      id: "1",
      title: "Zero-Fossil Fuel Bioethanol Distiller",
      description: "Design and evaluation of a zero-fossil fuel distiller for bioethanol production",
      longDescription: "Co-authored research on designing and evaluating a zero-fossil fuel distiller for bioethanol production. Published in IOP Conference Series: Earth and Environmental Science. This project focuses on sustainable energy solutions and renewable technology for bioethanol production.",
      technologies: ["Renewable Energy", "Bioethanol Production", "Sustainable Technology", "Research", "IOP Publishing"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://doi.org/10.1088/1755-1315/749/1/012043",
      githubUrl: "https://github.com/raymartvillena/bioethanol-distiller",
      featured: true,
      category: "other",
      createdAt: "2021-01-01",
      updatedAt: "2021-12-31"
    },
    {
      id: "2",
      title: "Remote Monitoring & Control System",
      description: "Remote monitoring and control system for energy self-sufficient bioethanol distiller",
      longDescription: "Co-authored research on developing a remote monitoring and control system for energy self-sufficient bioethanol distiller. Published in IOP Conference Series: Earth and Environmental Science. Features IoT integration, real-time monitoring, and automated control systems.",
      technologies: ["IoT", "Remote Monitoring", "Control Systems", "Energy Management", "Real-time Data"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://doi.org/10.1088/1755-1315/749/1/012034",
      githubUrl: "https://github.com/raymartvillena/remote-monitoring",
      featured: true,
      category: "other",
      createdAt: "2021-01-01",
      updatedAt: "2021-12-31"
    },
    {
      id: "3",
      title: "Black Garlic Grade Classification",
      description: "Classification of Black Garlic Grade Using Convolutional Neural Network",
      longDescription: "MS Thesis research on using Convolutional Neural Networks for classifying black garlic grades. This computer vision application demonstrates practical AI/ML implementation in agricultural quality assessment. Published in ACM Digital Library.",
      technologies: ["Python", "Convolutional Neural Networks", "Computer Vision", "TensorFlow", "PyTorch", "Image Classification"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://doi.org/10.1145/3731806.3731823",
      githubUrl: "https://github.com/raymartvillena/black-garlic-classification",
      featured: true,
      category: "other",
      createdAt: "2023-01-01",
      updatedAt: "2024-12-31"
    },
    {
      id: "4",
      title: "MMSU Industry 4.0 IoT Platform",
      description: "Development of a Cloud Server for Internet of Things",
      longDescription: "Led the development of MMSU Industry 4.0 IoT Platform, creating a comprehensive cloud server infrastructure for Internet of Things applications. This project supports various IoT devices and provides scalable cloud services for research and educational purposes.",
      technologies: ["Cloud Computing", "IoT", "Server Development", "Industry 4.0", "Scalable Architecture"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://iot.mmsu.edu.ph",
      githubUrl: "https://github.com/raymartvillena/mmsu-iot-platform",
      featured: true,
      category: "other",
      createdAt: "2022-01-01",
      updatedAt: "2024-12-31"
    },
    {
      id: "5",
      title: "3-Stage GAC Deodorizing Unit",
      description: "Filed Patent Application for Malodorous Ethanol Treatment System",
      longDescription: "Developed and filed patent application for a 3-Stage Granular Activated Carbon (GAC) Deodorizing Unit specifically designed for treating malodorous ethanol. This innovative system addresses odor issues in bioethanol production processes.",
      technologies: ["Patent Development", "GAC Technology", "Ethanol Treatment", "Odor Control", "Bioethanol Production"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://patents.mmsu.edu.ph/gac-deodorizing",
      githubUrl: "https://github.com/raymartvillena/gac-deodorizing",
      featured: true,
      category: "other",
      createdAt: "2023-01-01",
      updatedAt: "2024-12-31"
    },
    {
      id: "6",
      title: "Multi-Protocol Platform for Industry 4.0",
      description: "Filed Patent Application for Industry 4.0 Integration Platform",
      longDescription: "Developed and filed patent application for a Multi-Protocol Platform designed for Industry 4.0 applications. This platform enables seamless integration of various industrial protocols and IoT devices for smart manufacturing.",
      technologies: ["Industry 4.0", "Multi-Protocol Integration", "IoT", "Smart Manufacturing", "Patent Development"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://patents.mmsu.edu.ph/industry4-platform",
      githubUrl: "https://github.com/raymartvillena/industry4-platform",
      featured: true,
      category: "other",
      createdAt: "2023-01-01",
      updatedAt: "2024-12-31"
    },
    {
      id: "7",
      title: "Virtual Research Management System",
      description: "Development of Virtual Research Management System for MMSU",
      longDescription: "Led the development of a comprehensive Virtual Research Management System for Mariano Marcos State University. This system streamlines research processes, project management, and collaboration among researchers.",
      technologies: ["Web Development", "Research Management", "Project Management", "Database Design", "User Interface"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://research.mmsu.edu.ph",
      githubUrl: "https://github.com/raymartvillena/virtual-research-system",
      featured: true,
      category: "web",
      createdAt: "2021-01-01",
      updatedAt: "2022-12-31"
    },
    {
      id: "8",
      title: "Rooftop Solar Panel Detection",
      description: "Automated Detection of Rooftop Solar Panels using Vision Transformers",
      longDescription: "Research proposal for automated detection of rooftop solar panels in satellite imagery using Vision Transformers (ViTs) and transfer learning. This project aims to improve renewable energy planning and monitoring in Ilocos Norte province.",
      technologies: ["Vision Transformers", "Computer Vision", "Satellite Imagery", "Transfer Learning", "Renewable Energy Planning"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://research.mmsu.edu.ph/solar-detection",
      githubUrl: "https://github.com/raymartvillena/solar-detection",
      featured: true,
      category: "other",
      createdAt: "2024-01-01",
      updatedAt: "2025-12-31"
    },
    {
      id: "9",
      title: "IoT-Integrated Mini Pervaporation Distiller",
      description: "Development of IoT-Integrated Embedded System for Mini Pervaporation Bioethanol Distiller",
      longDescription: "Research proposal for developing an IoT-integrated embedded system for a mini pervaporation bioethanol distiller. This project combines advanced distillation technology with modern IoT monitoring and control systems.",
      technologies: ["IoT", "Embedded Systems", "Pervaporation", "Bioethanol Production", "Real-time Monitoring"],
      imageUrl: "/api/placeholder/600/400",
      liveUrl: "https://research.mmsu.edu.ph/pervaporation-distiller",
      githubUrl: "https://github.com/raymartvillena/pervaporation-distiller",
      featured: false,
      category: "other",
      createdAt: "2024-01-01",
      updatedAt: "2025-12-31"
    }
  ],
  skills: [
    // Full-Stack Development
    {
      id: "1",
      name: "Node.js",
      category: "backend",
      proficiency: "expert",
      yearsOfExperience: 5,
      icon: "nodejs"
    },
    {
      id: "2",
      name: "Express.js",
      category: "backend",
      proficiency: "expert",
      yearsOfExperience: 5,
      icon: "express"
    },
    {
      id: "3",
      name: "React",
      category: "frontend",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "react"
    },
    {
      id: "4",
      name: "Redux",
      category: "frontend",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "redux"
    },
    {
      id: "5",
      name: "Vite",
      category: "frontend",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "vite"
    },
    {
      id: "6",
      name: "Material UI",
      category: "frontend",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "mui"
    },
    // Database & Storage
    {
      id: "7",
      name: "MariaDB",
      category: "database",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "mariadb"
    },
    {
      id: "8",
      name: "Sequelize ORM",
      category: "database",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "sequelize"
    },
    {
      id: "9",
      name: "Redis",
      category: "database",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "redis"
    },
    {
      id: "10",
      name: "MongoDB Atlas",
      category: "database",
      proficiency: "intermediate",
      yearsOfExperience: 2,
      icon: "mongodb"
    },
    // Authentication & Security
    {
      id: "11",
      name: "JWT",
      category: "backend",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "jwt"
    },
    {
      id: "12",
      name: "OAuth2 (Google)",
      category: "backend",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "oauth"
    },
    {
      id: "13",
      name: "RBAC",
      category: "backend",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "security"
    },
    // DevOps & Infrastructure
    {
      id: "14",
      name: "Docker",
      category: "tools",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "docker"
    },
    {
      id: "15",
      name: "Kubernetes",
      category: "tools",
      proficiency: "intermediate",
      yearsOfExperience: 2,
      icon: "kubernetes"
    },
    {
      id: "16",
      name: "NGINX",
      category: "tools",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "nginx"
    },
    {
      id: "17",
      name: "Cloudflare Tunnels",
      category: "tools",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "cloudflare"
    },
    {
      id: "18",
      name: "Linux (Ubuntu)",
      category: "tools",
      proficiency: "expert",
      yearsOfExperience: 5,
      icon: "linux"
    },
    // IoT & Embedded Systems
    {
      id: "19",
      name: "ESP32",
      category: "other",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "esp32"
    },
    {
      id: "20",
      name: "MQTT",
      category: "other",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "mqtt"
    },
    {
      id: "21",
      name: "PID Control",
      category: "other",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "pid"
    },
    {
      id: "22",
      name: "Sensor Integration",
      category: "other",
      proficiency: "expert",
      yearsOfExperience: 4,
      icon: "sensors"
    },
    // AI & Data Science
    {
      id: "23",
      name: "Python",
      category: "other",
      proficiency: "advanced",
      yearsOfExperience: 4,
      icon: "python"
    },
    {
      id: "24",
      name: "Neural Networks",
      category: "other",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "neural"
    },
    {
      id: "25",
      name: "Computer Vision",
      category: "other",
      proficiency: "advanced",
      yearsOfExperience: 3,
      icon: "vision"
    },
    {
      id: "26",
      name: "Object Detection",
      category: "other",
      proficiency: "intermediate",
      yearsOfExperience: 2,
      icon: "detection"
    },
    {
      id: "27",
      name: "Vision Transformers",
      category: "other",
      proficiency: "intermediate",
      yearsOfExperience: 2,
      icon: "transformer"
    }
  ],
  experience: [
    {
      id: "1",
      company: "Mariano Marcos State University - NBERIC Research Directorate",
      position: "Senior Research Assistant",
      description: "Leading research initiatives in renewable energy, IoT systems, AI/ML applications, and bioethanol technology. Managing multiple projects, supervising research staff, and contributing to academic publications and patent applications.",
      startDate: "2020-09-08",
      current: true,
      location: "Ilocos Norte, Philippines",
      technologies: ["Python", "IoT", "Renewable Energy", "Computer Vision", "Neural Networks", "Research", "Data Analytics", "Patent Development"],
      achievements: [
        "Co-authored 2 research papers published in IOP Conference Series: Earth and Environmental Science",
        "Filed 2 patent applications: 3-Stage GAC Deodorizing Unit and Multi-Protocol Platform for Industry 4.0",
        "Led development of MMSU Industry 4.0 IoT Platform as Study Leader",
        "Presented research at 14th International Conference on Software and Computer Applications (ICSCA) in Malaysia",
        "Served as speaker at ICPEP.SE Seminar on Smart AI and Sustainability (March 2025)",
        "Served as evaluator for MMSU Research In-House Proposal Review 2025",
        "Led 8+ major research projects including bioethanol production, data analytics, and renewable energy",
        "Completed MS-CPE with 27/30 units, specializing in AI/ML applications",
        "Co-authored 2nd Place Paper at 7th RAFEN 1 Symposium (2021)",
        "Developed Virtual Research Management System for MMSU (Completed 2022)"
      ]
    },
    {
      id: "2",
      company: "Mariano Marcos State University",
      position: "Science Research Specialist I",
      description: "Specialized in renewable energy research, bioethanol production systems, and IoT monitoring solutions. Contributed to multiple research publications and community development projects.",
      startDate: "2018-03-02",
      endDate: "2020-09-08",
      current: false,
      location: "Ilocos Norte, Philippines",
      technologies: ["Renewable Energy", "Bioethanol Production", "IoT Monitoring", "Research", "Community Development"],
      achievements: [
        "Co-authored research on zero-fossil fuel bioethanol distiller design and evaluation",
        "Developed remote monitoring and control systems for energy self-sufficient bioethanol distiller",
        "Contributed to renewable energy hybrid integrator system research using DC-DC buck circuits",
        "Participated in Technology Franchising of Village-Scale Nipahol Technology (VSNPT)",
        "Published research findings in international conference proceedings"
      ]
    },
    {
      id: "3",
      company: "ACCENTURE LLC - PROJECT CIO",
      position: "IT Applications Associate",
      description: "Developed and maintained IT applications, providing technical support and solutions for enterprise clients. Gained experience in corporate IT environments and application development.",
      startDate: "2017-09-29",
      endDate: "2018-03-01",
      current: false,
      location: "Philippines",
      technologies: ["IT Applications", "Software Development", "Technical Support", "Enterprise Solutions"],
      achievements: [
        "Developed and maintained IT applications for enterprise clients",
        "Provided technical support and troubleshooting for various IT systems",
        "Gained valuable experience in corporate IT environments",
        "Contributed to project delivery and client satisfaction"
      ]
    }
  ],
  education: [
    {
      id: "1",
      institution: "Mapua University",
      degree: "Master of Science",
      field: "Computer Engineering (MS-CPE)",
      startDate: "2020-01-01",
      endDate: "2024-12-31",
      gpa: "27/30 units completed",
      achievements: [
        "Thesis: Classification of Black Garlic Grade Using Convolutional Neural Network",
        "Published in ACM Digital Library (doi: 10.1145/3731806.3731823)",
        "Specialized in AI/ML applications and computer vision"
      ]
    },
    {
      id: "2",
      institution: "Mariano Marcos State University",
      degree: "Bachelor of Science",
      field: "Computer Engineering (BS-CPE)",
      startDate: "2010-01-01",
      endDate: "2015-05-30",
      gpa: "Graduated",
      achievements: [
        "CPECB Certified Computer Engineer (CCPE Number: 00223)",
        "Career Service Professional Eligibility (December 6, 2015)",
        "ID number: 2001151205940601"
      ]
    },
    {
      id: "3",
      institution: "Batac National High School",
      degree: "High School Diploma",
      field: "General Education",
      startDate: "2006-01-01",
      endDate: "2010-05-30",
      gpa: "Graduated",
      achievements: [
        "Completed secondary education",
        "Prepared for university studies"
      ]
    },
    {
      id: "4",
      institution: "Tabug Elementary School",
      degree: "Elementary Diploma",
      field: "Primary Education",
      startDate: "2000-01-01",
      endDate: "2006-05-30",
      gpa: "Graduated",
      achievements: [
        "Completed primary education",
        "Foundation for academic journey"
      ]
    }
  ],
  certifications: [
    {
      id: "1",
      name: "Career Service Professional Eligibility",
      issuer: "Civil Service Commission",
      date: "2015-12-06",
      credentialId: "2001151205940601",
      description: "Professional eligibility for government positions in the Philippines"
    },
    {
      id: "2",
      name: "CPECB Certified Computer Engineer",
      issuer: "Computer Engineers Certification Board",
      date: "2015-01-01",
      credentialId: "00223",
      description: "Professional certification as a Computer Engineer in the Philippines"
    }
  ],
  affiliations: [
    {
      id: "1",
      organization: "Institute of Computer Engineers of the Philippines",
      role: "Lifetime Member",
      memberId: "R1-2019-001",
      status: "Active",
      description: "Professional organization for computer engineers in the Philippines"
    }
  ],
  conferences: [
    {
      id: "1",
      title: "14th International Conference on Software and Computer Applications (ICSCA 2025)",
      type: "International",
      role: "Presenter",
      date: "2025-02-20",
      location: "Kuala Lumpur, Malaysia",
      description: "Presented research on software and computer applications"
    },
    {
      id: "2",
      title: "ICPEP.SE Seminar: Smart AI, Smarter World: Advancing Sustainability Through Innovation",
      type: "International",
      role: "Speaker",
      date: "2025-03-19",
      location: "MMSU, Philippines",
      description: "Delivered keynote presentation on AI and sustainability"
    },
    {
      id: "3",
      title: "11th Engineering Research and Development for Technology Congress",
      type: "National",
      role: "Participant",
      date: "2023-11-23",
      location: "Philippines",
      description: "Participated in national engineering research congress"
    },
    {
      id: "4",
      title: "2nd International Convention and 10th National Convention of ICPEP",
      type: "International",
      role: "Participant",
      date: "2022-08-11",
      location: "Philippines",
      description: "Attended international computer engineering convention"
    },
    {
      id: "5",
      title: "Business Innovation and Engineering Conference 2020",
      type: "International",
      role: "Presenter",
      date: "2020-07-01",
      location: "Online",
      description: "Presented research on business innovation and engineering"
    },
    {
      id: "6",
      title: "5th Industry, Energy and Emerging Technology Research and Development Symposium",
      type: "Regional",
      role: "Presenter",
      date: "2019-10-22",
      location: "Philippines",
      description: "Presented research on industry and energy technology"
    }
  ],
  trainings: [
    {
      id: "1",
      title: "Basic Drone Familiarization and Basic Operation of DJI Mavic 3 Pro",
      date: "2025-06-03",
      duration: "3 days",
      provider: "AERO",
      description: "Comprehensive training on drone operation and aerial photography"
    },
    {
      id: "2",
      title: "The Solar PV Systems and Benefits to The Business and Environment",
      date: "2022-04-23",
      duration: "1 day",
      provider: "MMSU",
      description: "Training on solar photovoltaic systems and environmental benefits"
    },
    {
      id: "3",
      title: "Python Programming Essentials",
      date: "2021-05-17",
      duration: "12 days",
      provider: "MMSU",
      description: "Comprehensive Python programming course covering fundamentals to advanced topics"
    },
    {
      id: "4",
      title: "Practical Hands-on Training Skills on Ethical Hacking",
      date: "2021-11-01",
      duration: "1 month",
      provider: "MMSU",
      description: "Skills development for Computer Engineering professionals in cybersecurity"
    },
    {
      id: "5",
      title: "Renewable Energy Smart Grid Applications",
      date: "2019-07-30",
      duration: "4 days",
      provider: "MMSU",
      description: "Training on smart grid applications in renewable energy systems"
    },
    {
      id: "6",
      title: "Joint International Capability-Building Workshop on Renewable Energy Technologies",
      date: "2018-05-14",
      duration: "16 days",
      provider: "International",
      description: "International workshop on renewable energy technologies and applications"
    }
  ]
};
