import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Марки, с които работим (Gree, Crystal, …). */
const brands = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/brands" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string().optional(),
    website: z.url().optional(),
    order: z.number().default(100),
  }),
});

/**
 * Продукт = серия (напр. „Gree Amber“) с един или повече варианти по мощност.
 * Цените са в евро; празна цена означава „По запитване“.
 */
const products = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      brand: reference("brands"),
      category: z.enum(["klimatik", "termopompa"]),
      type: z.string().optional(),
      summary: z.string(),
      image: image().optional(),
      features: z.array(z.string()).default([]),
      energyClassCooling: z.string().optional(),
      energyClassHeating: z.string().optional(),
      warrantyYears: z.number().optional(),
      installationIncluded: z.boolean().default(false),
      variants: z
        .array(
          z.object({
            name: z.string(),
            capacity: z.string().optional(),
            model: z.string().optional(),
            price: z.number().nullish(),
            note: z.string().optional(),
          }),
        )
        .min(1),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

/** Услуги – доставка, монтаж, профилактика, сервиз. */
const services = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    icon: z.enum(["truck", "wrench", "sparkles", "shield", "flame", "snowflake"]),
    prices: z
      .array(
        z.object({
          label: z.string(),
          price: z.number().nullish(),
          note: z.string().optional(),
        }),
      )
      .default([]),
    order: z.number().default(100),
  }),
});

/** Въпроси и отговори – страница /vaprosi и FAQPage за Google. */
const faq = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/faq" }),
  schema: z.object({
    question: z.string(),
    order: z.number().default(100),
    /** Показвай и на началната страница */
    featured: z.boolean().default(false),
  }),
});

export const collections = { brands, products, services, faq };
