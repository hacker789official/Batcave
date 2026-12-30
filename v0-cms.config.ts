import { z } from "zod";
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from "v0-cms/config";

const featureSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  actionLabel: z.string().optional(),
  actionUrl: fields.url().optional(),
});

const screenshotSchema = z.object({
  src: fields.image(),
  alt: z.string().min(1),
  caption: z.string().optional(),
});

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Projects",
      schema: defaultSchema.extend({
        order: z.number().int().default(99),
        color: z.enum(["gold", "cyan"]).default("cyan"),
        category: z.string().min(1),
        platform: z.string().min(1),
        role: z.string().min(1),
        website: fields.url().optional(),
        repository: fields.url().optional(),
        callToAction: z.string().default("Explore project"),
        features: z.array(featureSchema).default([]),
        demos: z.array(featureSchema).default([]),
        gallery: z.array(screenshotSchema).default([]),
      }),
    }),
  },
});
