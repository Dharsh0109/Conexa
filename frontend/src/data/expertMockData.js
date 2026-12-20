// ── Centralized mock data for CONEXA Expert Dashboard ────────

export const expertProfile = {
  name: 'Dr. Priya Sharma',
  headline: 'Senior ML Engineer & Academic Mentor | Ex-Google | IIT Bombay',
  email: 'priya.sharma@example.com',
  phone: '+91 98765 43210',
  location: 'Bangalore, Karnataka',
  website: 'https://priyasharma.dev',
  linkedin: 'linkedin.com/in/priyasharma',
  avatar: 'PS',
  avatarColor: 'bg-sage-500',
  summary:
    'Passionate ML engineer with 10+ years of industry experience at Google and startups. Dedicated to bridging the gap between academia and industry by mentoring students and collaborating with institutions on cutting-edge AI/ML projects.',
  education: [
    {
      id: 1,
      degree: 'Ph.D. in Computer Science',
      institution: 'IIT Bombay',
      year: '2014',
      grade: '9.4 CGPA',
    },
    {
      id: 2,
      degree: 'B.Tech in Computer Science',
      institution: 'NIT Trichy',
      year: '2010',
      grade: '9.1 CGPA',
    },
  ],
  experience: [
    {
      id: 1,
      role: 'Senior ML Engineer',
      company: 'Google',
      duration: 'Jan 2018 – Dec 2022',
      description: 'Led ML infrastructure for Google Search ranking. Managed a team of 8 engineers.',
    },
    {
      id: 2,
      role: 'ML Research Engineer',
      company: 'Flipkart AI Labs',
      duration: 'Jun 2014 – Dec 2017',
      description: 'Built recommendation systems serving 200M+ users. Published 3 papers at NeurIPS.',
    },
  ],
  completionPercent: 82,
}

