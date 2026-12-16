# Architecture Rules

- Keep the prioritized primary role for login redirects, but derive UI permissions from the complete `user_roles` set so multi-role access is additive.
- Keep financial approval, invoiced proposal history, and confirmed orders in separate tabs; reuse AdminPedidosTab for confirmed orders so channel filters and existing actions remain consistent.- Bling calls in edge functions go through `_shared/bling-rate-limit.ts` (queue + 429 retry with Retry-After/limited backoff) and `bling-create-order` uses `bling_operation_locks` (per pedido/contato) — why: avoid rate-limit failures and duplicate contacts/orders after uncertain results.

- Public pages that open by link (proposal, offer, church signup) read and write through SECURITY DEFINER RPCs keyed by the token/id, never through open (`USING (true)`) RLS policies — why: open policies expose every row to anyone with the public key.
- RLS policies that apply to `anon` must not call functions revoked from `anon` (e.g. `has_role`); scope staff policies `TO authenticated` — why: Postgres checks EXECUTE when the policy expression is initialised, so the whole anonymous request fails.
