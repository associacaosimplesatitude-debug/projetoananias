DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_enum e
    JOIN pg_type t ON t.oid = e.enumtypid
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = 'public'
      AND t.typname = 'app_role'
      AND e.enumlabel = 'transferir_clientes'
  ) THEN
    ALTER TYPE public.app_role ADD VALUE 'transferir_clientes';
  END IF;
END
$$;

CREATE OR REPLACE FUNCTION public.listar_vendedores_transferencia()
RETURNS TABLE (id uuid, nome text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR public.has_role(auth.uid(), 'gerente_ebd'::public.app_role)
    OR public.has_role(auth.uid(), 'transferir_clientes'::public.app_role)
  ) THEN
    RAISE EXCEPTION 'Sem permissão para consultar vendedores para transferência';
  END IF;

  RETURN QUERY
  SELECT v.id, v.nome
  FROM public.vendedores v
  WHERE v.status = 'Ativo'
  ORDER BY v.nome;
END;
$$;

CREATE OR REPLACE FUNCTION public.buscar_clientes_transferencia(_termo text)
RETURNS TABLE (
  cliente_id uuid,
  source text,
  nome text,
  documento text,
  vendedor_id uuid,
  vendedor_nome text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _termo_limpo text := trim(coalesce(_termo, ''));
  _padrao text;
BEGIN
  IF auth.uid() IS NULL OR NOT (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR public.has_role(auth.uid(), 'gerente_ebd'::public.app_role)
    OR public.has_role(auth.uid(), 'transferir_clientes'::public.app_role)
  ) THEN
    RAISE EXCEPTION 'Sem permissão para pesquisar clientes para transferência';
  END IF;

  IF char_length(_termo_limpo) < 2 THEN
    RETURN;
  END IF;

  _padrao := '%' || _termo_limpo || '%';

  RETURN QUERY
  SELECT
    resultado.cliente_id,
    resultado.source,
    resultado.nome,
    resultado.documento,
    resultado.vendedor_id,
    v.nome AS vendedor_nome
  FROM (
    SELECT
      c.id AS cliente_id,
      'ebd_clientes'::text AS source,
      c.nome_igreja AS nome,
      coalesce(c.cnpj, c.cpf, '')::text AS documento,
      c.vendedor_id AS vendedor_id
    FROM public.ebd_clientes c
    WHERE c.nome_igreja ILIKE _padrao
      OR c.email_superintendente ILIKE _padrao
      OR coalesce(c.cnpj, '') ILIKE _padrao
      OR coalesce(c.cpf, '') ILIKE _padrao

    UNION ALL

    SELECT
      ch.id AS cliente_id,
      'churches'::text AS source,
      ch.church_name AS nome,
      coalesce(ch.cnpj, '')::text AS documento,
      ch.vendedor_id AS vendedor_id
    FROM public.churches ch
    WHERE ch.church_name ILIKE _padrao
      OR ch.pastor_email ILIKE _padrao
      OR coalesce(ch.cnpj, '') ILIKE _padrao
  ) resultado
  LEFT JOIN public.vendedores v ON v.id = resultado.vendedor_id
  ORDER BY resultado.nome
  LIMIT 30;
END;
$$;

CREATE OR REPLACE FUNCTION public.transfer_cliente_vendedor(
  _source text,
  _cliente_id uuid,
  _vendedor_id uuid
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _novo_email_bling text;
  _novo_vendedor_nome text;
  _is_admin_ou_gerente boolean;
  _is_transferencia boolean;
BEGIN
  _is_admin_ou_gerente :=
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR public.has_role(auth.uid(), 'gerente_ebd'::public.app_role);
  _is_transferencia := public.has_role(auth.uid(), 'transferir_clientes'::public.app_role);

  IF auth.uid() IS NULL OR NOT (_is_admin_ou_gerente OR _is_transferencia) THEN
    RAISE EXCEPTION 'Sem permissão para transferir cliente';
  END IF;

  IF _is_transferencia AND NOT _is_admin_ou_gerente THEN
    IF _vendedor_id IS NULL THEN
      RAISE EXCEPTION 'Selecione o vendedor que receberá o cliente';
    END IF;

    IF NOT EXISTS (
      SELECT 1 FROM public.vendedores v
      WHERE v.id = _vendedor_id AND v.status = 'Ativo'
    ) THEN
      RAISE EXCEPTION 'Vendedor de destino não encontrado ou inativo';
    END IF;
  END IF;

  IF _vendedor_id IS NOT NULL THEN
    SELECT coalesce(email_bling, email), nome
    INTO _novo_email_bling, _novo_vendedor_nome
    FROM public.vendedores
    WHERE id = _vendedor_id;
  END IF;

  IF _source = 'ebd_clientes' THEN
    UPDATE public.ebd_clientes
    SET vendedor_id = _vendedor_id,
        updated_at = now()
    WHERE id = _cliente_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Cliente não encontrado em ebd_clientes';
    END IF;

    UPDATE public.vendedor_propostas
    SET vendedor_id = _vendedor_id,
        vendedor_nome = _novo_vendedor_nome,
        updated_at = now()
    WHERE cliente_id = _cliente_id
      AND status IN ('Em análise', 'Pendente');

  ELSIF _source = 'churches' THEN
    UPDATE public.churches
    SET vendedor_id = _vendedor_id,
        updated_at = now()
    WHERE id = _cliente_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Cliente não encontrado em churches';
    END IF;
  ELSE
    RAISE EXCEPTION 'Source inválido: %', _source;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.listar_vendedores_transferencia() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.buscar_clientes_transferencia(text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.transfer_cliente_vendedor(text, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.listar_vendedores_transferencia() TO authenticated;
GRANT EXECUTE ON FUNCTION public.buscar_clientes_transferencia(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.transfer_cliente_vendedor(text, uuid, uuid) TO authenticated;