const eur = new Intl.NumberFormat("bg-BG", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number | null | undefined): string {
  return typeof price === "number" ? eur.format(price) : "По запитване";
}

/** Най-ниската цена сред вариантите – за „от … €“ в картите. */
export function startingPrice(variants: { price?: number | null }[]) {
  const prices = variants
    .map((v) => v.price)
    .filter((p): p is number => typeof p === "number");
  return prices.length ? Math.min(...prices) : null;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
