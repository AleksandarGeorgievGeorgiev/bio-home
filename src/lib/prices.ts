import prices from "../data/prices.json";

export { prices };

/** "133" → "133 €", "" → "По запитване", друг текст ("вкл.", "148–164") се показва както е (с € ако започва с цифра). */
export function priceText(value: string | undefined | null) {
  const v = (value ?? "").trim();
  if (!v) return "По запитване";
  return /^\d/.test(v) && !v.includes("€") ? `${v} €` : v;
}

export const isAskPrice = (value: string | undefined | null) => !(value ?? "").trim();
