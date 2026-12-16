-- =========================================================
-- Helpers
-- =========================================================
CREATE OR REPLACE FUNCTION public.is_ebd_member(_user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role IN ('admin','gerente_ebd','superadmin'))
      OR EXISTS (SELECT 1 FROM public.ebd_professores WHERE user_id = _user_id)
      OR EXISTS (SELECT 1 FROM public.ebd_alunos WHERE user_id = _user_id)
      OR EXISTS (SELECT 1 FROM public.ebd_clientes WHERE superintendente_user_id = _user_id)
      OR EXISTS (SELECT 1 FROM public.ebd_user_roles WHERE user_id = _user_id)
      OR EXISTS (SELECT 1 FROM public.churches WHERE user_id = _user_id)
$$;
REVOKE EXECUTE ON FUNCTION public.is_ebd_member(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_ebd_member(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_sorteio_staff(_user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role IN ('admin','superadmin','gerente_sorteio','gerente_ebd'))
$$;
REVOKE EXECUTE ON FUNCTION public.is_sorteio_staff(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_sorteio_staff(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_marketing_staff(_user_id uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role IN ('admin','superadmin','gerente_ebd'))
$$;
REVOKE EXECUTE ON FUNCTION public.is_marketing_staff(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_marketing_staff(uuid) TO authenticated, service_role;

-- =========================================================
-- Public token / id based access (replaces open policies)
-- =========================================================
CREATE OR REPLACE FUNCTION public.get_proposta_publica(_token text)
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT to_jsonb(p) || jsonb_build_object(
           'ebd_clientes',
           (SELECT jsonb_build_object('email_superintendente', c.email_superintendente, 'telefone', c.telefone)
              FROM public.ebd_clientes c WHERE c.id = p.cliente_id))
  FROM public.vendedor_propostas p
  WHERE _token IS NOT NULL AND length(_token) >= 20 AND p.token = _token
  LIMIT 1
$$;
REVOKE EXECUTE ON FUNCTION public.get_proposta_publica(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_proposta_publica(text) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.confirmar_proposta_publica(_token text, _dados jsonb)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_row public.vendedor_propostas;
  v_status text;
  v_result jsonb;
BEGIN
  IF _token IS NULL OR length(_token) < 20 THEN
    RAISE EXCEPTION 'Token inválido';
  END IF;
  IF _dados IS NULL OR jsonb_typeof(_dados) <> 'object' THEN
    RAISE EXCEPTION 'Dados inválidos';
  END IF;

  SELECT * INTO v_row FROM public.vendedor_propostas WHERE token = _token FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Proposta não encontrada';
  END IF;

  IF v_row.status NOT IN ('PROPOSTA_PENDENTE','PROPOSTA_ACEITA','AGUARDANDO_PAGAMENTO') THEN
    RAISE EXCEPTION 'Esta proposta não pode mais ser alterada';
  END IF;

  v_status := _dados->>'status';
  IF v_status IS NOT NULL AND v_status NOT IN ('PROPOSTA_ACEITA','AGUARDANDO_PAGAMENTO') THEN
    RAISE EXCEPTION 'Status inválido';
  END IF;

  IF (_dados ? 'valor_frete' AND (_dados->>'valor_frete')::numeric < 0)
     OR (_dados ? 'valor_total' AND (_dados->>'valor_total')::numeric < 0)
     OR (_dados ? 'valor_produtos' AND (_dados->>'valor_produtos')::numeric < 0) THEN
    RAISE EXCEPTION 'Valor inválido';
  END IF;

  UPDATE public.vendedor_propostas p SET
    status = COALESCE(v_status, p.status),
    confirmado_em = CASE WHEN _dados ? 'confirmado_em' THEN now() ELSE p.confirmado_em END,
    payment_link = CASE WHEN _dados ? 'payment_link' THEN NULL ELSE p.payment_link END,
    metodo_frete = CASE WHEN _dados ? 'metodo_frete' THEN _dados->>'metodo_frete' ELSE p.metodo_frete END,
    valor_frete = CASE WHEN _dados ? 'valor_frete' THEN (_dados->>'valor_frete')::numeric ELSE p.valor_frete END,
    valor_total = CASE WHEN _dados ? 'valor_total' THEN (_dados->>'valor_total')::numeric ELSE p.valor_total END,
    valor_produtos = CASE WHEN _dados ? 'valor_produtos' THEN (_dados->>'valor_produtos')::numeric ELSE p.valor_produtos END,
    itens = CASE WHEN _dados ? 'itens' THEN
              CASE WHEN jsonb_typeof(_dados->'itens') = 'string' THEN (_dados->>'itens')::jsonb ELSE _dados->'itens' END
            ELSE p.itens END,
    prazo_faturamento_selecionado = CASE WHEN _dados ? 'prazo_faturamento_selecionado'
              THEN _dados->>'prazo_faturamento_selecionado' ELSE p.prazo_faturamento_selecionado END
  WHERE p.id = v_row.id
  RETURNING to_jsonb(p.*) INTO v_result;

  RETURN v_result;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.confirmar_proposta_publica(text, jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.confirmar_proposta_publica(text, jsonb) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.get_campaign_link_by_token(_token text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  r public.campaign_links;
BEGIN
  IF _token IS NULL OR length(_token) < 20 THEN
    RETURN NULL;
  END IF;
  SELECT * INTO r FROM public.campaign_links WHERE token = _token LIMIT 1;
  IF NOT FOUND THEN
    RETURN NULL;
  END IF;
  IF r.first_accessed_at IS NULL THEN
    UPDATE public.campaign_links SET first_accessed_at = now() WHERE id = r.id;
  END IF;
  RETURN to_jsonb(r);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.get_campaign_link_by_token(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_campaign_link_by_token(text) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.get_igreja_publica(_id uuid)
RETURNS TABLE(id uuid, nome_igreja text, status_ativacao_ebd boolean, telefone text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT c.id, c.nome_igreja, c.status_ativacao_ebd, c.telefone
  FROM public.ebd_clientes c
  WHERE _id IS NOT NULL AND c.id = _id
  LIMIT 1
$$;
REVOKE EXECUTE ON FUNCTION public.get_igreja_publica(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_igreja_publica(uuid) TO anon, authenticated, service_role;

-- =========================================================
-- vendedor_propostas / ebd_clientes / campaign_links
-- =========================================================
DROP POLICY IF EXISTS "Leitura pública via token" ON public.vendedor_propostas;
DROP POLICY IF EXISTS "Atualização pública para confirmação" ON public.vendedor_propostas;

DROP POLICY IF EXISTS anon_select_ebd_clientes_public ON public.ebd_clientes;

DROP POLICY IF EXISTS "Public can read campaign_links by token" ON public.campaign_links;
CREATE POLICY "Gerente EBD can read campaign_links" ON public.campaign_links
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'gerente_ebd'::app_role)));

-- =========================================================
-- Sorteio
-- =========================================================
DROP POLICY IF EXISTS admin_delete_sessoes ON public.sorteio_sessoes;
DROP POLICY IF EXISTS admin_insert_sessoes ON public.sorteio_sessoes;
DROP POLICY IF EXISTS admin_update_sessoes ON public.sorteio_sessoes;
DROP POLICY IF EXISTS select_publico_sessoes ON public.sorteio_sessoes;

CREATE POLICY sorteio_sessoes_staff_insert ON public.sorteio_sessoes
  FOR INSERT TO authenticated
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY sorteio_sessoes_staff_update ON public.sorteio_sessoes
  FOR UPDATE TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))))
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY sorteio_sessoes_staff_delete ON public.sorteio_sessoes
  FOR DELETE TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY sorteio_sessoes_anon_select ON public.sorteio_sessoes
  FOR SELECT TO anon
  USING (ativo = true OR data_inicio > now());
CREATE POLICY sorteio_sessoes_auth_select ON public.sorteio_sessoes
  FOR SELECT TO authenticated
  USING (ativo = true OR data_inicio > now() OR (select public.is_sorteio_staff((select auth.uid()))));

DROP POLICY IF EXISTS select_publico_eventos ON public.sorteio_eventos;
CREATE POLICY sorteio_eventos_anon_select ON public.sorteio_eventos
  FOR SELECT TO anon
  USING (ativo = true);
CREATE POLICY sorteio_eventos_auth_select ON public.sorteio_eventos
  FOR SELECT TO authenticated
  USING (ativo = true OR (select public.is_sorteio_staff((select auth.uid()))));

DROP POLICY IF EXISTS insert_admin_ganhadores ON public.sorteio_ganhadores;
DROP POLICY IF EXISTS update_admin_ganhadores ON public.sorteio_ganhadores;
DROP POLICY IF EXISTS select_publico_ganhadores ON public.sorteio_ganhadores;

CREATE POLICY sorteio_ganhadores_staff_insert ON public.sorteio_ganhadores
  FOR INSERT TO authenticated
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY sorteio_ganhadores_staff_update ON public.sorteio_ganhadores
  FOR UPDATE TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))))
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY sorteio_ganhadores_anon_select ON public.sorteio_ganhadores
  FOR SELECT TO anon
  USING (
    evento_id IN (SELECT e.id FROM public.sorteio_eventos e WHERE e.ativo = true)
    OR sessao_id IN (SELECT s.id FROM public.sorteio_sessoes s WHERE s.ativo = true)
  );
