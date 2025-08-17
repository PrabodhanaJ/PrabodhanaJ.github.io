// src/app/data/profile-data.ts
export interface Education {
  institution: string;
  degree: string;
  duration: string;
  details: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface ProfileData {
  education: Education[];
  experience: Experience[];
  certifications: Certification[];
}

export const PROFILE_DATA: ProfileData = {
  education: [
    {
      institution: "University of Sri Jayewardenepura",
      degree: "BSc of Engineering (Honors) in Computer Engineering",
      duration: "2019-2023",
      details: [
        "Minor: Data Management",
        "Relevant coursework: Machine Learning, Data Structures, Web Development"
      ]
    },
    {
      institution: "G.C.E. Advanced Level",
      degree: "Physical Science Stream",
      duration: "2018",
      details: [
        "Results: 1A, 2Bs",
        "District Rank: 12"
      ]
    }
  ],
  experience: [
    {
      role: "Freelance Developer",
      company: "Self-employed",
      duration: "2024-Present",
      responsibilities: [
        "Developed responsive web interfaces using Angular",
        "Built RESTful APIs with Spring Boot",
        "Implemented microservice architectures"
      ],
      technologies: ["Angular", "Spring Boot", "Java", "MySQL"]
    },
    {
      role: "Software Engineering Intern",
      company: "Cyber Craft (PVT) LTD",
      duration: "Apr 2023-Nov 2023",
      responsibilities: [
        "Full-stack web development projects",
        "Collaborated in agile teams",
        "Debugging and testing applications"
      ],
      technologies: ["React", "PHP", "ASP.NET", "WordPress"]
    }
  ],
  certifications: [
    {
      title: "Master C++",
      issuer: "LinkedIn Learning",
      date: "2023"
    },
    {
      title: "Deep Learning for Beginners in Python",
      issuer: "Udemy",
      date: "2023"
    },
    {
      title: "Getting Started with AI and Machine Learning",
      issuer: "LinkedIn Learning",
      date: "2023"
    }
  ]
};