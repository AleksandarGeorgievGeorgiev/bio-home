import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { env } from "cloudflare:workers";
import { quoteSchema, quoteEmail } from "../../lib/quote";
import { verifyTurnstile } from "../../lib/turnstile";

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = request.headers.get("accept")?.includes("application/json");
  const reply = (status: number, payload: { ok: boolean; error?: string; fields?: Record<string, string> }) =>
    wantsJson
      ? Response.json(payload, { status })
      : redirect(payload.ok ? "/kontakti?izprateno=1#zapitvane" : "/kontakti?greshka=1#zapitvane", 303);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, error: "Невалидна заявка." });
  }

  // Капан за ботове: попълнено скрито поле → тихо „успех“
  if (String(form.get("website") ?? "").trim()) return reply(200, { ok: true });

  const human = await verifyTurnstile({
    token: form.get("cf-turnstile-response"),
    secret: env.TURNSTILE_SECRET,
    hostnames: env.TURNSTILE_HOSTNAMES,
    ip: request.headers.get("cf-connecting-ip"),
    dev: import.meta.env.DEV,
  });
  if (!human) {
    return reply(400, { ok: false, error: "Проверката срещу ботове не е успешна. Моля, опитайте отново." });
  }

  const parsed = quoteSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message;
    return reply(422, { ok: false, error: "Моля, проверете попълнените полета.", fields });
  }

  const quote = parsed.data;
  const product = quote.product ? await getEntry("products", quote.product) : undefined;
  const { subject, text, html } = quoteEmail(quote, product?.data.title);

  if (!env.QUOTE_FROM || !env.QUOTE_TO) {
    console.error("QUOTE_FROM / QUOTE_TO не са зададени – запитването не може да бъде изпратено.", { subject });
    return reply(500, { ok: false, error: "Формата временно не работи." });
  }

  try {
    await env.QUOTE_EMAIL.send({
      from: { email: env.QUOTE_FROM, name: "Сайт – Био Хоум Инжинеринг" },
      to: env.QUOTE_TO,
      replyTo: quote.email,
      subject,
      text,
      html,
    });
  } catch (err) {
    console.error("Грешка при изпращане на запитване", err);
    return reply(502, { ok: false, error: "Запитването не можа да бъде изпратено." });
  }

  return reply(200, { ok: true });
};
