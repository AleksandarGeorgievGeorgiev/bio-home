import { z } from "astro/zod";

export const interests = ["Климатик", "Термопомпа", "Монтаж", "Профилактика", "Ремонт / сервиз", "Друго"] as const;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || undefined);

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Моля, въведете име.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()./-]{5,24}$/, "Моля, въведете валиден телефон."),
  email: z
    .union([z.literal(""), z.email("Моля, въведете валиден имейл.")])
    .optional()
    .transform((v) => v || undefined),
  city: optionalText(100),
  interest: z.enum(interests).catch("Друго"),
  product: optionalText(100),
  message: optionalText(3000),
  consent: z.literal("on", { error: "Необходимо е съгласие за обработка на данните." }),
});

export type Quote = z.infer<typeof quoteSchema>;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function quoteEmail(q: Quote, productTitle?: string) {
  const rows: [string, string | undefined][] = [
    ["Име", q.name],
    ["Телефон", q.phone],
    ["Имейл", q.email],
    ["Населено място", q.city],
    ["Интересува се от", q.interest],
    ["Продукт", productTitle ?? q.product],
    ["Съобщение", q.message],
  ];
  const filled = rows.filter((r): r is [string, string] => Boolean(r[1]));

  const subject = `Запитване от сайта: ${q.name} – ${q.interest}`;
  const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!doctype html><html lang="bg"><body style="font-family:system-ui,sans-serif;color:#11212e">
<h2 style="margin:0 0 16px">Ново запитване от сайта</h2>
<table cellpadding="8" style="border-collapse:collapse">
${filled
  .map(
    ([k, v]) =>
      `<tr><th align="left" valign="top" style="border-bottom:1px solid #e9eef2;color:#4a6175;font-weight:600">${escapeHtml(k)}</th><td style="border-bottom:1px solid #e9eef2;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin-top:16px;color:#6b7f91;font-size:13px">Отговорете директно на този имейл${q.email ? "" : " или се обадете на клиента"}.</p>
</body></html>`;

  return { subject, text, html };
}
