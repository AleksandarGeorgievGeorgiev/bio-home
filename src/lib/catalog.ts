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

export const categoryLabels = {
  klimatik: { singular: "Климатик", plural: "Климатици", href: "/klimatici" },
  termopompa: { singular: "Термопомпа", plural: "Термопомпи", href: "/termopompi" },
} as const;
