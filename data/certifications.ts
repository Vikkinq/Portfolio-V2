export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  logo?: string;
  credentialUrl?: string;
};

// Replace these sample entries with your certifications.
export const certifications: Certification[] = [
  {
    name: "Web Development Certification",
    issuer: "Example Training Institute",
    issued: "March 2026",
  },
  {
    name: "Cloud Fundamentals",
    issuer: "Example Cloud Academy",
    issued: "November 2025",
  },
  {
    name: "Database Fundamentals",
    issuer: "Example Learning Center",
    issued: "July 2025",
  },
];
