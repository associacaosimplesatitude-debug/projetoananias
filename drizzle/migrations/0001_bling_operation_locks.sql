CREATE TABLE IF NOT EXISTS public.bling_operation_locks (
  key text PRIMARY KEY,
  status text NOT NULL DEFAULT 'em_andamento',
  result jsonb,
  attempts integer NOT NULL DEFAULT 1,
  locked_until timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.bling_operation_locks TO authenticated;
GRANT ALL ON public.bling_operation_locks TO service_role;
ALTER TABLE public.bling_operation_locks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins veem travas Bling" ON public.bling_operation_locks FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'superadmin'));

CREATE OR REPLACE FUNCTION public.bling_lock_acquire(p_key text, p_ttl_seconds integer, p_force boolean DEFAULT false)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.bling_operation_locks;
BEGIN
  INSERT INTO public.bling_operation_locks(key, status, locked_until)
  VALUES (p_key, 'em_andamento', now() + make_interval(secs => p_ttl_seconds))
  ON CONFLICT (key) DO UPDATE SET status='em_andamento', attempts=bling_operation_locks.attempts+1,
    locked_until=EXCLUDED.locked_until, updated_at=now()
  WHERE bling_operation_locks.status IN ('falhou','liberado')
     OR (bling_operation_locks.status='em_andamento' AND bling_operation_locks.locked_until < now())
     OR (p_force AND bling_operation_locks.status='incerto')
  RETURNING * INTO r;
  IF FOUND THEN RETURN jsonb_build_object('acquired', true); END IF;
  SELECT * INTO r FROM public.bling_operation_locks WHERE key=p_key;
  RETURN jsonb_build_object('acquired', false, 'status', r.status, 'result', r.result);
END $$;

CREATE OR REPLACE FUNCTION public.bling_lock_release(p_key text, p_status text, p_result jsonb DEFAULT NULL)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE public.bling_operation_locks SET status=p_status, result=COALESCE(p_result,result), locked_until=now(), updated_at=now() WHERE key=p_key;
$$;
REVOKE ALL ON FUNCTION public.bling_lock_acquire(text,integer,boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bling_lock_release(text,text,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bling_lock_acquire(text,integer,boolean) TO service_role;
GRANT EXECUTE ON FUNCTION public.bling_lock_release(text,text,jsonb) TO service_role;