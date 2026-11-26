// Controle de limite de requisições do Bling (≈3 req/s).
// - Serializa chamadas no mesmo isolate com intervalo mínimo.
// - Repete SOMENTE em 429/TOO_MANY_REQUESTS (Bling rejeitou sem processar → seguro, inclusive POST),
//   respeitando Retry-After e backoff exponencial limitado.
// - Erros de rede NÃO são repetidos (resultado incerto para POST) — são propagados.

export interface BlingFetchOptions {
  minIntervalMs?: number;
  maxRetries?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  maxTotalWaitMs?: number;
  fetchImpl?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
  now?: () => number;
}

export class BlingRateLimitError extends Error {
  constructor(message = 'Bling: limite de requisições por segundo atingido após novas tentativas') {
    super(message);
    this.name = 'BlingRateLimitError';
  }
}

const RATE_TEXT = /limite de requisi|too_many_requests|too many requests/i;

export async function isRateLimitedResponse(resp: Response): Promise<boolean> {
  if (resp.status === 429) return true;
  if (resp.ok) return false;
  try {
    const txt = await resp.clone().text();
    return RATE_TEXT.test(txt);
  } catch {
    return false;
  }
}

export function parseRetryAfter(value: string | null, nowMs: number): number | null {
  if (!value) return null;
  const secs = Number(value);
  if (Number.isFinite(secs) && secs >= 0) return secs * 1000;
  const date = Date.parse(value);
  if (!Number.isNaN(date)) return Math.max(0, date - nowMs);
  return null;
}

export function createBlingFetch(opts: BlingFetchOptions = {}) {
  const minInterval = opts.minIntervalMs ?? 350;
  const maxRetries = opts.maxRetries ?? 4;
  const baseDelay = opts.baseDelayMs ?? 1000;
  const maxDelay = opts.maxDelayMs ?? 8000;
  const maxTotalWait = opts.maxTotalWaitMs ?? 20000;
  const doFetch = opts.fetchImpl ?? ((...a: Parameters<typeof fetch>) => globalThis.fetch(...a));
  const sleep = opts.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const now = opts.now ?? (() => Date.now());

  let queue: Promise<void> = Promise.resolve();
  let lastStart = 0;

  // Fila compartilhada: garante espaçamento entre requisições concorrentes do mesmo isolate.
  const slot = () => {
    const p = queue.then(async () => {
      const wait = lastStart + minInterval - now();
      if (wait > 0) await sleep(wait);
      lastStart = now();
    });
    queue = p.catch(() => {});
    return p;
  };

  return async function blingFetch(input: string | URL | Request, init?: RequestInit): Promise<Response> {
    let waited = 0;
    for (let attempt = 0; ; attempt++) {
      await slot();
      const resp = await doFetch(input as any, init);
      if (!(await isRateLimitedResponse(resp))) return resp;
      if (attempt >= maxRetries) {
        console.warn(`[BLING_RATE] limite persistente após ${attempt + 1} tentativas: ${String(input).slice(0, 120)}`);
        return resp;
      }
      const retryAfter = parseRetryAfter(resp.headers.get('retry-after'), now());
      const backoff = Math.min(maxDelay, baseDelay * 2 ** attempt) + Math.floor(Math.random() * 250);
      const delay = Math.min(maxDelay, Math.max(retryAfter ?? 0, backoff));
      if (waited + delay > maxTotalWait) {
        console.warn(`[BLING_RATE] orçamento de espera esgotado (${waited}ms)`);
        return resp;
      }
      console.warn(`[BLING_RATE] 429 em ${init?.method || 'GET'} ${String(input).slice(0, 120)} — aguardando ${delay}ms (tentativa ${attempt + 1}/${maxRetries})`);
      waited += delay;
      await sleep(delay);
    }
  };
}
