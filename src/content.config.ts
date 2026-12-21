import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { tagSlugs } from './data/disciplines';

const work = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.date(),
        tags: z.array(z.enum(tagSlugs)).min(1),
        description: z.string().optional(),
        cover: z.string().optional(),
        embed: z.string().url().optional(),
    }),
});

export const collections = { work };