import { 
  Briefcase, 
  Code, 
  Database, 
  Brain, 
  BarChart3, 
  Smartphone,
  Globe,
  Shield
} from 'lucide-react'
import { LucideIcon } from 'lucide-react'

export interface Resource {
  title: string
  url: string
  type: 'course' | 'book' | 'article' | 'video' | 'tool'
}

export interface Topic {
  title: string
  description: string
  duration: string
  resources: Resource[]
}

export interface Phase {
  name: string
  duration: string
  topics: Topic[]
}

export interface CareerDomain {
  id: string
  name: string
  description: string
  duration: string
  icon: LucideIcon
  phases: Phase[]
}

export const careerDomains: CareerDomain[] = [
  {
    id: 'product-management',
    name: 'Product Management',
    description: 'Learn to build products that users love and drive business growth',
    duration: '6-12 months',
    icon: Briefcase,
    phases: [
      {
        name: 'Foundation',
        duration: '2-3 months',
        topics: [
          {
            title: 'Product Management Fundamentals',
            description: 'Understand the role of a PM, product lifecycle, and core responsibilities',
            duration: '2 weeks',
            resources: [
              { title: 'Inspired by Marty Cagan', url: 'https://www.amazon.com/Inspired-Create-Tech-Products-Customers/dp/1119387507', type: 'book' },
              { title: 'Product Management 101', url: 'https://www.coursera.org/learn/product-management', type: 'course' },
              { title: 'What is Product Management?', url: 'https://www.productplan.com/glossary/product-management/', type: 'article' }
            ]
          },
          {
            title: 'User Research & Personas',
            description: 'Learn to conduct user interviews, create personas, and understand user needs',
            duration: '2 weeks',
            resources: [
              { title: 'The Mom Test', url: 'https://www.amazon.com/Mom-Test-customers-business-everyone/dp/1492180742', type: 'book' },
              { title: 'User Research Methods', url: 'https://www.nngroup.com/articles/which-ux-research-methods/', type: 'article' }
            ]
          },
          {
            title: 'Agile & Scrum',
            description: 'Master agile methodologies, sprints, and working with engineering teams',
            duration: '2 weeks',
            resources: [
              { title: 'Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html', type: 'article' },
              { title: 'Agile Product Management', url: 'https://www.coursera.org/learn/agile-product-management', type: 'course' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '2-3 months',
        topics: [
          {
            title: 'Product Strategy & Roadmapping',
            description: 'Develop product vision, strategy, and create effective roadmaps',
            duration: '3 weeks',
            resources: [
              { title: 'Product Roadmaps Relaunched', url: 'https://www.amazon.com/Product-Roadmaps-Relaunched-Direction-Uncertainty/dp/149197172X', type: 'book' },
              { title: 'Roadmapping Best Practices', url: 'https://www.productplan.com/learn/product-roadmap/', type: 'article' }
            ]
          },
          {
            title: 'Metrics & Analytics',
            description: 'Learn to define KPIs, track metrics, and make data-driven decisions',
            duration: '3 weeks',
            resources: [
              { title: 'Lean Analytics', url: 'https://www.amazon.com/Lean-Analytics-Better-Startup-Faster/dp/1449335675', type: 'book' },
              { title: 'Product Metrics Guide', url: 'https://amplitude.com/blog/product-metrics', type: 'article' }
            ]
          },
          {
            title: 'Wireframing & Prototyping',
            description: 'Create wireframes, prototypes, and work with design teams',
            duration: '2 weeks',
            resources: [
              { title: 'Figma', url: 'https://www.figma.com/', type: 'tool' },
              { title: 'Balsamiq', url: 'https://balsamiq.com/', type: 'tool' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '2-3 months',
        topics: [
          {
            title: 'Stakeholder Management',
            description: 'Learn to communicate with executives, engineers, designers, and customers',
            duration: '2 weeks',
            resources: [
              { title: 'Crucial Conversations', url: 'https://www.amazon.com/Crucial-Conversations-Tools-Talking-Stakes/dp/1469266822', type: 'book' }
            ]
          },
          {
            title: 'Go-to-Market Strategy',
            description: 'Plan product launches, pricing, and marketing strategies',
            duration: '3 weeks',
            resources: [
              { title: 'Crossing the Chasm', url: 'https://www.amazon.com/Crossing-Chasm-3rd-Disruptive-Mainstream/dp/0062292986', type: 'book' }
            ]
          },
          {
            title: 'Portfolio Building',
            description: 'Build case studies, create a portfolio, and prepare for interviews',
            duration: '3 weeks',
            resources: [
              { title: 'PM Interview Prep', url: 'https://www.productmanagerhq.com/pm-interview-questions/', type: 'article' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'project-management',
    name: 'Project Management',
    description: 'Lead teams, manage schedules, and deliver projects on time and on budget',
    duration: '5-9 months',
    icon: Globe,
    phases: [
      {
        name: 'Foundation',
        duration: '2-3 months',
        topics: [
          {
            title: 'Project Management Basics',
            description: 'Learn project lifecycles, PM roles, and core terminology',
            duration: '3 weeks',
            resources: [
              { title: 'PMBOK Guide (Essentials)', url: 'https://www.pmi.org/pmbok-guide-standards/foundational/pmbok', type: 'article' },
              { title: 'Introduction to Project Management', url: 'https://www.coursera.org/learn/project-management-principles', type: 'course' }
            ]
          },
          {
            title: 'Planning & Scheduling',
            description: 'Create project charters, scopes, and realistic schedules',
            duration: '3 weeks',
            resources: [
              { title: 'Project Planning Templates', url: 'https://www.smartsheet.com/all-templates', type: 'tool' },
              { title: 'Work Breakdown Structures', url: 'https://www.pmi.org/learning/library/work-breakdown-structure-uses-8269', type: 'article' }
            ]
          },
          {
            title: 'Stakeholder & Communication',
            description: 'Run effective meetings, status updates, and stakeholder alignment',
            duration: '2 weeks',
            resources: [
              { title: 'Crucial Conversations', url: 'https://www.amazon.com/Crucial-Conversations-Tools-Talking-Stakes/dp/1469266822', type: 'book' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '2-3 months',
        topics: [
          {
            title: 'Risk & Change Management',
            description: 'Identify risks, manage change requests, and keep projects on track',
            duration: '3 weeks',
            resources: [
              { title: 'Risk Management Basics', url: 'https://www.cio.com/article/243828/what-is-risk-management-and-why-is-it-important.html', type: 'article' },
              { title: 'Change Control Guide', url: 'https://www.atlassian.com/itsm/change-management', type: 'article' }
            ]
          },
          {
            title: 'Agile & Hybrid Delivery',
            description: 'Apply Scrum, Kanban, and hybrid approaches to deliver iteratively',
            duration: '4 weeks',
            resources: [
              { title: 'Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html', type: 'article' },
              { title: 'Kanban 101', url: 'https://kanbanize.com/kanban-resources/getting-started/what-is-kanban', type: 'article' }
            ]
          },
          {
            title: 'Tools & Collaboration',
            description: 'Use Jira, Trello, and documentation tools to coordinate teams',
            duration: '3 weeks',
            resources: [
              { title: 'Jira Fundamentals', url: 'https://learn.atlassian.com/student/path/978374', type: 'course' },
              { title: 'Trello Templates', url: 'https://trello.com/templates', type: 'tool' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '1-3 months',
        topics: [
          {
            title: 'Budgeting & Procurement',
            description: 'Build budgets, track burn, and work with vendors',
            duration: '3 weeks',
            resources: [
              { title: 'Project Budgeting Basics', url: 'https://www.projectmanager.com/blog/project-budget', type: 'article' }
            ]
          },
          {
            title: 'Leadership & People Management',
            description: 'Motivate teams, resolve conflicts, and coach contributors',
            duration: '3 weeks',
            resources: [
              { title: 'The Manager\'s Path', url: 'https://www.amazon.com/Managers-Path-Leaders-Navigating-Growth/dp/1491973897', type: 'book' }
            ]
          },
          {
            title: 'Certification & Portfolio',
            description: 'Prepare for PMP/Prince2 and build case-study portfolios',
            duration: '3 weeks',
            resources: [
              { title: 'PMP Exam Content Outline', url: 'https://www.pmi.org/certifications/project-management-pmp/earn-the-pmp/how-to-apply', type: 'article' },
              { title: 'Prince2 Overview', url: 'https://www.axelos.com/certifications/propath/project-management', type: 'article' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'backend-development',
    name: 'Backend Development',
    description: 'Master server-side development, APIs, databases, and system design',
    duration: '8-12 months',
    icon: Code,
    phases: [
      {
        name: 'Foundation',
        duration: '3-4 months',
        topics: [
          {
            title: 'Programming Fundamentals',
            description: 'Learn a backend language (Python, Node.js, Java, or Go)',
            duration: '4 weeks',
            resources: [
              { title: 'Python for Everybody', url: 'https://www.coursera.org/specializations/python', type: 'course' },
              { title: 'The Complete Node.js Developer Course', url: 'https://www.udemy.com/course/the-complete-nodejs-developer-course-2/', type: 'course' }
            ]
          },
          {
            title: 'Data Structures & Algorithms',
            description: 'Master fundamental algorithms and data structures',
            duration: '6 weeks',
            resources: [
              { title: 'LeetCode', url: 'https://leetcode.com/', type: 'tool' },
              { title: 'Algorithms Specialization', url: 'https://www.coursera.org/specializations/algorithms', type: 'course' }
            ]
          },
          {
            title: 'Version Control (Git)',
            description: 'Learn Git, GitHub, and collaborative development workflows',
            duration: '2 weeks',
            resources: [
              { title: 'Git Documentation', url: 'https://git-scm.com/doc', type: 'article' },
              { title: 'Git & GitHub Crash Course', url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', type: 'video' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '3-4 months',
        topics: [
          {
            title: 'RESTful APIs',
            description: 'Design and build REST APIs, understand HTTP, status codes, and API best practices',
            duration: '4 weeks',
            resources: [
              { title: 'REST API Design', url: 'https://restfulapi.net/', type: 'article' },
              { title: 'Building REST APIs with Node.js', url: 'https://www.coursera.org/learn/building-rest-apis', type: 'course' }
            ]
          },
          {
            title: 'Databases',
            description: 'Learn SQL, database design, and work with PostgreSQL, MySQL, or MongoDB',
            duration: '5 weeks',
            resources: [
              { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/', type: 'article' },
              { title: 'MongoDB University', url: 'https://university.mongodb.com/', type: 'course' }
            ]
          },
          {
            title: 'Authentication & Security',
            description: 'Implement JWT, OAuth, password hashing, and security best practices',
            duration: '3 weeks',
            resources: [
              { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', type: 'article' },
              { title: 'JWT.io', url: 'https://jwt.io/', type: 'tool' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '2-4 months',
        topics: [
          {
            title: 'System Design',
            description: 'Design scalable systems, understand microservices, load balancing, and caching',
            duration: '6 weeks',
            resources: [
              { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'article' },
              { title: 'Designing Data-Intensive Applications', url: 'https://www.amazon.com/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/1449373321', type: 'book' }
            ]
          },
          {
            title: 'DevOps & Deployment',
            description: 'Learn Docker, Kubernetes, CI/CD, and cloud platforms (AWS, GCP, Azure)',
            duration: '5 weeks',
            resources: [
              { title: 'Docker Documentation', url: 'https://docs.docker.com/', type: 'article' },
              { title: 'AWS Certified Solutions Architect', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/', type: 'course' }
            ]
          },
          {
            title: 'Testing & Best Practices',
            description: 'Write unit tests, integration tests, and follow coding best practices',
            duration: '3 weeks',
            resources: [
              { title: 'Test-Driven Development', url: 'https://www.amazon.com/Test-Driven-Development-Kent-Beck/dp/0321146530', type: 'book' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'data-science',
    name: 'Data Science',
    description: 'Analyze data, build models, and extract insights to drive decisions',
    duration: '10-14 months',
    icon: Database,
    phases: [
      {
        name: 'Foundation',
        duration: '3-4 months',
        topics: [
          {
            title: 'Python for Data Science',
            description: 'Master Python, NumPy, Pandas, and data manipulation',
            duration: '6 weeks',
            resources: [
              { title: 'Python for Data Science', url: 'https://www.coursera.org/specializations/python-for-applied-data-science', type: 'course' },
              { title: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/', type: 'article' }
            ]
          },
          {
            title: 'Statistics & Mathematics',
            description: 'Learn probability, statistics, linear algebra, and calculus fundamentals',
            duration: '6 weeks',
            resources: [
              { title: 'Introduction to Statistics', url: 'https://www.coursera.org/learn/introduction-statistics', type: 'course' },
              { title: 'Khan Academy Statistics', url: 'https://www.khanacademy.org/math/statistics-probability', type: 'course' }
            ]
          },
          {
            title: 'Data Visualization',
            description: 'Create compelling visualizations with Matplotlib, Seaborn, and Tableau',
            duration: '4 weeks',
            resources: [
              { title: 'Data Visualization with Python', url: 'https://www.coursera.org/learn/python-for-data-visualization', type: 'course' },
              { title: 'Tableau Public', url: 'https://public.tableau.com/', type: 'tool' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '3-4 months',
        topics: [
          {
            title: 'Machine Learning Fundamentals',
            description: 'Learn supervised and unsupervised learning, regression, classification, and clustering',
            duration: '6 weeks',
            resources: [
              { title: 'Machine Learning by Andrew Ng', url: 'https://www.coursera.org/learn/machine-learning', type: 'course' },
              { title: 'Scikit-learn Documentation', url: 'https://scikit-learn.org/stable/', type: 'article' }
            ]
          },
          {
            title: 'SQL & Databases',
            description: 'Query databases, work with large datasets, and understand data warehousing',
            duration: '4 weeks',
            resources: [
              { title: 'SQL for Data Science', url: 'https://www.coursera.org/learn/sql-for-data-science', type: 'course' },
              { title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', type: 'article' }
            ]
          },
          {
            title: 'Data Cleaning & ETL',
            description: 'Clean messy data, handle missing values, and build ETL pipelines',
            duration: '4 weeks',
            resources: [
              { title: 'Data Cleaning Best Practices', url: 'https://www.kaggle.com/learn/data-cleaning', type: 'course' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '3-4 months',
        topics: [
          {
            title: 'Deep Learning',
            description: 'Neural networks, CNNs, RNNs, and frameworks like TensorFlow and PyTorch',
            duration: '6 weeks',
            resources: [
              { title: 'Deep Learning Specialization', url: 'https://www.coursera.org/specializations/deep-learning', type: 'course' },
              { title: 'Fast.ai', url: 'https://www.fast.ai/', type: 'course' }
            ]
          },
          {
            title: 'Big Data Technologies',
            description: 'Work with Spark, Hadoop, and cloud platforms for big data processing',
            duration: '5 weeks',
            resources: [
              { title: 'Apache Spark', url: 'https://spark.apache.org/docs/latest/', type: 'article' },
              { title: 'Big Data Specialization', url: 'https://www.coursera.org/specializations/big-data', type: 'course' }
            ]
          },
          {
            title: 'MLOps & Deployment',
            description: 'Deploy models, build ML pipelines, and monitor production systems',
            duration: '4 weeks',
            resources: [
              { title: 'MLOps Fundamentals', url: 'https://www.coursera.org/learn/mlops-fundamentals', type: 'course' },
              { title: 'MLflow', url: 'https://mlflow.org/', type: 'tool' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    description: 'Build intelligent systems with cutting-edge AI and ML technologies',
    duration: '12-16 months',
    icon: Brain,
    phases: [
      {
        name: 'Foundation',
        duration: '4-5 months',
        topics: [
          {
            title: 'Python & Mathematics',
            description: 'Master Python, linear algebra, calculus, and probability theory',
            duration: '8 weeks',
            resources: [
              { title: 'Mathematics for Machine Learning', url: 'https://www.coursera.org/specializations/mathematics-machine-learning', type: 'course' },
              { title: 'Python for Data Science', url: 'https://www.coursera.org/specializations/python-for-applied-data-science', type: 'course' }
            ]
          },
          {
            title: 'Machine Learning Basics',
            description: 'Learn supervised learning, unsupervised learning, and model evaluation',
            duration: '6 weeks',
            resources: [
              { title: 'Machine Learning by Andrew Ng', url: 'https://www.coursera.org/learn/machine-learning', type: 'course' },
              { title: 'Hands-On Machine Learning', url: 'https://www.amazon.com/Hands-Machine-Learning-Scikit-Learn-TensorFlow/dp/1492032646', type: 'book' }
            ]
          },
          {
            title: 'Deep Learning Fundamentals',
            description: 'Neural networks, backpropagation, and activation functions',
            duration: '6 weeks',
            resources: [
              { title: 'Neural Networks and Deep Learning', url: 'https://www.coursera.org/learn/neural-networks-deep-learning', type: 'course' },
              { title: 'Deep Learning Book', url: 'https://www.deeplearningbook.org/', type: 'book' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '4-5 months',
        topics: [
          {
            title: 'Computer Vision',
            description: 'CNNs, image classification, object detection, and transfer learning',
            duration: '6 weeks',
            resources: [
              { title: 'Convolutional Neural Networks', url: 'https://www.coursera.org/learn/convolutional-neural-networks', type: 'course' },
              { title: 'Fast.ai Computer Vision', url: 'https://course.fast.ai/', type: 'course' }
            ]
          },
          {
            title: 'Natural Language Processing',
            description: 'Text processing, transformers, BERT, GPT, and language models',
            duration: '6 weeks',
            resources: [
              { title: 'NLP Specialization', url: 'https://www.coursera.org/specializations/natural-language-processing', type: 'course' },
              { title: 'Hugging Face', url: 'https://huggingface.co/', type: 'tool' }
            ]
          },
          {
            title: 'Reinforcement Learning',
            description: 'Q-learning, policy gradients, and deep RL algorithms',
            duration: '6 weeks',
            resources: [
              { title: 'Reinforcement Learning Specialization', url: 'https://www.coursera.org/specializations/reinforcement-learning', type: 'course' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '3-4 months',
        topics: [
          {
            title: 'Advanced Deep Learning',
            description: 'GANs, VAEs, attention mechanisms, and transformer architectures',
            duration: '6 weeks',
            resources: [
              { title: 'Generative Adversarial Networks', url: 'https://www.coursera.org/learn/build-basic-generative-adversarial-networks-gans', type: 'course' },
              { title: 'Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762', type: 'article' }
            ]
          },
          {
            title: 'MLOps & Production',
            description: 'Model deployment, monitoring, and scaling ML systems',
            duration: '5 weeks',
            resources: [
              { title: 'MLOps Specialization', url: 'https://www.coursera.org/specializations/mlops-machine-learning-duke', type: 'course' },
              { title: 'Kubeflow', url: 'https://www.kubeflow.org/', type: 'tool' }
            ]
          },
          {
            title: 'Research & Specialization',
            description: 'Choose a specialization: LLMs, computer vision, robotics, or research',
            duration: '6 weeks',
            resources: [
              { title: 'Papers with Code', url: 'https://paperswithcode.com/', type: 'tool' },
              { title: 'arXiv', url: 'https://arxiv.org/', type: 'article' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'frontend-development',
    name: 'Frontend Development',
    description: 'Build beautiful, responsive user interfaces with modern web technologies',
    duration: '6-10 months',
    icon: Smartphone,
    phases: [
      {
        name: 'Foundation',
        duration: '2-3 months',
        topics: [
          {
            title: 'HTML, CSS & JavaScript',
            description: 'Master the fundamentals of web development',
            duration: '6 weeks',
            resources: [
              { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/', type: 'article' },
              { title: 'JavaScript.info', url: 'https://javascript.info/', type: 'article' }
            ]
          },
          {
            title: 'Responsive Design',
            description: 'Learn CSS Grid, Flexbox, and mobile-first design',
            duration: '3 weeks',
            resources: [
              { title: 'CSS Grid Guide', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/', type: 'article' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '3-4 months',
        topics: [
          {
            title: 'React or Vue.js',
            description: 'Learn modern frontend frameworks',
            duration: '6 weeks',
            resources: [
              { title: 'React Official Docs', url: 'https://react.dev/', type: 'article' },
              { title: 'Vue.js Guide', url: 'https://vuejs.org/guide/', type: 'article' }
            ]
          },
          {
            title: 'State Management',
            description: 'Redux, Context API, or Vuex',
            duration: '4 weeks',
            resources: [
              { title: 'Redux Documentation', url: 'https://redux.js.org/', type: 'article' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '2-3 months',
        topics: [
          {
            title: 'Next.js or Nuxt.js',
            description: 'Server-side rendering and full-stack frameworks',
            duration: '5 weeks',
            resources: [
              { title: 'Next.js Documentation', url: 'https://nextjs.org/docs', type: 'article' }
            ]
          },
          {
            title: 'Testing & Performance',
            description: 'Jest, React Testing Library, and optimization',
            duration: '4 weeks',
            resources: [
              { title: 'Testing Library', url: 'https://testing-library.com/', type: 'article' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'devops',
    name: 'DevOps',
    description: 'Automate infrastructure, deploy applications, and manage cloud systems',
    duration: '8-12 months',
    icon: Shield,
    phases: [
      {
        name: 'Foundation',
        duration: '3-4 months',
        topics: [
          {
            title: 'Linux & Command Line',
            description: 'Master Linux administration and shell scripting',
            duration: '4 weeks',
            resources: [
              { title: 'Linux Command Line Basics', url: 'https://www.udemy.com/course/linux-command-line-basics/', type: 'course' }
            ]
          },
          {
            title: 'Networking Fundamentals',
            description: 'Understand TCP/IP, DNS, HTTP, and network protocols',
            duration: '4 weeks',
            resources: [
              { title: 'Networking Basics', url: 'https://www.coursera.org/learn/computer-networking', type: 'course' }
            ]
          },
          {
            title: 'Cloud Platforms',
            description: 'AWS, GCP, or Azure fundamentals',
            duration: '6 weeks',
            resources: [
              { title: 'AWS Certified Cloud Practitioner', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', type: 'course' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '3-4 months',
        topics: [
          {
            title: 'Docker & Containers',
            description: 'Containerization, Dockerfiles, and container orchestration',
            duration: '4 weeks',
            resources: [
              { title: 'Docker Documentation', url: 'https://docs.docker.com/', type: 'article' }
            ]
          },
          {
            title: 'Kubernetes',
            description: 'Container orchestration and cluster management',
            duration: '5 weeks',
            resources: [
              { title: 'Kubernetes Documentation', url: 'https://kubernetes.io/docs/', type: 'article' }
            ]
          },
          {
            title: 'CI/CD Pipelines',
            description: 'Jenkins, GitHub Actions, GitLab CI',
            duration: '4 weeks',
            resources: [
              { title: 'GitHub Actions', url: 'https://docs.github.com/en/actions', type: 'article' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '2-4 months',
        topics: [
          {
            title: 'Infrastructure as Code',
            description: 'Terraform, Ansible, and CloudFormation',
            duration: '5 weeks',
            resources: [
              { title: 'Terraform Documentation', url: 'https://www.terraform.io/docs', type: 'article' }
            ]
          },
          {
            title: 'Monitoring & Logging',
            description: 'Prometheus, Grafana, ELK Stack',
            duration: '4 weeks',
            resources: [
              { title: 'Prometheus Documentation', url: 'https://prometheus.io/docs/', type: 'article' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    description: 'Plan campaigns, grow audiences, and measure performance across channels',
    duration: '5-9 months',
    icon: BarChart3,
    phases: [
      {
        name: 'Foundation',
        duration: '2-3 months',
        topics: [
          {
            title: 'Marketing Fundamentals',
            description: 'Understand funnels, positioning, and value propositions',
            duration: '3 weeks',
            resources: [
              { title: 'Kotler on Marketing (Summary)', url: 'https://www.amazon.com/Kotler-Marketing-How-Create-Win/dp/0684860341', type: 'book' },
              { title: 'Marketing Foundations', url: 'https://www.linkedin.com/learning/marketing-foundations', type: 'course' }
            ]
          },
          {
            title: 'Audience & Messaging',
            description: 'Research personas, craft messaging, and map customer journeys',
            duration: '3 weeks',
            resources: [
              { title: 'Value Proposition Canvas', url: 'https://www.strategyzer.com/canvas/value-proposition-canvas', type: 'tool' },
              { title: 'Customer Journey Mapping', url: 'https://www.nngroup.com/articles/customer-journey-mapping/', type: 'article' }
            ]
          },
          {
            title: 'Content & SEO Basics',
            description: 'Write for the web, keyword research, and on-page optimization',
            duration: '3 weeks',
            resources: [
              { title: 'Beginner\'s Guide to SEO', url: 'https://moz.com/beginners-guide-to-seo', type: 'article' },
              { title: 'Google Keyword Planner', url: 'https://ads.google.com/home/tools/keyword-planner/', type: 'tool' }
            ]
          }
        ]
      },
      {
        name: 'Intermediate',
        duration: '2-3 months',
        topics: [
          {
            title: 'Paid Media (Search & Social)',
            description: 'Run Google Ads and Meta campaigns, manage budgets, and A/B test',
            duration: '4 weeks',
            resources: [
              { title: 'Google Ads Skillshop', url: 'https://skillshop.exceedlms.com/student/catalog/list?category_ids=53-google-ads', type: 'course' },
              { title: 'Meta Blueprint', url: 'https://www.facebook.com/business/learn', type: 'course' }
            ]
          },
          {
            title: 'Analytics & Conversion Rate Optimization',
            description: 'Track events, build dashboards, and optimize landing pages',
            duration: '4 weeks',
            resources: [
              { title: 'Google Analytics Academy', url: 'https://analytics.google.com/analytics/academy/', type: 'course' },
              { title: 'CXL: Intro to CRO', url: 'https://cxl.com/institute/online-course/conversion-optimization/', type: 'course' }
            ]
          },
          {
            title: 'Email & CRM',
            description: 'Set up nurture sequences, segmentation, and deliverability basics',
            duration: '3 weeks',
            resources: [
              { title: 'HubSpot Email Marketing', url: 'https://academy.hubspot.com/courses/email-marketing', type: 'course' },
              { title: 'Newsletter Playbook', url: 'https://www.goodmarketinghq.com/newsletter-strategy-guide', type: 'article' }
            ]
          }
        ]
      },
      {
        name: 'Advanced',
        duration: '1-3 months',
        topics: [
          {
            title: 'Brand & Campaign Strategy',
            description: 'Build integrated campaigns across channels with clear KPIs',
            duration: '4 weeks',
            resources: [
              { title: 'Building a StoryBrand', url: 'https://www.amazon.com/Building-StoryBrand-Clarify-Message-Customers/dp/0718033329', type: 'book' }
            ]
          },
          {
            title: 'Marketing Automation & Ops',
            description: 'Implement automation, lead scoring, and data hygiene',
            duration: '3 weeks',
            resources: [
              { title: 'Zapier University', url: 'https://zapier.com/university', type: 'course' },
              { title: 'Marketing Ops Framework', url: 'https://marketingops.com/resources/', type: 'article' }
            ]
          },
          {
            title: 'Portfolio & Case Studies',
            description: 'Create campaign reports and ROI narratives for interviews',
            duration: '2 weeks',
            resources: [
              { title: 'Marketing Case Study Templates', url: 'https://venngage.com/blog/marketing-case-study/', type: 'article' }
            ]
          }
        ]
      }
    ]
  }
]