CREATE POLICY sorteio_ganhadores_auth_select ON public.sorteio_ganhadores
  FOR SELECT TO authenticated
  USING (
    evento_id IN (SELECT e.id FROM public.sorteio_eventos e WHERE e.ativo = true)
    OR sessao_id IN (SELECT s.id FROM public.sorteio_sessoes s WHERE s.ativo = true)
    OR (select public.is_sorteio_staff((select auth.uid())))
  );

DROP POLICY IF EXISTS "Anyone can insert page views" ON public.sorteio_page_views;
CREATE POLICY sorteio_page_views_public_insert ON public.sorteio_page_views
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    (evento_id IS NULL OR evento_id IN (SELECT e.id FROM public.sorteio_eventos e WHERE e.ativo = true))
    AND COALESCE(length(user_agent), 0) <= 1000
    AND COALESCE(length(referrer), 0) <= 2000
  );

DROP POLICY IF EXISTS insert_publico ON public.sorteio_participantes;
CREATE POLICY sorteio_participantes_public_insert ON public.sorteio_participantes
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(btrim(nome)) BETWEEN 2 AND 200
    AND length(whatsapp) BETWEEN 8 AND 20
    AND COALESCE(length(email), 0) <= 255
    AND (evento_id IS NULL OR evento_id IN (SELECT e.id FROM public.sorteio_eventos e WHERE e.ativo = true))
  );

