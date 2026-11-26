import { assertEquals, assertRejects } from "jsr:@std/assert@1";
import { createBlingFetch, parseRetryAfter } from "./bling-rate-limit.ts";

function harness(responses: Array<() => Response | Promise<Response>>) {
  let t = 0; const sleeps: number[] = []; const calls: number[] = [];
  const f = createBlingFetch({
    minIntervalMs: 350, baseDelayMs: 1000, maxDelayMs: 8000, maxRetries: 4, maxTotalWaitMs: 20000,
    now: () => t, sleep: async (ms) => { sleeps.push(ms); t += ms; },
    fetchImpl: async () => { calls.push(t); const r = responses.shift(); if (!r) throw new Error("sem resposta"); return r(); },
  });
  return { f, sleeps, calls };
}
const rl = (h: Record<string, string> = {}) => () => new Response('{"error":{"type":"TOO_MANY_REQUESTS"}}', { status: 429, headers: h });
const ok = (b = '{"data":[]}') => () => new Response(b, { status: 200 });

Deno.test("busca de contato: 429 com Retry-After espera e depois obtém sucesso", async () => {
  const { f, sleeps } = harness([rl({ "retry-after": "3" }), ok('{"data":[{"id":1}]}')]);
  const r = await f("https://api.bling.com.br/Api/v3/contatos?numeroDocumento=1");
  assertEquals(r.status, 200);
  assertEquals(sleeps.includes(3000), true);
});

Deno.test("criação de contato: 429 persistente para após limite de tentativas e devolve 429", async () => {
  const { f, calls } = harness([rl(), rl(), rl(), rl(), rl(), rl(), rl()]);
  const r = await f("https://api.bling.com.br/Api/v3/contatos", { method: "POST" });
  assertEquals(r.status, 429);
  assertEquals(calls.length, 5); // 1 + 4 retries, nunca infinito
});

Deno.test("mensagem 'limite de requisições' em HTTP 400 também é tratada como limite", async () => {
  const { f } = harness([() => new Response('{"error":{"description":"O limite de requisições por segundo foi atingido"}}', { status: 400 }), ok()]);
  assertEquals((await f("u", { method: "POST" })).status, 200);
});

Deno.test("erro de validação comum não é repetido", async () => {
  const { f, calls } = harness([() => new Response('{"error":{"type":"VALIDATION_ERROR"}}', { status: 400 })]);
  assertEquals((await f("u", { method: "POST" })).status, 400);
  assertEquals(calls.length, 1);
});

Deno.test("erro de rede em POST não é repetido (resultado incerto propagado)", async () => {
  const { f, calls } = harness([() => { throw new TypeError("network"); }, ok()]);
  await assertRejects(() => f("u", { method: "POST" }), TypeError);
  assertEquals(calls.length, 1);
});

Deno.test("chamadas concorrentes são espaçadas pela fila compartilhada", async () => {
  const { f, calls } = harness([ok(), ok(), ok(), ok()]);
  await Promise.all([f("a"), f("b"), f("c"), f("d")]);
  for (let i = 1; i < calls.length; i++) assertEquals(calls[i] - calls[i - 1] >= 350, true);
});

Deno.test("Retry-After é limitado ao teto de espera", async () => {
  const { f, sleeps } = harness([rl({ "retry-after": "120" }), ok()]);
  await f("u");
  assertEquals(Math.max(...sleeps) <= 8000, true);
});

Deno.test("parseRetryAfter aceita segundos e data", () => {
  assertEquals(parseRetryAfter("2", 0), 2000);
  assertEquals(parseRetryAfter(new Date(5000).toUTCString(), 0)! >= 4000, true);
  assertEquals(parseRetryAfter(null, 0), null);
});
