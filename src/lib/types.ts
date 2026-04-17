export type Modality = "Remoto" | "Hibrido" | "Presencial";

export type Job = {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  area: string;
  city: string;
  state: string;
  country: string;
  modality: Modality;
  salary: string;
  salaryMin: number;
  workload: string;
  semester: string;
  language: string;
  pcd: boolean;
  stack: string[];
  tags: string[];
  description: string;
  requirements: string[];
  benefits: string[];
  source: string;
  sourceUrl: string;
  publishedAt: string;
  expiresAt: string;
};

export type Alert = {
  id: string;
  name: string;
  keywords: string;
  filters: string[];
  channels: string[];
};

export type ScrapeLog = {
  id: string;
  source: string;
  status: "online" | "warning" | "error";
  message: string;
  executedAt: string;
  collected: number;
};