-- =========================================================
-- Embaixadoras
-- =========================================================
DROP POLICY IF EXISTS all_admin_vendas ON public.embaixadoras_vendas;
CREATE POLICY embaixadoras_vendas_staff_select ON public.embaixadoras_vendas
  FOR SELECT TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY embaixadoras_vendas_staff_insert ON public.embaixadoras_vendas
  FOR INSERT TO authenticated
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY embaixadoras_vendas_staff_update ON public.embaixadoras_vendas
  FOR UPDATE TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))))
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));

DROP POLICY IF EXISTS admin_delete_tiers ON public.embaixadoras_tiers;
DROP POLICY IF EXISTS admin_insert_tiers ON public.embaixadoras_tiers;
DROP POLICY IF EXISTS admin_update_tiers ON public.embaixadoras_tiers;
CREATE POLICY embaixadoras_tiers_staff_insert ON public.embaixadoras_tiers
  FOR INSERT TO authenticated
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY embaixadoras_tiers_staff_update ON public.embaixadoras_tiers
  FOR UPDATE TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))))
  WITH CHECK ((select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY embaixadoras_tiers_staff_delete ON public.embaixadoras_tiers
  FOR DELETE TO authenticated
  USING ((select public.is_sorteio_staff((select auth.uid()))));

DROP POLICY IF EXISTS insert_embaixadoras ON public.embaixadoras;
CREATE POLICY embaixadoras_public_insert ON public.embaixadoras
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(btrim(nome)) BETWEEN 2 AND 200
    AND length(codigo_unico) BETWEEN 3 AND 60
    AND length(email) <= 255
    AND length(whatsapp) BETWEEN 8 AND 20
    AND COALESCE(total_vendas, 0) = 0
    AND COALESCE(total_comissao, 0) = 0
    AND COALESCE(status, 'ativa') IN ('ativa', 'pendente')
  );

DROP POLICY IF EXISTS insert_publico_cliques ON public.embaixadoras_cliques;
DROP POLICY IF EXISTS permitir_insert_cliques_anon ON public.embaixadoras_cliques;
CREATE POLICY embaixadoras_cliques_public_insert ON public.embaixadoras_cliques
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    embaixadora_id IS NOT NULL
    AND COALESCE(length(referrer), 0) <= 2000
    AND COALESCE(length(user_agent), 0) <= 1000
  );

