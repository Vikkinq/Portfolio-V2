export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  sample?: boolean;
  logo?: string;
  credentialUrl?: string;
};

// Replace these sample entries with your certifications.
export const certifications: Certification[] = [
  {
    name: "The Web Developer Bootcamp 2025",
    sample: true,
    issuer: "Udemy",
    issued: "October 2025",
    logo: "/images/udemy.png",
  },
  {
    name: "Cloud Fundamentals",
    sample: true,
    issuer: "Example Cloud Academy",
    issued: "November 2025",
  },
  {
    name: "Database Fundamentals",
    sample: true,
    issuer: "Example Learning Center",
    issued: "July 2025",
  },
];
