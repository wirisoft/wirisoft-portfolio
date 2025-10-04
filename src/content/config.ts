// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    shortDescription: z.string().optional(),
    startDate: z.date(),
    endDate: z.date().optional(),
    publishedDate: z.date(),
    technologies: z.array(z.string()),
    category: z.enum(['fullstack', 'backend', 'frontend', 'mobile']),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    featuredImage: z.string().optional(),
    status: z.enum(['completed', 'in-progress', 'planned', 'archived']),
    featured: z.boolean().default(false),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
    tags: z.array(z.string()).optional(),
    highlights: z.array(z.string()).optional(),
    challenges: z.array(z.string()).optional(),
    learnings: z.array(z.string()).optional(),
  })
});

export const collections = {
  'projects': projectsCollection,
};