-- =========================================================
-- Eventos (landing pública)
-- =========================================================
DROP POLICY IF EXISTS "Public can register page views" ON public.eventos_page_views;
CREATE POLICY "Public can register page views" ON public.eventos_page_views
  FOR INSERT TO anon
  WITH CHECK (
    evento_id IN (SELECT e.id FROM public.eventos e WHERE e.ativo = true)
    AND COALESCE(length(user_agent), 0) <= 1000
  );

DROP POLICY IF EXISTS "Public can submit inscricoes" ON public.eventos_inscritos;
CREATE POLICY "Public can submit inscricoes" ON public.eventos_inscritos
  FOR INSERT TO anon
  WITH CHECK (
    evento_id IN (SELECT e.id FROM public.eventos e WHERE e.ativo = true)
    AND length(btrim(nome)) BETWEEN 1 AND 200
    AND COALESCE(length(email), 0) <= 255
    AND COALESCE(length(whatsapp), 0) <= 30
  );

-- =========================================================
-- Server-only tables: remove open "service role" policies
-- (o servidor usa a chave de serviço, que não depende destas regras)
-- =========================================================
DROP POLICY IF EXISTS "Service role full access" ON public.revista_quiz_respostas_publico;
DROP POLICY IF EXISTS "Service role full access" ON public.revista_progresso_publico;
DROP POLICY IF EXISTS "Allow all for service role" ON public.revista_anotacoes_publico;

DROP POLICY IF EXISTS "Service role full access on revista_ranking_publico" ON public.revista_ranking_publico;
CREATE POLICY "Managers manage revista_ranking_publico" ON public.revista_ranking_publico
  FOR ALL TO authenticated
  USING ((select public.can_manage_revistas((select auth.uid()))))
  WITH CHECK ((select public.can_manage_revistas((select auth.uid()))));

DROP POLICY IF EXISTS "Service role full access on revista_referencias_pagina" ON public.revista_referencias_pagina;
CREATE POLICY "Managers manage revista_referencias_pagina" ON public.revista_referencias_pagina
  FOR ALL TO authenticated
  USING ((select public.can_manage_revistas((select auth.uid()))))
  WITH CHECK ((select public.can_manage_revistas((select auth.uid()))));

DROP POLICY IF EXISTS "Service role full access on whatsapp_conversas" ON public.whatsapp_conversas;
CREATE POLICY "Vendedores can read whatsapp_conversas" ON public.whatsapp_conversas
  FOR SELECT TO authenticated
  USING ((select public.current_vendedor_id()) IS NOT NULL);

DROP POLICY IF EXISTS "Service can insert stripe_test_logs" ON public.stripe_test_logs;
DROP POLICY IF EXISTS "Allow insert clicks anon" ON public.royalties_affiliate_clicks;
DROP POLICY IF EXISTS "Public can insert campaign_events" ON public.campaign_events;
DROP POLICY IF EXISTS "Users insert acessos" ON public.revista_acessos;
DROP POLICY IF EXISTS "Service pode inserir logs de email EBD" ON public.ebd_email_logs;

-- =========================================================
-- Leitor público / licenças
-- =========================================================
DROP POLICY IF EXISTS anon_insert ON public.revista_acessos_geo;
CREATE POLICY anon_insert ON public.revista_acessos_geo
  FOR INSERT TO anon
  WITH CHECK (
    whatsapp IS NOT NULL
    AND length(whatsapp) BETWEEN 5 AND 255
    AND revista_id IS NOT NULL
    AND COALESCE(length(user_agent), 0) <= 1000
  );

