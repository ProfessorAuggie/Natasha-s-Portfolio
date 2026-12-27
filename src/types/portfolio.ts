export interface CreativeSample {
  title: string;
  image: string;
}

export interface CareerEntry {
  timeline: string;
  role: string;
  company: string;
  body: string;
  contributions: { title: string; detail: string }[];
  links?: [string, string][];
  compact?: boolean;
}
