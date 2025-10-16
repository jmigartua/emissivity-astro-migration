import { defineCollection, z } from "astro:content";

const labs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    institution: z.string(),
    country: z.string(),
    city: z.string().optional(),
    lat: z.number().min(-90).max(90).optional(),
    lon: z.number().min(-180).max(180).optional(),
    contacts: z.array(z.object({
      name: z.string(),
      email: z.string().email().optional(),
      url: z.string().url().optional(),
    })).default([]),
    capabilities: z.array(z.string()).default([]),
    links: z.array(z.string().url()).default([]),
    logo: z.string().optional(),
    featured: z.boolean().optional(),
  })
});

const news = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    hero: z.string().optional(),
    summary: z.string().max(280),
  })
});

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    authors: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    hero: z.string().optional(),
    draft: z.boolean().default(false),
  })
});

const partners = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    logo: z.string().optional(),
    url: z.string().url(),
    description: z.string(),
    country: z.string(),
  })
});

export const collections = { labs, news, blog, partners };
