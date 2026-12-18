export type RegulationCategory = "Law" | "Policy" | "Others";

export type Regulation = {
  title: string;
  category: RegulationCategory;
  date: string;
};

export const regulations: Regulation[] = [
  {
    title: "Employee Code of Conduct",
    category: "Policy",
    date: "Dec 10, 2026",
  },
  {
    title: "Working Hours Regulation",
    category: "Policy",
    date: "Dec 5, 2026",
  },
  {
    title: "Leave Policy",
    category: "Policy",
    date: "Nov 28, 2026",
  },
  {
    title: "Data Protection Policy",
    category: "Law",
    date: "Nov 20, 2026",
  },
  {
    title: "Company Handbook",
    category: "Others",
    date: "Nov 12, 2026",
  },
];
