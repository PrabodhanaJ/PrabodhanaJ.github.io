// src/app/data/contact-data.ts
export interface ContactInfo {
  email: string;
  phone: string;
  socialLinks: {
    linkedin: string;
    github: string;
    // Add others as needed
  };
}

export const CONTACT_DATA: ContactInfo = {
  email: "prabodhanaj@gmail.com",
  phone: "+94 767161985",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/jeewantha-prabodhana-463494234/", 
    github: "https://github.com/PrabodhanaJ"        
  }
};