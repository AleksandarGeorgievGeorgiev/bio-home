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

/** "9000 BTU" и "9 000 BTU" се показват еднакво: "9 000 BTU" */
export function formatCapacity(capacity?: string | null) {
  return (capacity ?? "").replace(/^(\d{1,2})\s?(\d{3})(?=\s*BTU)/i, "$1 $2");
}
