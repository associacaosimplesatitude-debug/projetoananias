// Use only the store ID or the shop metadata, never customer notes or order numbers.
const storeLabel = /^(?:loja virtual )?tiktok(?: shop)?(?: \d+)?$/;

export function isTikTokShop(shop, configuredId) {
  const wanted = String(configuredId ?? "").trim();
  if (/^[1-9]\d*$/.test(wanted) && String(shop?.id) === wanted) return true;
  return [shop?.nome, shop?.descricao].some(
    (value) => typeof value === "string" &&
      storeLabel.test(value.toLowerCase().trim().replace(/\s+/g, " ")),
  );
}

export function tiktokOrderDate(value) {
  if (typeof value !== "string" || !value) return null;
  // Bling dates without a time represent a Brazilian business date, not midnight UTC.
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + "T00:00:00-03:00" : value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
