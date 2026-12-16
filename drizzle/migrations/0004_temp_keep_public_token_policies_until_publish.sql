-- TEMPORARY: the published frontend still reads these tables directly.
-- Remove these policies once the frontend that uses get_proposta_publica /
-- confirmar_proposta_publica / get_campaign_link_by_token / get_igreja_publica is published.
DROP POLICY IF EXISTS "Leitura pública via token" ON public.vendedor_propostas;
CREATE POLICY "Leitura pública via token" ON public.vendedor_propostas
  FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Atualização pública para confirmação" ON public.vendedor_propostas;
CREATE POLICY "Atualização pública para confirmação" ON public.vendedor_propostas
  FOR UPDATE TO public USING (true);

DROP POLICY IF EXISTS anon_select_ebd_clientes_public ON public.ebd_clientes;
CREATE POLICY anon_select_ebd_clientes_public ON public.ebd_clientes
  FOR SELECT TO anon USING (true);

DROP POLICY IF EXISTS "Public can read campaign_links by token" ON public.campaign_links;
CREATE POLICY "Public can read campaign_links by token" ON public.campaign_links
  FOR SELECT TO anon, authenticated USING (true);