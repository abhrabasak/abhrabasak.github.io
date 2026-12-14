import { z } from 'astro/zod';

export interface Experience {
  company: string;
  link: string;
  position: string;
  project: string;
  date: string;
  location: string;
  icon: string[];
  description: string;
}

export const zs = z.object({
  company: z.string(),
  link: z.url(),
  position: z.string(),
  project: z.string(),
  date: z.string(),
  location: z.string(),
  icon: z.array(z.string()),
  description: z.string(),
});

export type zt = z.infer<typeof zs>;
