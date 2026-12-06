import { getCollection, type CollectionEntry } from "astro:content";

export type Product = CollectionEntry<"products">;
export type Brand = CollectionEntry<"brands">;

const byOrder = (a: Product, b: Product) => a.data.order - b.data.order;

export async function getProducts(filter?: (p: Product) => boolean) {
  const all = await getCollection("products", (p) => !p.data.draft);
  return (filter ? all.filter(filter) : all).sort(byOrder);
}

export async function getBrands() {
  const brands = await getCollection("brands");
  return brands.sort((a, b) => a.data.order - b.data.order);
}

export async function getBrandMap() {
  return new Map((await getBrands()).map((b) => [b.id, b]));
}

export type Category = CollectionEntry<"categories">;

/** Адреси, които вече са заети от други страници – категория не може да ги ползва. */
const RESERVED = ["uslugi", "kontakti", "produkti", "vaprosi", "profilaktika", "poveritelnost", "programa-chist-vazduh", "admin", "api", "404", "index"];

export async function getCategories() {
  const all = await getCollection("categories");
  for (const c of all) {
    if (RESERVED.includes(c.id)) throw new Error(`Категорията „${c.data.name}“ не може да е на адрес /${c.id} – той е зает.`);
  }
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getCategoryMap() {
  return new Map((await getCategories()).map((c) => [c.id, c]));
}

export const categoryHref = (c: Category | string) => `/${typeof c === "string" ? c : c.id}`;

/** Цвят на категорията (менюто, иконите) */
export const toneColor = {
  cool: "var(--color-frost-400)",
  warm: "var(--color-brand-500)",
  green: "var(--color-leaf-600)",
  river: "var(--color-river-800)",
} as const;
