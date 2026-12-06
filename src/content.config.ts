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

/** Категории продукти (Климатици, Термопомпи, …). Името на файла е адресът: /klimatici */
const categories = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/categories" }),
  schema: z.object({
    /** Адрес на латиница (само за CMS – истинският адрес е името на файла) */
    url: z.string().optional(),
    name: z.string(),
    singular: z.string(),
    lead: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    icon: z.enum(["snowflake", "flame", "fan", "wind", "sun", "droplet", "leaf", "wrench", "sparkles", "shield"]).default("snowflake"),
    tone: z.enum(["cool", "warm", "green", "river"]).default("river"),
    menuHint: z.string().optional(),
    /** Кой бутон „Интересувам се от“ да се избере във формата */
    interest: z.string().optional(),
    showInMenu: z.boolean().default(false),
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
      category: reference("categories"),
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

/**
 * Нашите обекти – дневник на монтажите. Без точни адреси: само населено място/квартал и месец.
 * Черновите се виждат само при локална разработка.
 */
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      town: z.string(),
      neighbourhood: z.string().optional(),
      date: z.coerce.date(),
      category: reference("categories"),
      products: z.array(reference("products")).default([]),
      capacity: z.string().optional(),
      summary: z.string(),
      photos: z.array(image()).min(1),
      draft: z.boolean().default(false),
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

export const collections = { brands, categories, products, services, faq, projects };