export const skillCategories = [
  {
    id: 'sql',
    category: 'SQL',
    skills: [
      { id: 1, name: 'MySQL', level: 'Expert' },
      { id: 2, name: 'PostgreSQL', level: 'Advanced' },
      { id: 3, name: 'Query Optimization', level: 'Expert' },
    ],
  },
  {
    id: 'dbms',
    category: 'DBMS',
    skills: [
      { id: 4, name: 'Database Design', level: 'Expert' },
      { id: 5, name: 'Indexing & Partitioning', level: 'Advanced' },
    ],
  },
  {
    id: 'system-design',
    category: 'System Design',
    skills: [
      { id: 6, name: 'Distributed Systems', level: 'Expert' },
      { id: 7, name: 'Microservices', level: 'Advanced' },
      { id: 8, name: 'Load Balancing', level: 'Intermediate' },
    ],
  },
  {
    id: 'fde',
    category: 'FDE',
    skills: [
      { id: 9, name: 'Feature Engineering', level: 'Expert' },
      { id: 10, name: 'Data Pipelines', level: 'Advanced' },
    ],
  },
  {
    id: 'ai',
    category: 'AI',
    skills: [
      { id: 11, name: 'Machine Learning', level: 'Expert' },
      { id: 12, name: 'Deep Learning', level: 'Expert' },
      { id: 13, name: 'NLP', level: 'Advanced' },
      { id: 14, name: 'Computer Vision', level: 'Advanced' },
    ],
  },
  {
    id: 'cloud',
    category: 'Cloud',
    skills: [
      { id: 15, name: 'Google Cloud Platform', level: 'Expert' },
      { id: 16, name: 'AWS', level: 'Advanced' },
      { id: 17, name: 'Kubernetes', level: 'Advanced' },
    ],
  },
  {
    id: 'devops',
    category: 'DevOps',
    skills: [
      { id: 18, name: 'CI/CD Pipelines', level: 'Advanced' },
      { id: 19, name: 'Docker', level: 'Expert' },
      { id: 20, name: 'Terraform', level: 'Intermediate' },
    ],
  },
  {
    id: 'security',
    category: 'Security',
    skills: [
      { id: 21, name: 'OAuth 2.0', level: 'Advanced' },
      { id: 22, name: 'Threat Modeling', level: 'Intermediate' },
    ],
  },
  {
    id: 'languages',
    category: 'Programming Languages',
    skills: [
      { id: 23, name: 'Python', level: 'Expert' },
      { id: 24, name: 'Java', level: 'Advanced' },
      { id: 25, name: 'Go', level: 'Intermediate' },
      { id: 26, name: 'C++', level: 'Advanced' },
    ],
  },
  {
    id: 'frameworks',
    category: 'Frameworks',
    skills: [
      { id: 27, name: 'TensorFlow', level: 'Expert' },
      { id: 28, name: 'PyTorch', level: 'Expert' },
      { id: 29, name: 'FastAPI', level: 'Advanced' },
      { id: 30, name: 'React', level: 'Intermediate' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Technologies',
    skills: [
      { id: 31, name: 'Git', level: 'Expert' },
      { id: 32, name: 'Jupyter', level: 'Expert' },
      { id: 33, name: 'Apache Spark', level: 'Advanced' },
      { id: 34, name: 'Airflow', level: 'Advanced' },
    ],
  },
]

export const certifications = [
  {
    id: 1,
    name: 'Google Professional ML Engineer',
    issuer: 'Google Cloud',
    credentialId: 'GCP-MLE-2023-78421',
    issueDate: '2023-03-15',
    expiryDate: '2025-03-15',
    url: 'https://cloud.google.com/certification',
    status: 'active',
  },
  {
    id: 2,
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    credentialId: 'AWS-SAA-C03-99812',
    issueDate: '2022-08-10',
    expiryDate: '2025-08-10',
    url: 'https://aws.amazon.com/certification',
    status: 'active',
  },
  {
    id: 3,
    name: 'Deep Learning Specialization',
    issuer: 'Coursera / DeepLearning.AI',
    credentialId: 'DL-SPEC-2021-44321',
    issueDate: '2021-05-20',
    expiryDate: null,
    url: 'https://coursera.org',
    status: 'active',
  },
  {
    id: 4,
    name: 'Certified Kubernetes Administrator',
    issuer: 'CNCF',
    credentialId: 'CKA-2022-11234',
    issueDate: '2022-01-12',
    expiryDate: '2024-01-12',
    url: 'https://cncf.io',
    status: 'expired',
  },
]

export const projects = [
  {
    id: 1,
    title: 'Real-Time Fraud Detection System',
    description:
      'Built an end-to-end ML pipeline for detecting fraudulent transactions in real time using streaming data from Kafka. Achieved 99.2% precision with sub-100ms latency.',
    technologies: ['Python', 'TensorFlow', 'Kafka', 'GCP', 'BigQuery'],
    githubUrl: 'https://github.com/priyasharma/fraud-detection',
    liveUrl: 'https://fraud-demo.priyasharma.dev',
    status: 'completed',
    year: '2023',
  },
  {
    id: 2,
    title: 'Academic NLP Research Assistant',
    description:
      'An LLM-powered tool that helps students summarize research papers, generate citations, and identify knowledge gaps. Used by 3 IIT labs.',
    technologies: ['Python', 'PyTorch', 'HuggingFace', 'FastAPI', 'React'],
    githubUrl: 'https://github.com/priyasharma/nlp-research-assistant',
    liveUrl: '',
    status: 'active',
    year: '2024',
  },
  {
    id: 3,
    title: 'Distributed Model Training Framework',
    description:
      'Open-source framework for distributed ML training across heterogeneous GPU clusters. 1.2k GitHub stars.',
    technologies: ['Python', 'PyTorch', 'Kubernetes', 'gRPC', 'Docker'],
    githubUrl: 'https://github.com/priyasharma/dist-train',
    liveUrl: '',
    status: 'active',
    year: '2022',
  },
]

export const githubData = {
  username: 'priyasharma',
  bio: 'ML Engineer | Open Source Contributor | Academic Mentor',
  followers: 1240,
  following: 180,
  publicRepos: 34,
  stars: 2800,
  contributions: 847,
  joinedYear: '2013',
  topLanguages: [
    { name: 'Python', percent: 68, color: 'bg-sage-500' },
    { name: 'Go', percent: 14, color: 'bg-moss-500' },
    { name: 'JavaScript', percent: 10, color: 'bg-terracotta-400' },
    { name: 'C++', percent: 8, color: 'bg-sand-400' },
  ],
  pinnedRepos: [
    {
      id: 1,
      name: 'fraud-detection',
      description: 'Real-time fraud detection using streaming ML pipelines on GCP.',
      stars: 312,
      forks: 87,
      language: 'Python',
      updatedAt: '2 days ago',
    },
    {
      id: 2,
      name: 'dist-train',
      description: 'Distributed ML training framework for heterogeneous GPU clusters.',
      stars: 1200,
      forks: 234,
      language: 'Python',
      updatedAt: '1 week ago',
    },
    {
      id: 3,
      name: 'nlp-research-assistant',
      description: 'LLM-powered academic research assistant for students.',
      stars: 445,
      forks: 102,
      language: 'Python',
      updatedAt: '3 days ago',
    },
    {
      id: 4,
      name: 'ml-interview-prep',
      description: 'Curated ML interview questions with solutions and explanations.',
      stars: 843,
      forks: 310,
      language: 'Jupyter Notebook',
      updatedAt: '5 days ago',
    },
  ],
}

export const verificationSteps = [
  {
    id: 1,
    label: 'Profile Submitted',
    description: 'Your profile and basic details have been submitted for review.',
    status: 'completed',
    date: '12 Jan 2024',
  },
  {
    id: 2,
    label: 'Document Review',
    description: 'Our team is reviewing your uploaded credentials and certificates.',
    status: 'completed',
    date: '15 Jan 2024',
  },
  {
    id: 3,
    label: 'Initial Admin Review',
    description: 'An admin has reviewed your profile and approved it for the next stage.',
    status: 'completed',
    date: '18 Jan 2024',
  },
  {
    id: 4,
    label: 'College Interview Pending',
    description: 'Waiting for a college to schedule a technical interview with you.',
    status: 'completed',
    date: '22 Jan 2024',
  },
  {
    id: 5,
    label: 'Interview Scheduled',
    description: 'Your interview has been scheduled with IIT Bangalore.',
    status: 'current',
    date: '28 Jan 2024',
  },
  {
    id: 6,
    label: 'Interview Completed',
    description: 'Complete the interview to proceed to final verification.',
    status: 'upcoming',
    date: null,
  },
  {
    id: 7,
    label: 'Final Verification',
    description: 'CONEXA team issues your Verified Expert badge.',
    status: 'upcoming',
    date: null,
  },
]

export const opportunities = [
  {
    id: 1,
    college: 'IIT Bangalore',
    department: 'Computer Science & Engineering',
    role: 'ML Project Mentor',
    type: 'Project Mentoring',
    duration: '6 months',
    budget: '₹80,000',
    postedDate: '20 Jan 2024',
    deadline: '05 Feb 2024',
    status: 'applied',
    description:
      'Guide 4th-year students on a real-world ML project involving NLP and recommendation systems. Weekly check-ins required.',
    tags: ['Machine Learning', 'NLP', 'Python'],
  },
  {
    id: 2,
    college: 'NIT Trichy',
    department: 'Information Technology',
    role: 'Cloud Architecture Workshop',
    type: 'Workshop',
    duration: '3 days',
    budget: '₹45,000',
    postedDate: '22 Jan 2024',
    deadline: '10 Feb 2024',
    status: 'shortlisted',
    description:
      'Deliver a 3-day intensive workshop on cloud-native architecture, Kubernetes, and CI/CD pipelines for final-year students.',
    tags: ['Cloud', 'Kubernetes', 'DevOps'],
  },
  {
    id: 3,
    college: 'BITS Pilani',
    department: 'Electronics & Computer Science',
    role: 'AI Guest Lecturer',
    type: 'Guest Lecture',
    duration: '2 hours',
    budget: '₹15,000',
    postedDate: '25 Jan 2024',
    deadline: '12 Feb 2024',
    status: 'new',
    description:
      'Deliver a guest lecture on the current state of Generative AI and its applications in industry.',
    tags: ['AI', 'Generative AI', 'LLMs'],
  },
  {
    id: 4,
    college: 'VIT Vellore',
    department: 'School of Computing',
    role: 'Curriculum Design Consultant',
    type: 'Curriculum Design',
    duration: '1 month',
    budget: '₹60,000',
    postedDate: '18 Jan 2024',
    deadline: '01 Feb 2024',
    status: 'rejected',
    description:
      'Help redesign the ML and Data Science curriculum to align with current industry standards.',
    tags: ['ML', 'Data Science', 'Curriculum'],
  },
]

export const interviews = [
  {
    id: 1,
    college: 'IIT Bangalore',
    department: 'CSE Department',
    interviewer: 'Prof. Ramesh Kumar',
    role: 'ML Project Mentor',
    date: '2024-02-05',
    time: '10:30 AM',
    duration: '45 minutes',
    mode: 'In-Person',
    location: 'Faculty Block, Room 204, IIT Bangalore Campus, Bengaluru – 560012',
    status: 'confirmed',
    notes: 'Bring printed copies of your certifications and a portfolio summary.',
  },
  {
    id: 2,
    college: 'NIT Trichy',
    department: 'IT Department',
    interviewer: 'Dr. Anitha Rajan',
    role: 'Cloud Architecture Workshop',
    date: '2024-02-12',
    time: '02:00 PM',
    duration: '30 minutes',
    mode: 'In-Person',
    location: 'Admin Block, Conference Room 1, NIT Trichy Campus, Tiruchirappalli – 620015',
    status: 'pending',
    notes: 'Prepare a brief workshop outline to present during the interview.',
  },
]

export const notifications = [
  { id: 1, type: 'success', title: 'Shortlisted!', body: 'You have been shortlisted for the Cloud Architecture Workshop at NIT Trichy.', time: '2 hours ago', read: false },
  { id: 2, type: 'info',    title: 'Interview Confirmed', body: 'Your interview with IIT Bangalore is confirmed for Feb 5 at 10:30 AM.', time: '5 hours ago', read: false },
  { id: 3, type: 'warning', title: 'Document Expiring', body: 'Your CKA certification expired on Jan 12, 2024. Please renew and re-upload.', time: '1 day ago', read: false },
  { id: 4, type: 'info',    title: 'New Opportunity', body: 'BITS Pilani posted a new AI Guest Lecture opportunity matching your profile.', time: '2 days ago', read: true },
  { id: 5, type: 'success', title: 'Profile Approved', body: 'Your profile passed the Initial Admin Review stage. Moving to interview scheduling.', time: '3 days ago', read: true },
  { id: 6, type: 'info',    title: 'Profile View', body: 'VIT Vellore viewed your profile 3 times in the last 24 hours.', time: '4 days ago', read: true },
]

export const recentActivity = [
  { id: 1, action: 'Applied to ML Project Mentor at IIT Bangalore', time: '3 days ago', icon: 'apply' },
  { id: 2, action: 'Uploaded Google Cloud ML Engineer certificate', time: '5 days ago', icon: 'upload' },
  { id: 3, action: 'Updated Skills — added PyTorch and HuggingFace', time: '1 week ago', icon: 'skill' },
  { id: 4, action: 'Profile passed Document Review stage', time: '10 days ago', icon: 'verify' },
  { id: 5, action: 'Added project: Academic NLP Research Assistant', time: '2 weeks ago', icon: 'project' },
]