DROP POLICY IF EXISTS anon_insert_revista_licenca_alunos ON public.revista_licenca_alunos;
CREATE POLICY anon_insert_revista_licenca_alunos ON public.revista_licenca_alunos
  FOR INSERT TO anon
  WITH CHECK (
    status = 'aguardando_aprovacao'
    AND aprovado_em IS NULL
    AND aprovado_por IS NULL
    AND device_token IS NULL
    AND device_autorizado_em IS NULL
    AND length(btrim(aluno_nome)) BETWEEN 2 AND 200
  );

DROP POLICY IF EXISTS "Anyone can read active revistas" ON public.revistas_digitais;
DROP POLICY IF EXISTS anon_select_revistas_digitais_public ON public.revistas_digitais;
CREATE POLICY "Anyone can read active revistas" ON public.revistas_digitais
  FOR SELECT TO authenticated
  USING (ativo = true);
CREATE POLICY anon_select_revistas_digitais_public ON public.revistas_digitais
  FOR SELECT TO anon
  USING (ativo = true);

DROP POLICY IF EXISTS "Users read own assinaturas" ON public.revista_assinaturas;
CREATE POLICY "Users read own assinaturas" ON public.revista_assinaturas
  FOR SELECT TO authenticated
  USING (
    cliente_id IN (SELECT c.id FROM public.ebd_clientes c WHERE c.superintendente_user_id = (select auth.uid()))
    OR cliente_id IN (SELECT a.church_id FROM public.ebd_alunos a WHERE a.user_id = (select auth.uid()))
  );

-- =========================================================
-- EBD
-- =========================================================
DROP POLICY IF EXISTS allow_public_insert_alunos ON public.ebd_alunos;
CREATE POLICY "EBD staff can insert alunos" ON public.ebd_alunos
  FOR INSERT TO authenticated
  WITH CHECK (
    church_id IN (SELECT c.id FROM public.ebd_clientes c WHERE c.superintendente_user_id = (select auth.uid()))
    OR church_id IN (SELECT p.church_id FROM public.ebd_professores p WHERE p.user_id = (select auth.uid()) AND p.is_active = true)
    OR (select public.has_role((select auth.uid()), 'gerente_ebd'::app_role))
  );

DROP POLICY IF EXISTS "Everyone can view quiz_mestre_questoes" ON public.ebd_quiz_mestre_questoes;
CREATE POLICY "EBD members can view quiz_mestre_questoes" ON public.ebd_quiz_mestre_questoes
  FOR SELECT TO authenticated
  USING ((select public.is_ebd_member((select auth.uid()))));

DROP POLICY IF EXISTS "Templates EBD são visíveis para todos autenticados" ON public.ebd_email_templates;
CREATE POLICY "Equipe comercial pode ver templates EBD" ON public.ebd_email_templates
  FOR SELECT TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'gerente_ebd'::app_role))
    OR (select public.current_vendedor_id()) IS NOT NULL
  );

DROP POLICY IF EXISTS "Allow public insert for landing page leads" ON public.ebd_leads_reativacao;
CREATE POLICY "Equipe comercial pode inserir leads" ON public.ebd_leads_reativacao
  FOR INSERT TO authenticated
  WITH CHECK (
    (select public.has_role((select auth.uid()), 'gerente_ebd'::app_role))
    OR vendedor_id = (select public.current_vendedor_id())
  );

DROP POLICY IF EXISTS allow_insert_retencao ON public.ebd_retencao_contatos;
DROP POLICY IF EXISTS allow_select_retencao ON public.ebd_retencao_contatos;
DROP POLICY IF EXISTS allow_update_retencao ON public.ebd_retencao_contatos;
CREATE POLICY "Equipe pode atualizar contatos de retencao" ON public.ebd_retencao_contatos
  FOR UPDATE TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'admin'::app_role))
    OR (select public.has_role((select auth.uid()), 'gerente_ebd'::app_role))
    OR vendedor_id = (select public.current_vendedor_id())
  )
  WITH CHECK (
    (select public.has_role((select auth.uid()), 'admin'::app_role))
    OR (select public.has_role((select auth.uid()), 'gerente_ebd'::app_role))
    OR vendedor_id = (select public.current_vendedor_id())
  );

