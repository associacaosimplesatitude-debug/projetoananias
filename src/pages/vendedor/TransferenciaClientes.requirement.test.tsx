import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TransferenciaClientes from "./TransferenciaClientes";

const rpcMock = vi.fn();
let rolesDaSessao: string[] = [];

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { rpc: (...args: unknown[]) => rpcMock(...args) },
}));

vi.mock("@/hooks/useUserRole", () => ({
  useUserRole: () => ({ roles: rolesDaSessao, loading: false }),
}));

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <TransferenciaClientes />
    </QueryClientProvider>
  );
}

beforeEach(() => {
  rpcMock.mockReset();
  rolesDaSessao = [];
});

describe("Quem pode transferir clientes entre vendedores", () => {
  it("Um vendedor sem a permissão específica não vê a operação nem consulta os dados", () => {
    rolesDaSessao = ["client"];
    renderPage();

    expect(screen.getByText("Acesso restrito")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Buscar cliente" })).not.toBeInTheDocument();
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it("Quem tem somente a permissão de transferência consegue localizar um cliente e escolher o destino", async () => {
    rolesDaSessao = ["transferir_clientes"];
    rpcMock.mockImplementation(async (name: string) => {
      if (name === "listar_vendedores_transferencia") {
        return { data: [{ id: "vendedor-2", nome: "Vendedora Destino" }], error: null };
      }
      if (name === "buscar_clientes_transferencia") {
        return {
          data: [{
            cliente_id: "cliente-1",
            source: "ebd_clientes",
            nome: "Igreja Teste",
            documento: "12345678901",
            vendedor_id: "vendedor-1",
            vendedor_nome: "Vendedor Atual",
          }],
          error: null,
        };
      }
      return { data: null, error: null };
    });

    renderPage();
    fireEvent.change(screen.getByLabelText("Cliente"), { target: { value: "Igreja" } });
    fireEvent.click(screen.getByRole("button", { name: "Buscar cliente" }));

    expect(await screen.findByText("Igreja Teste")).toBeInTheDocument();
    expect(rpcMock).toHaveBeenCalledWith("buscar_clientes_transferencia", { _termo: "Igreja" });
    fireEvent.click(screen.getByRole("button", { name: /Igreja Teste/ }));
    expect(screen.getByText("2. Escolher o novo vendedor")).toBeInTheDocument();
    await waitFor(() => {
      expect(rpcMock).toHaveBeenCalledWith("listar_vendedores_transferencia");
    });
  });
});
