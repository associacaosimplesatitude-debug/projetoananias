import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { isTikTokShop, tiktokOrderDate } from "../supabase/functions/bling-sync-marketplace-orders/tiktok-shop.mjs";

test("identifies the TikTok store from its configured Bling id even if the API omits the label", () => {
  assert.equal(isTikTokShop({ id: 123 }, "123"), true);
  assert.equal(isTikTokShop({ id: 124 }, "123"), false);
  assert.equal(isTikTokShop({ id: 123 }, "1e2"), false);
});

test("identifies exact store labels, not sales notes or another store", () => {
  assert.equal(isTikTokShop({ nome: " Loja Virtual TikTok 01 " }), true);
  assert.equal(isTikTokShop({ descricao: "TikTok Shop" }), true);
  assert.equal(isTikTokShop({ descricao: "ECG Mercado Livre", observacoes: "TikTok Shop" }), false);
  assert.equal(isTikTokShop({ nome: "ECG Shopee / TikTok" }), false);
  assert.equal(isTikTokShop(null), false);
});

test("keeps a Brazilian date inside the correct local report day", () => {
  assert.equal(tiktokOrderDate("2026-12-01"), "2026-12-01T03:00:00.000Z");
  assert.equal(tiktokOrderDate("2026-12-01T13:00:00-03:00"), "2026-12-01T16:00:00.000Z");
  assert.equal(tiktokOrderDate("invalid"), null);
});

test("the sync upserts by Bling ID; the private report adds the TikTok card once", () => {
  const edge = readFileSync(new URL("../supabase/functions/bling-sync-marketplace-orders/index.ts", import.meta.url), "utf8");
  const report = readFileSync(new URL("../src/components/admin/SalesChannelCards.tsx", import.meta.url), "utf8");
  assert.match(edge, /onConflict: 'bling_order_id'/);
  assert.match(edge, /return "TIKTOK_SHOP";/);
  assert.equal((report.match(/marketplaceData\.tiktokShop\.valor \+/g) || []).length, 1);
  assert.equal((report.match(/marketplaceData\.tiktokShop\.qtd \+/g) || []).length, 1);
});