-- =========================================================
-- Storage
-- =========================================================
DROP POLICY IF EXISTS "Authenticated can upload comprovantes" ON storage.objects;
DROP POLICY IF EXISTS anon_upload_comprovantes ON storage.objects;
CREATE POLICY "Authenticated can upload comprovantes" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'comprovantes'
    AND owner_id = (select auth.uid())::text
    AND lower(storage.extension(name)) IN ('jpg','jpeg','png','webp','gif','heic','heif','jfif','bmp','pdf')
  );
CREATE POLICY anon_upload_comprovantes ON storage.objects
  FOR INSERT TO anon
  WITH CHECK (
    bucket_id = 'comprovantes'
    AND lower(storage.extension(name)) IN ('jpg','jpeg','png','webp','gif','heic','heif','jfif','bmp','pdf')
    AND array_length(storage.foldername(name), 1) BETWEEN 1 AND 2
  );

DROP POLICY IF EXISTS "Authenticated users can upload sorteio photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update sorteio photos" ON storage.objects;
CREATE POLICY "Sorteio staff can upload sorteio photos" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'sorteio-fotos' AND (select public.is_sorteio_staff((select auth.uid()))));
CREATE POLICY "Sorteio staff can update sorteio photos" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'sorteio-fotos' AND (select public.is_sorteio_staff((select auth.uid()))))
  WITH CHECK (bucket_id = 'sorteio-fotos' AND (select public.is_sorteio_staff((select auth.uid()))));

DROP POLICY IF EXISTS "Authenticated users can upload whatsapp media" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete whatsapp media" ON storage.objects;
CREATE POLICY "Marketing staff can upload whatsapp media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'whatsapp-media' AND (select public.is_marketing_staff((select auth.uid()))));
CREATE POLICY "Marketing staff can delete whatsapp media" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'whatsapp-media' AND (select public.is_marketing_staff((select auth.uid()))));

DROP POLICY IF EXISTS eventos_banners_auth_read ON storage.objects;
DROP POLICY IF EXISTS eventos_banners_auth_insert ON storage.objects;
DROP POLICY IF EXISTS eventos_banners_auth_update ON storage.objects;
DROP POLICY IF EXISTS eventos_banners_auth_delete ON storage.objects;
CREATE POLICY eventos_banners_staff_read ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'eventos-banners' AND (select public.is_marketing_staff((select auth.uid()))));
CREATE POLICY eventos_banners_staff_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'eventos-banners' AND (select public.is_marketing_staff((select auth.uid()))));
CREATE POLICY eventos_banners_staff_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'eventos-banners' AND (select public.is_marketing_staff((select auth.uid()))))
  WITH CHECK (bucket_id = 'eventos-banners' AND (select public.is_marketing_staff((select auth.uid()))));
CREATE POLICY eventos_banners_staff_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'eventos-banners' AND (select public.is_marketing_staff((select auth.uid()))));

DROP POLICY IF EXISTS "Admin upload campaign assets" ON storage.objects;
CREATE POLICY "Admin upload campaign assets" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'campaign-assets' AND (select public.is_marketing_staff((select auth.uid()))));

DROP POLICY IF EXISTS "Authenticated users can upload profile avatars" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update profile avatars" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete profile avatars" ON storage.objects;
CREATE POLICY "Uploaders can upload profile avatars" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'profile-avatars' AND owner_id = (select auth.uid())::text);
CREATE POLICY "Uploaders can update their profile avatars" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'profile-avatars' AND owner_id = (select auth.uid())::text)
  WITH CHECK (bucket_id = 'profile-avatars' AND owner_id = (select auth.uid())::text);
CREATE POLICY "Uploaders can delete their profile avatars" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'profile-avatars' AND owner_id = (select auth.uid())::text);

DROP POLICY IF EXISTS ebd_assets_authenticated_insert ON storage.objects;
DROP POLICY IF EXISTS ebd_assets_authenticated_update ON storage.objects;
DROP POLICY IF EXISTS ebd_assets_authenticated_delete ON storage.objects;
CREATE POLICY ebd_assets_uploader_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'ebd-assets' AND owner_id = (select auth.uid())::text);
CREATE POLICY ebd_assets_uploader_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'ebd-assets' AND owner_id = (select auth.uid())::text)
  WITH CHECK (bucket_id = 'ebd-assets' AND owner_id = (select auth.uid())::text);
CREATE POLICY ebd_assets_uploader_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'ebd-assets' AND owner_id = (select auth.uid())::text);
