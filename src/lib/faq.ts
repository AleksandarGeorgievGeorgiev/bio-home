import { getCollection } from "astro:content";

export async function getFaq(filter?: (f: Awaited<ReturnType<typeof getCollection<"faq">>>[number]) => boolean) {
  const all = await getCollection("faq");
  return (filter ? all.filter(filter) : all).sort((a, b) => a.data.order - b.data.order);
}

/** FAQPage структурирани данни за Google. Отговорите са HTML от markdown. */
export function faqSchema(items: Awaited<ReturnType<typeof getFaq>>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.data.question,
      acceptedAnswer: { "@type": "Answer", text: (f.rendered?.html ?? f.body ?? "").trim() },
    })),
  };
}
