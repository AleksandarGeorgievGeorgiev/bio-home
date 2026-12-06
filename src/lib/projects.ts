import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** Публикуваните обекти, най-новите първи. В разработка се виждат и черновите. */
export async function getProjects() {
  // Без файлове getCollection предупреждава на всяка страница – пропускаме го
  if (Object.keys(import.meta.glob("../content/projects/*.md")).length === 0) return [];
  const all = await getCollection("projects", (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const months = ["януари", "февруари", "март", "април", "май", "юни", "юли", "август", "септември", "октомври", "ноември", "декември"];
export const formatMonth = (d: Date) => `${months[d.getMonth()]} ${d.getFullYear()}`;

export const projectPlace = (p: Project) =>
  [p.data.neighbourhood, p.data.town].filter(Boolean).join(", ");
