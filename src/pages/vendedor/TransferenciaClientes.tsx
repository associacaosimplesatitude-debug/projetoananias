import { FormEvent, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRightLeft, Loader2, Search, ShieldX, UserRoundCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useUserRole } from "@/hooks/useUserRole";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type ClientSource = "ebd_clientes" | "churches";

interface ClienteTransferencia {
  cliente_id: string;
  source: ClientSource;
  nome: string;
  documento: string;
  vendedor_id: string | null;
  vendedor_nome: string | null;
}

interface VendedorTransferencia {
  id: string;
  nome: string;
}

function formatarDocumento(documento: string) {
  const digitos = documento.replace(/\D/g, "");
  if (digitos.length === 14) {
    return digitos.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
  }
  if (digitos.length === 11) {
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  }
  return documento;
}

export default function TransferenciaClientes() {
  const { roles, loading: rolesLoading } = useUserRole();
  const queryClient = useQueryClient();
  const [termo, setTermo] = useState("");
  const [termoPesquisado, setTermoPesquisado] = useState("");
  const [clienteSelecionado, setClienteSelecionado] = useState<ClienteTransferencia | null>(null);
  const [vendedorDestino, setVendedorDestino] = useState("");
  const [confirmacaoAberta, setConfirmacaoAberta] = useState(false);

  const canTransfer = roles.some((role) =>
    ["admin", "gerente_ebd", "transferir_clientes"].includes(role)
  );

  const vendedoresQuery = useQuery({
    queryKey: ["transferencia-vendedores-ativos"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("listar_vendedores_transferencia");
      if (error) throw error;
      return (data || []) as VendedorTransferencia[];
    },
    enabled: canTransfer,
    staleTime: 5 * 60 * 1000,
  });

  const clientesQuery = useQuery({
    queryKey: ["transferencia-clientes-busca", termoPesquisado],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("buscar_clientes_transferencia", {
        _termo: termoPesquisado,
      });
      if (error) throw error;
      return (data || []) as ClienteTransferencia[];
    },
    enabled: canTransfer && termoPesquisado.trim().length >= 2,
  });

  const transferMutation = useMutation({
    mutationFn: async () => {
      if (!clienteSelecionado || !vendedorDestino) {
        throw new Error("Selecione o cliente e o vendedor de destino.");
      }
      if (clienteSelecionado.vendedor_id === vendedorDestino) {
        throw new Error("O cliente já pertence a esse vendedor.");
      }

      const { error } = await supabase.rpc("transfer_cliente_vendedor", {
        _source: clienteSelecionado.source,
        _cliente_id: clienteSelecionado.cliente_id,
        _vendedor_id: vendedorDestino,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      const nomeVendedor = vendedoresQuery.data?.find((v) => v.id === vendedorDestino)?.nome;
      toast.success(`Cliente transferido para ${nomeVendedor || "o novo vendedor"}.`);
      setConfirmacaoAberta(false);
      setClienteSelecionado(null);
      setVendedorDestino("");
      queryClient.invalidateQueries({ queryKey: ["transferencia-clientes-busca", termoPesquisado] });
      queryClient.invalidateQueries({ queryKey: ["ebd-clients"] });
      queryClient.invalidateQueries({ queryKey: ["churches-all"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Não foi possível transferir o cliente.");
    },
  });

  const vendedoresDisponiveis = useMemo(
    () => (vendedoresQuery.data || []).filter((v) => v.id !== clienteSelecionado?.vendedor_id),
    [vendedoresQuery.data, clienteSelecionado?.vendedor_id]
  );

  const vendedorDestinoNome = vendedoresQuery.data?.find((v) => v.id === vendedorDestino)?.nome;

  function pesquisar(event: FormEvent) {
    event.preventDefault();
    const termoLimpo = termo.trim();
    if (termoLimpo.length < 2) return;
    setClienteSelecionado(null);
    setVendedorDestino("");
    setTermoPesquisado(termoLimpo);
  }

  if (rolesLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Carregando permissões" />
      </div>
    );
  }

  if (!canTransfer) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardHeader className="text-center">
          <ShieldX className="mx-auto mb-2 h-10 w-10 text-muted-foreground" />
          <CardTitle>Acesso restrito</CardTitle>
          <CardDescription>
            Você não tem permissão para transferir clientes entre vendedores.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <ArrowRightLeft className="h-6 w-6 text-primary" />
          Transferência de clientes
        </h1>
        <p className="mt-1 text-muted-foreground">
          Localize o cliente, confira o vendedor atual e escolha quem receberá o atendimento.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Localizar cliente</CardTitle>
          <CardDescription>Pesquise por nome, CPF, CNPJ ou e-mail.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={pesquisar} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <Label htmlFor="busca-cliente-transferencia">Cliente</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="busca-cliente-transferencia"
                  value={termo}
                  onChange={(event) => setTermo(event.target.value)}
                  placeholder="Digite pelo menos 2 caracteres"
                  className="pl-9"
                  autoComplete="off"
                />
              </div>
            </div>
            <Button type="submit" disabled={termo.trim().length < 2 || clientesQuery.isFetching}>
              {clientesQuery.isFetching ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Search className="mr-2 h-4 w-4" />
              )}
              Buscar cliente
            </Button>
          </form>

          {clientesQuery.isError && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              Não foi possível pesquisar clientes. Verifique sua permissão e tente novamente.
            </p>
          )}

          {termoPesquisado && !clientesQuery.isFetching && !clientesQuery.isError && (
            <div className="mt-5 space-y-2" aria-live="polite">
              <p className="text-sm text-muted-foreground">
                {clientesQuery.data?.length || 0} resultado(s) para “{termoPesquisado}”
              </p>
              {clientesQuery.data?.length === 0 ? (
                <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
                  Nenhum cliente encontrado.
                </div>
              ) : (
                <div className="divide-y rounded-md border">
                  {clientesQuery.data?.map((cliente) => {
                    const selecionado = clienteSelecionado?.cliente_id === cliente.cliente_id
                      && clienteSelecionado.source === cliente.source;
                    return (
                      <button
                        type="button"
                        key={`${cliente.source}-${cliente.cliente_id}`}
                        onClick={() => {
                          setClienteSelecionado(cliente);
                          setVendedorDestino("");
                        }}
                        className={`flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-muted/50 ${selecionado ? "bg-primary/10" : ""}`}
                        aria-pressed={selecionado}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{cliente.nome}</span>
                          <span className="mt-1 block text-sm text-muted-foreground">
                            {cliente.documento ? `${formatarDocumento(cliente.documento)} · ` : ""}
                            Vendedor atual: {cliente.vendedor_nome || "Sem vendedor"}
                          </span>
                        </span>
                        {selecionado && <UserRoundCheck className="h-5 w-5 shrink-0 text-primary" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {clienteSelecionado && (
        <Card>
          <CardHeader>
            <CardTitle>2. Escolher o novo vendedor</CardTitle>
            <CardDescription>
              {clienteSelecionado.nome} está com {clienteSelecionado.vendedor_nome || "nenhum vendedor"}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="vendedor-destino">Vendedor de destino</Label>
              <Select value={vendedorDestino} onValueChange={setVendedorDestino}>
                <SelectTrigger id="vendedor-destino" className="w-full">
                  <SelectValue placeholder="Selecione um vendedor ativo" />
                </SelectTrigger>
                <SelectContent>
                  {vendedoresDisponiveis.map((vendedor) => (
                    <SelectItem key={vendedor.id} value={vendedor.id}>
                      {vendedor.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {vendedoresQuery.isLoading && (
                <p className="text-sm text-muted-foreground">Carregando vendedores...</p>
              )}
              {vendedoresQuery.isError && (
                <p role="alert" className="text-sm text-destructive">
                  Não foi possível carregar os vendedores.
                </p>
              )}
            </div>

            <AlertDialog open={confirmacaoAberta} onOpenChange={setConfirmacaoAberta}>
              <AlertDialogTrigger asChild>
                <Button disabled={!vendedorDestino || transferMutation.isPending} className="w-full sm:w-auto">
                  <ArrowRightLeft className="mr-2 h-4 w-4" />
                  Revisar transferência
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Confirmar transferência?</AlertDialogTitle>
                  <AlertDialogDescription>
                    <strong>{clienteSelecionado.nome}</strong> deixará de ser atendido por{" "}
                    <strong>{clienteSelecionado.vendedor_nome || "sem vendedor"}</strong> e passará para{" "}
                    <strong>{vendedorDestinoNome}</strong>. Propostas pendentes acompanharão o cliente,
                    preservando o comportamento atual.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={transferMutation.isPending}>Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    disabled={transferMutation.isPending}
                    onClick={(event) => {
                      event.preventDefault();
                      transferMutation.mutate();
                    }}
                  >
                    {transferMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Confirmar transferência
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
