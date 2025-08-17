export interface Project {
  topic: string;
  description: string[];
  links: { name: string; url: string }[];
}

export const PROJECTS: Project[] = [
  {
      topic: 'Fitzone – Fitness Management Web Application',
      description: [
        'Modern Frontend: Built with Angular, enhanced by CSS, Angular Animations, and Angular Material to deliver a responsive, user-friendly, and visually appealing interface.',
        'Robust Backend: Powered by Spring Boot, ensuring scalable, secure, and efficient handling of business logic and APIs.',
        'Database Integration: Uses MySQL for structured data storage, supporting seamless management of users, classes, memberships, and promotions.',
        'Role-Based Access Control: Implements secure authentication with distinct roles – Admin (system management), Staff (class and customer handling), and Customer (profile, bookings, memberships).',
        'Comprehensive Features: Includes a home page with key highlights, class management for scheduling and bookings, promotions for offers, and membership management for subscription tracking.'
      ],
      links: [
        { name: 'GitHub', url: 'https://github.com/PrabodhanaJ/Fitzone-Frontend.git' },
        { name: 'GitHub-Backend', url: 'https://github.com/PrabodhanaJ/Fitzone-Backend.git' }
      ]
    },
    {
      topic: 'Credit Risk Management – Machine Learning Application',
      description: [
        'Predictive Modeling: Developed an application that predicts the risk of lending money to individuals, helping financial institutions make data-driven decisions.',
        'Machine Learning Techniques: Implemented advanced algorithms using Python and TensorFlow to analyze customer data and classify credit risk levels.',
        'Data Handling & Preprocessing: Designed pipelines for data cleaning, feature engineering, and normalization to improve model accuracy and reliability.',
        'Risk Assessment Output: Provides actionable insights by categorizing borrowers into low, medium, or high-risk segments, reducing potential financial losses.',
        'Practical Application: Demonstrates the use of AI in fintech by combining predictive analytics with real-world decision-making in credit evaluation.'
      ],
      links: []
    },
    {
      topic: 'Car Park Management System with ANPR',
      description: [
        'Web-based application built using Python Flask for efficient car park management.',
        'Utilizes Automatic Number Plate Recognition (ANPR) to detect vehicles entering and exiting.',
        'Captures vehicle details in real-time and stores securely in the database.',
        'Enhances parking operations by automating entry logs and reducing manual interventions.',
        'Provides accurate vehicle tracking, improving security, convenience, and operational efficiency.'
      ],
      links: [
        { name: 'GitHub', url: 'https://github.com/PrabodhanaJ/Car-Park-Management-System-with-ANPR.git' }
      ]
    },
    {
      topic: 'Online Library Management System',
      description: [
        'Web-based application designed to streamline and digitalize core library operations.',
        'Developed using Angular for frontend and NestJS for scalable backend services.',
        'Integrated MySQL database for secure storage and retrieval of library records.',
        'Provides features for managing books, users, borrowing history, and membership details',
        'Enhances efficiency with a user-friendly interface built using HTML and CSS.'
      ],
      links: [
        { name: 'GitHub', url: 'https://github.com/PrabodhanaJ/library-system-front-end.git' }
      ]
    }
];