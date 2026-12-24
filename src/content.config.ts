import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** CMS записва празните полета като "" или null – приемаме ги като липсващи, за да не спират build-а. */
const blank = <T extends z.ZodType>(schema: T) => z.preprocess((v) => (v === "" || v === null ? undefined : v), schema.optional());
const text = () => blank(z.string());

/** Марки, с които работим. */
const brands = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/brands" }),
  schema: z.object({
    name: z.string(),
    tagline: text(),
    website: text(),
    order: blank(z.number()).transform((v) => v ?? 100),
  }),
});

/** Категории продукти (Климатици, Термопомпи, …). Името на файла е адресът: /klimatici */
const categories = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/categories" }),
  schema: z.object({
    /** Адрес на латиница (само за CMS – истинският адрес е името на файла) */
    url: text(),
    name: z.string(),
    singular: z.string(),
    lead: text(),
    seoTitle: text(),
    seoDescription: text(),
    icon: z.enum(["snowflake", "flame", "fan", "wind", "sun", "droplet", "leaf", "wrench", "sparkles", "shield"]).default("snowflake"),
    tone: z.enum(["cool", "warm", "green", "river"]).default("river"),
    menuHint: text(),
    /** Кой бутон „Интересувам се от“ да се избере във формата */
    interest: text(),
    showInMenu: z.boolean().default(false),
    order: blank(z.number()).transform((v) => v ?? 100),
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
      type: text(),
      summary: z.string(),
      image: blank(image()),
      features: z.array(z.string()).default([]),
      energyClassCooling: text(),
      energyClassHeating: text(),
      warrantyYears: blank(z.number()),
      installationIncluded: z.boolean().default(false),
      variants: z
        .array(
          z.object({
            name: z.string(),
            capacity: text(),
            model: text(),
            price: blank(z.number()),
            note: text(),
          }),
        )
        .min(1),
      featured: z.boolean().default(false),
      order: blank(z.number()).transform((v) => v ?? 100),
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
          price: blank(z.number()),
          note: text(),
        }),
      )
      .default([]),
    order: blank(z.number()).transform((v) => v ?? 100),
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
      neighbourhood: text(),
      date: z.coerce.date(),
      category: reference("categories"),
      products: z.array(reference("products")).default([]),
      capacity: text(),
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
    order: blank(z.number()).transform((v) => v ?? 100),
    /** Показвай и на началната страница */
    featured: z.boolean().default(false),
  }),
});

export const collections = { brands, categories, products, services, faq, projects };
