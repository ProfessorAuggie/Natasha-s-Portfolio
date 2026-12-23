export interface CreativeSample {
  title: string;
  category: string;
  image: string;
}

export interface CareerEntry {
  timeline: string;
  role: string;
  company: string;
  highlights: [string, string];
  links?: [string, string][];
}
