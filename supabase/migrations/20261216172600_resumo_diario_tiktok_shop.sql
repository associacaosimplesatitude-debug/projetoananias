-- The WhatsApp link opens a public report. Do not add marketplace financial
-- data to its anonymous RPC. This separate aggregate is administrative only.
CREATE FUNCTION public.get_resumo_diario_tiktok_shop(data_ref date)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  hoje date := (CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')::date;
  resultado jsonb;
BEGIN
  IF auth.uid() IS NULL OR NOT COALESCE(public.has_role(auth.uid(), 'admin'), false) THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;
  IF data_ref IS NULL OR data_ref < hoje - 90 OR data_ref > hoje THEN
    RAISE EXCEPTION 'data_fora_intervalo' USING ERRCODE = '22023';
  END IF;

  -- Ingestion already enforces a unique bling_order_id. Use the date of the
  -- order, not the date of import. Payment statuses are not yet reconciled.
  SELECT jsonb_build_object(
    'pedidos', COUNT(*),
    'cancelados', COUNT(*) FILTER (WHERE p.status_pagamento = 'Cancelado'),
    'valor_pedidos', COALESCE(SUM(p.valor_total) FILTER (
      WHERE p.status_pagamento IS DISTINCT FROM 'Cancelado'), 0)
  ) INTO resultado
  FROM public.bling_marketplace_pedidos p
  WHERE p.marketplace = 'TIKTOK_SHOP'
    AND p.order_date >= (data_ref::timestamp AT TIME ZONE 'America/Sao_Paulo')
    AND p.order_date < ((data_ref + 1)::timestamp AT TIME ZONE 'America/Sao_Paulo');
  RETURN resultado;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_resumo_diario_tiktok_shop(date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_resumo_diario_tiktok_shop(date) TO authenticated;
