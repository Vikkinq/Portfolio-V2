export type Publication = {
  title: string;
  type: string;
  date: string;
  venue: string;
  authors: string[];
  doi: string;
  paperUrl: string;
};

export const publications: Publication[] = [
  {
    title: "IrriGaia: IoT-Integrated Robotic System for Comparative Analysis of Mist and Drip Irrigation",
    type: "Conference Paper",
    date: "April 2025",
    venue: "2025 IEEE International Conference on Robotics and Technologies for Industrial Automation (ROBOTHIA)",
    authors: ["Stephanie Rose P. Miranda", "Angelo Regis Mabaquiao Celestino", "Fritz Symon D. Blancaflor"],
    doi: "10.1109/ROBOTHIA63806.2025.10986717",
    paperUrl: "https://www.researchgate.net/publication/391606854_IrriGaia_IoT-Integrated_Robotic_System_for_Comparative_Analysis_of_Mist_and_Drip_Irrigation",
  },
];
