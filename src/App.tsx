import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { DomainBrandingProvider } from "@/contexts/DomainBrandingContext";
import { ImpersonationProvider } from "@/contexts/ImpersonationContext";
import { ConditionalNavigation } from "@/components/layout/ConditionalNavigation";
import { PaymentBanner } from "@/components/layout/PaymentBanner";
import { PwaInstallBanner } from "@/components/PwaInstallBanner";
import { EBDTrimesterBanner } from "@/components/ebd/EBDTrimesterBanner";
import ProtectedRoute from "@/components/ProtectedRoute";
import RequireSuperadmin from "@/components/RequireSuperadmin";
import RequireAuditoriaAccess from "@/components/RequireAuditoriaAccess";
import ModuleProtectedRoute from "@/components/ModuleProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import ConfirmacaoWhatsApp from "./pages/ConfirmacaoWhatsApp";
import DiretoriaForm from "./pages/DiretoriaForm";
import Members from "./pages/Members";
import ChurchMembers from "./pages/ChurchMembers";
import ChurchUsers from "./pages/ChurchUsers";
import FinancialEntries from "./pages/FinancialEntries";
import FinancialExpenses from "./pages/FinancialExpenses";
import FinancialDashboard from "./pages/FinancialDashboard";
import BankAccounts from "./pages/BankAccounts";
import BankTransfers from "./pages/BankTransfers";
import AccountingReports from "./pages/reports/AccountingReports";
import AccountingJournal from "./pages/reports/AccountingJournal";
import IncomeStatement from "./pages/reports/IncomeStatement";
import BalanceSheet from "./pages/reports/BalanceSheet";
import MyProfile from "./pages/MyProfile";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminClients from "./pages/admin/Clients";
import AdminClientManagement from "./pages/admin/ClientManagement";
import AdminClientView from "./pages/admin/ClientView";
import AdminProcessList from "./pages/admin/ProcessList";
import AdminTasks from "./pages/admin/Tasks";
import AdminUsers from "./pages/admin/Users";
import AdminAccountsReceivable from "./pages/admin/AccountsReceivable";
import AdminAccountsPayable from "./pages/admin/AccountsPayable";
import AdminFinancialReports from "./pages/admin/FinancialReports";
import AdminStageManagement from "./pages/admin/StageManagement";
import BrandingCustomization from "./pages/admin/BrandingCustomization";
import ClientModules from "./pages/admin/ClientModules";
import AdminEBDCurriculo from "./pages/admin/EBDCurriculo";
import AdminEBDQuizMestre from "./pages/admin/EBDQuizMestre";
import AdminEBDConteudoBiblico from "./pages/admin/EBDConteudoBiblico";
import AdminOrders from "./pages/admin/Orders";
import StripeTeste from "./pages/admin/StripeTeste";
import AdminEBD from "./pages/admin/AdminEBD";
import ResumoDiario from "./pages/admin/ResumoDiario";
import ResumoDiarioDestinatarios from "./pages/admin/ResumoDiarioDestinatarios";
import AdminEBDPropostasPage from "./pages/admin/AdminEBDPropostasPage";
import AuditoriaVendedor from "./pages/admin/AuditoriaVendedor";
import AprovacaoFaturamento from "./pages/admin/AprovacaoFaturamento";
import GestaoComissoes from "./pages/admin/GestaoComissoes";
import ComissaoAlfaMarketing from "./pages/admin/ComissaoAlfaMarketing";
import LeadsLandingPage from "./pages/admin/LeadsLandingPage";
import AdminEBDClientes from "./pages/admin/AdminEBDClientes";
import AtribuirClientes from "./pages/admin/AtribuirClientes";
import TransferRequests from "./pages/admin/TransferRequests";
import EBDSystemUsers from "./pages/admin/EBDSystemUsers";
import WhatsAppPanel from "./pages/admin/WhatsAppPanel";
import CampaignTracking from "./pages/admin/CampaignTracking";
import MarketingPanel from "./pages/admin/MarketingPanel";
import RequireCampaignReportAccess from "@/components/RequireCampaignReportAccess";
import EbdRetencao from "./pages/admin/EbdRetencao";
import SorteioAdmin from "./pages/admin/SorteioAdmin";
import EventosAdmin from "./pages/admin/EventosAdmin";
import AtendimentoWhatsApp from "./pages/admin/AtendimentoWhatsApp";
import { AdminEBDLayout } from "@/components/admin/AdminEBDLayout";
import { EBDLayout } from "@/components/ebd/EBDLayout";
import { ProfessorLayout } from "@/components/ebd/ProfessorLayout";
import { AlunoLayout } from "@/components/ebd/aluno/AlunoLayout";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { RoyaltiesAdminLayout } from "@/components/royalties/RoyaltiesAdminLayout";
import { AutorLayout } from "@/components/royalties/AutorLayout";
import { RoyaltiesProtectedRoute } from "@/components/royalties/RoyaltiesProtectedRoute";
import BlingIntegration from "./pages/admin/BlingIntegration";
import BlingSyncErrors from "./pages/admin/BlingSyncErrors";
import RevistasDigitais from "./pages/admin/RevistasDigitais";
import RevistasAssinaturas from "./pages/admin/RevistasAssinaturas";
import RevistaLicencasAdmin from "./pages/admin/RevistaLicencasAdmin";
import RevistaMapeamentos from "./pages/admin/RevistaMapeamentos";
import RevistaMapa from "./pages/admin/RevistaMapa";
import LicencasPanel from "./pages/ebd/aluno/LicencasPanel";
import AlunoRevistaVirtual from "./pages/ebd/aluno/AlunoRevistaVirtual";
import RevistaLeitor from "./pages/ebd/aluno/RevistaLeitor";
import RevistaLeituraContinua from "./pages/ebd/aluno/RevistaLeituraContinua";
import LivroDigitalLeitura from "./pages/ebd/aluno/LivroDigitalLeitura";
import ShopifyIntegration from "./pages/admin/ShopifyIntegration";
import PaymentBlocked from "./pages/PaymentBlocked";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import NotFound from "./pages/NotFound";
import DashboardRedirect from "./components/DashboardRedirect";

// Agente IA Supervision
import { AgenteIALayout } from "@/components/admin/agente-ia/AgenteIALayout";
import AgenteIAIndex from "./pages/admin/agente-ia/Index";
import AgenteIAAprovacoes from "./pages/admin/agente-ia/Aprovacoes";
import AgenteIAConversas from "./pages/admin/agente-ia/Conversas";
import AgenteIAConversaDetalhe from "./pages/admin/agente-ia/ConversaDetalhe";
import AgenteIAEscalations from "./pages/admin/agente-ia/Escalations";
import AgenteIAMetricas from "./pages/admin/agente-ia/Metricas";
import AdminAgenteTeste from "./pages/admin/AdminAgenteTeste";

// Royalties Pages
import RoyaltiesDashboard from "./pages/royalties/Dashboard";
import RoyaltiesAutores from "./pages/royalties/Autores";
import RoyaltiesAutorDetalhes from "./pages/royalties/AutorDetalhes";
import RoyaltiesLivros from "./pages/royalties/Livros";
import RoyaltiesVendas from "./pages/royalties/Vendas";
import RoyaltiesPagamentos from "./pages/royalties/Pagamentos";
import RoyaltiesRelatorios from "./pages/royalties/Relatorios";
import RoyaltiesAfiliados from "./pages/royalties/Afiliados";
import RoyaltiesContratos from "./pages/royalties/Contratos";
import RoyaltiesResgates from "./pages/royalties/Resgates";
import RoyaltiesEmails from "./pages/royalties/Emails";

// Autor Pages
import AutorDashboard from "./pages/autor/Dashboard";
import AutorMeusLivros from "./pages/autor/MeusLivros";
import AutorContratos from "./pages/autor/Contratos";
import AutorExtrato from "./pages/autor/Extrato";
import AutorMeusPagamentos from "./pages/autor/MeusPagamentos";
import AutorPerfil from "./pages/autor/Perfil";
import AutorMeusAfiliados from "./pages/autor/MeusAfiliados";
import AutorLoja from "./pages/autor/Loja";
import AutorMeusResgates from "./pages/autor/MeusResgates";

// Public Landing Pages
import LivroLandingPage from "./pages/public/LivroLandingPage";
import SorteioLanding from "./pages/public/SorteioLanding";
import EventoLanding from "./pages/public/EventoLanding";
import SorteioAge26Landing from "./pages/public/SorteioAge26Landing";
import SorteioAge26Obrigado from "./pages/public/SorteioAge26Obrigado";
import EmbaixadoraLanding from "./pages/public/EmbaixadoraLanding";
import EmbaixadoraPainel from "./pages/public/EmbaixadoraPainel";
import EmbaixadoraRedirect from "./pages/public/EmbaixadoraRedirect";
import EscolhaVersao from "./pages/EscolhaVersao";

// EBD Pages
import EBDIndex from "./pages/ebd/Index";
import EBDDashboard from "./pages/ebd/Dashboard";
import EBDStudents from "./pages/ebd/Students";
import EBDTeachers from "./pages/ebd/Teachers";
import EBDClassrooms from "./pages/ebd/Classrooms";
import EBDQuizzes from "./pages/ebd/Quizzes";
import EBDSchedule from "./pages/ebd/Schedule";
import EBDAtivarRevistas from "./pages/ebd/AtivarRevistas";
import EBDAgeRanges from "./pages/ebd/AgeRanges";
import EBDPlanejamento from "./pages/ebd/PlanejamentoEscolar";
import EBDCatalogo from "./pages/ebd/Catalogo";
import EBDCarrinho from "./pages/ebd/Carrinho";
import EBDCheckout from "./pages/ebd/Checkout";
import EBDCheckoutBling from "./pages/ebd/CheckoutBling";
import EBDCheckoutShopifyMP from "./pages/ebd/CheckoutShopifyMP";
import EBDMyOrders from "./pages/ebd/MyOrders";
import EBDOrderSuccess from "./pages/ebd/OrderSuccess";
import EBDFrequenciaRelatorio from "./pages/ebd/FrequenciaRelatorio";
import EBDAdmin from "./pages/ebd/Admin";
import RegistrarWebhook from "./pages/ebd/RegistrarWebhook";
import EBDLancamentoManual from "./pages/ebd/LancamentoManual";
import EBDClassroomForm from "./pages/ebd/ClassroomForm";
import EBDAreaAluno from "./pages/ebd/AreaAluno";
import EBDDesafioBiblico from "./pages/ebd/DesafioBiblico";
import EBDDesafioLiderPlay from "./pages/ebd/DesafioLiderPlay";
import EBDDesafioAcompanhamento from "./pages/ebd/DesafioAcompanhamento";
import EBDDesafioLeituraRelatorio from "./pages/ebd/DesafioLeituraRelatorio";
import EBDAlunoPerfil from "./pages/ebd/AlunoPerfil";
import CadastroAlunoPublico from "./pages/ebd/CadastroAlunoPublico";
import CadastroRevistaPublico from "./pages/ebd/CadastroRevistaPublico";
import PagamentoRevistaPublico from "./pages/ebd/PagamentoRevistaPublico";

// Revista Digital Pública (Shopify)
import RevistaAcesso from "./pages/revista/RevistaAcesso";
import RevistaLeitura from "./pages/revista/RevistaLeitura";

// Leitor CG
import LeitorAcesso from "./pages/leitor/LeitorAcesso";
import LeitorLeitura from "./pages/leitor/LeitorLeitura";

// Portal Multi-Licença (antigo Superintendente)
import { SuperintendenteLayout } from "./components/superintendente/SuperintendenteLayout";
import { RequireSuperintendente } from "./components/superintendente/RequireSuperintendente";
import SuperintendenteHome from "./pages/superintendente/SuperintendenteHome";
import SuperintendenteLogin from "./pages/superintendente/SuperintendenteLogin";
import RedefinirSenhaPage from "./pages/superintendente/RedefinirSenhaPage";

// Redirect 301-style client-side de /superintendente/* → /multi-licenca/*
function SuperintendenteLegacyRedirect() {
  const location = useLocation();
  const newPath =
    location.pathname.replace(/^\/superintendente/, "/multi-licenca") || "/multi-licenca";
  return <Navigate to={`${newPath}${location.search}${location.hash}`} replace />;
}

// Aluno Module Pages
import AlunoHome from "./pages/ebd/aluno/AlunoHome";
import AlunoTurma from "./pages/ebd/aluno/AlunoTurma";
import AlunoAulasPage from "./pages/ebd/aluno/AlunoAulasPage";
import AlunoLeiturasPage from "./pages/ebd/aluno/AlunoLeiturasPage";
import AlunoPerfilPage from "./pages/ebd/aluno/AlunoPerfilPage";
import AlunoQuizPage from "./pages/ebd/aluno/AlunoQuizPage";

// Professor Module Pages
import ProfessorHome from "./pages/ebd/professor/ProfessorHome";
import ProfessorEscala from "./pages/ebd/professor/ProfessorEscala";
import ProfessorClasse from "./pages/ebd/professor/ProfessorClasse";
import ProfessorAulas from "./pages/ebd/professor/ProfessorAulas";
import ProfessorLancamentos from "./pages/ebd/professor/ProfessorLancamentos";
import ProfessorQuizzes from "./pages/ebd/professor/ProfessorQuizzes";
import ProfessorRelatorios from "./pages/ebd/professor/ProfessorRelatorios";

// Vendedor Pages
import VendedorDashboard from "./pages/vendedor/VendedorDashboard";
import VendedorCatalogo from "./pages/vendedor/VendedorCatalogo";
import VendedorAtivacaoEBD from "./pages/vendedor/VendedorAtivacaoEBD";
import VendedorClientes from "./pages/vendedor/VendedorClientes";
import VendedorPendentes from "./pages/vendedor/VendedorPendentes";
import VendedorProximasCompras from "./pages/vendedor/VendedorProximasCompras";
import VendedorEmRisco from "./pages/vendedor/VendedorEmRisco";
import VendedorPosVenda from "./pages/vendedor/VendedorPosVenda";
import VendedorLeadsPage from "./pages/vendedor/VendedorLeadsPage";
import VendedorLeadsLandingPage from "./pages/vendedor/VendedorLeadsLandingPage";
import VendedorPedidosPage from "./pages/vendedor/VendedorPedidosPage";
import VendedorNotasEmitidas from "./pages/vendedor/VendedorNotasEmitidas";
import VendedorParcelas from "./pages/vendedor/VendedorParcelas";
import { VendedorLayout } from "./components/vendedor/VendedorLayout";
import { VendedorProtectedRoute } from "./components/vendedor/VendedorProtectedRoute";
import VendedorCalculadoraPeso from "./pages/vendedor/VendedorCalculadoraPeso";
import VendedorPDV from "./pages/vendedor/VendedorPDV";
import VendedorEmailsEBD from "./pages/vendedor/VendedorEmailsEBD";
import VendedorFunil from "./pages/vendedor/VendedorFunil";
import VendedorIntegracoes from "./pages/vendedor/VendedorIntegracoes";
import VendedorWhatsApp from "./pages/vendedor/VendedorWhatsApp";
import TransferenciaClientes from "./pages/vendedor/TransferenciaClientes";

// Shopify Pages
import ShopifyPedidos from "./pages/shopify/ShopifyPedidos";
import PedidosOnline from "./pages/shopify/PedidosOnline";
import PedidosCentralGospel from "./pages/shopify/PedidosCentralGospel";
import PedidosAmazon from "./pages/shopify/PedidosAmazon";
import PedidosShopee from "./pages/shopify/PedidosShopee";
import PedidosMercadoLivre from "./pages/shopify/PedidosMercadoLivre";
import PedidosAdvecs from "./pages/shopify/PedidosAdvecs";
import PedidosAtacado from "./pages/shopify/PedidosAtacado";
import PedidosIgrejaCPF from "./pages/shopify/PedidosIgrejaCPF";
import PedidosIgrejaCNPJ from "./pages/shopify/PedidosIgrejaCNPJ";
import EBDLogin from "./pages/EBDLogin";
import AutorLogin from "./pages/AutorLogin";
import LandingEBD from "./pages/LandingEBD";
import OfertaEBD from "./pages/OfertaEBD";
import OfertaPersonalizada from "./pages/OfertaPersonalizada";
import Tutoriais from "./pages/Tutoriais";
import GestaoTutoriais from "./pages/admin/GestaoTutoriais";
import Apresentacao from "./pages/Apresentacao";
import ApresentacaoScreenshots from "./pages/admin/ApresentacaoScreenshots";
import Implementacoes from "./pages/admin/Implementacoes";
import GoogleAdsDashboard from "./pages/admin/GoogleAdsDashboard";
import MetaAdsDashboard from "./pages/admin/MetaAdsDashboard";
import GoogleAdsFaturamento from "./pages/admin/GoogleAdsFaturamento";
import GoogleAdsDocumentos from "./pages/admin/GoogleAdsDocumentos";
import GoogleAdsIntegracoes from "./pages/admin/GoogleAdsIntegracoes";
import GoogleNotasFiscais from "./pages/admin/GoogleNotasFiscais";
import GoogleRecargas from "./pages/admin/GoogleRecargas";

// Public Pages
import PropostaDigital from "./pages/PropostaDigital";
import EBDLandingRedirect from "./components/EBDLandingRedirect";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Evita recarregar as mesmas listas a cada troca de aba/foco da janela.
      // Ações que alteram dados continuam invalidando suas consultas.
      staleTime: 2 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <DomainBrandingProvider>
        <Toaster />
        <Sonner />
        <PwaInstallBanner />
        <BrowserRouter>
          <AuthProvider>
            <ImpersonationProvider>
            <Routes>
              <Route path="/auth" element={
                <EBDLandingRedirect>
                  <Auth />
                </EBDLandingRedirect>
              } />
              <Route path="/login/ebd" element={<EBDLogin />} />
              <Route path="/confirmacao-whatsapp" element={<ConfirmacaoWhatsApp />} />
              <Route path="/login/autor" element={<AutorLogin />} />
              <Route path="/gestao-ebd" element={<LandingEBD />} />
              <Route path="/apresentacao" element={<Apresentacao />} />
              <Route path="/proposta/:token" element={<PropostaDigital />} />
              <Route path="/ebd/checkout-shopify-mp" element={<EBDCheckoutShopifyMP />} />
              <Route path="/cadastro-aluno/:churchId" element={<CadastroAlunoPublico />} />
              <Route path="/cadastro/revista/:churchId" element={<CadastroRevistaPublico />} />
              <Route path="/pagar/:codigo" element={<PagamentoRevistaPublico />} />
              <Route path="/livro/:slug" element={<LivroLandingPage />} />
              <Route path="/evento/:slug" element={<EventoLanding />} />
              <Route path="/sorteio" element={<SorteioLanding />} />
              <Route path="/sorteio/age26" element={<SorteioAge26Landing />} />
              <Route path="/age26/obrigado" element={<SorteioAge26Obrigado />} />
              <Route path="/embaixadora" element={<EmbaixadoraLanding />} />
              <Route path="/embaixadora/painel" element={<EmbaixadoraPainel />} />
              <Route path="/r/:codigo" element={<EmbaixadoraRedirect />} />
              <Route path="/oferta-ebd" element={<OfertaEBD />} />
              <Route path="/oferta/:token" element={<OfertaPersonalizada />} />
              <Route path="/payment-blocked" element={<PaymentBlocked />} />
              <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
              <Route path="/revista/acesso" element={<RevistaAcesso />} />
              <Route path="/revista/leitura" element={<RevistaLeitura />} />
              <Route path="/leitor/acesso" element={<LeitorAcesso />} />
              <Route path="/leitor/leitura" element={<LeitorLeitura />} />
              <Route path="/escolha" element={<EscolhaVersao />} />
              {/* Resumo diário acessível publicamente via link do WhatsApp (?d=YYYY-MM-DD) */}
              <Route path="/admin/resumo-diario" element={<ResumoDiario />} />

              {/* Portal Multi-Licença (antigo Superintendente) */}
              <Route
                path="/superintendente"
                element={<Navigate to="/multi-licenca" replace />}
              />
              <Route
                path="/superintendente/*"
                element={<SuperintendenteLegacyRedirect />}
              />
              <Route path="/multi-licenca/login" element={<SuperintendenteLogin />} />
              <Route path="/multi-licenca/redefinir-senha" element={<RedefinirSenhaPage />} />
              <Route element={<RequireSuperintendente />}>
                <Route path="/multi-licenca" element={<SuperintendenteLayout />}>
                  <Route index element={<SuperintendenteHome />} />
                </Route>
              </Route>

            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <ConditionalNavigation>
                    <PaymentBanner />
                    <EBDTrimesterBanner />
                  <Routes>
                    <Route 
                      path="/" 
                      element={<DashboardRedirect />} 
                    />
                    <Route 
                      path="/abertura" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <Index />
                        </ModuleProtectedRoute>
                      } 
                    />
                    <Route path="/my-profile" element={<MyProfile />} />
                    <Route path="/tutoriais" element={<Tutoriais />} />
                    <Route 
                      path="/diretoria-form" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <DiretoriaForm />
                        </ModuleProtectedRoute>
                      } 
                    />
                    <Route path="/members" element={<Members />} />
                    <Route path="/church-members" element={<ChurchMembers />} />
                    <Route 
                      path="/entries" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <FinancialEntries />
                        </ModuleProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/expenses" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <FinancialExpenses />
                        </ModuleProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/dashboard" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <FinancialDashboard />
                        </ModuleProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/bank-accounts" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <BankAccounts />
                        </ModuleProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/bank-transfers" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                          <BankTransfers />
                        </ModuleProtectedRoute>
                      } 
                    />
          <Route 
            path="/reports/accounting" 
            element={
              <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                <AccountingReports />
              </ModuleProtectedRoute>
            } 
          />
          <Route 
            path="/reports/journal" 
            element={
              <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                <AccountingJournal />
              </ModuleProtectedRoute>
            } 
          />
          <Route 
            path="/reports/income-statement" 
            element={
              <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                <IncomeStatement />
              </ModuleProtectedRoute>
            } 
          />
          <Route 
            path="/reports/balance-sheet" 
            element={
              <ModuleProtectedRoute requiredModule="REOBOTE IGREJAS">
                <BalanceSheet />
              </ModuleProtectedRoute>
            } 
          />
                    
                    {/* EBD Index Route (redirect) */}
                    <Route 
                      path="/ebd" 
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE EBD">
                          <EBDIndex />
                        </ModuleProtectedRoute>
                      } 
                    />
                    
                    {/* EBD Superintendent Routes with Sidebar Layout */}
                    <Route
                      path="/ebd"
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE EBD">
                          <EBDLayout />
                        </ModuleProtectedRoute>
                      }
                    >
                      <Route path="dashboard" element={<EBDDashboard />} />
                      <Route path="students" element={<EBDStudents />} />
                      <Route path="teachers" element={<EBDTeachers />} />
                      <Route path="turmas" element={<EBDClassrooms />} />
                      <Route path="turmas/nova" element={<EBDClassroomForm />} />
                      <Route path="turmas/editar" element={<EBDClassroomForm />} />
                      <Route path="quizzes" element={<EBDQuizzes />} />
                      <Route path="schedule" element={<EBDSchedule />} />
                      <Route path="planejamento" element={<EBDPlanejamento />} />
                      <Route path="escala" element={<EBDSchedule />} />
                      <Route path="ativar-revistas" element={<EBDAtivarRevistas />} />
                      <Route path="catalogo" element={<EBDCatalogo />} />
                      <Route path="carrinho" element={<EBDCarrinho />} />
                      <Route path="checkout" element={<EBDCheckout />} />
                      <Route path="checkout-bling" element={<EBDCheckoutBling />} />
                      <Route path="checkout-shopify-mp" element={<EBDCheckoutShopifyMP />} />
                      <Route path="pedidos" element={<EBDMyOrders />} />
                      <Route path="my-orders" element={<EBDMyOrders />} />
                      <Route path="order-success" element={<EBDOrderSuccess />} />
                      <Route path="age-ranges" element={<EBDAgeRanges />} />
                      <Route path="frequencia/relatorio" element={<EBDFrequenciaRelatorio />} />
                      <Route path="relatorios/leitura-diaria" element={<EBDDesafioLeituraRelatorio />} />
                      <Route path="admin" element={<EBDAdmin />} />
                      <Route path="lancamento" element={<EBDLancamentoManual />} />
                      <Route path="lancamento-manual" element={<EBDLancamentoManual />} />
                      <Route path="area-aluno" element={<EBDAreaAluno />} />
                      <Route path="meu-perfil" element={<EBDAlunoPerfil />} />
                      <Route path="desafio-biblico" element={<EBDDesafioBiblico />} />
                      <Route path="desafio-biblico/:desafioId/jogar" element={<EBDDesafioLiderPlay />} />
                      <Route path="desafio-biblico/:desafioId/acompanhar" element={<EBDDesafioAcompanhamento />} />
                      <Route path="shopify-pedidos" element={<ShopifyPedidos />} />
                      <Route path="revista-virtual" element={<AlunoRevistaVirtual />} />
                      <Route path="revista-virtual/licencas" element={<LicencasPanel />} />
                      <Route path="revista/:revistaId/licao/:numero" element={<RevistaLeitor />} />
                      <Route path="revista/:revistaId/leitura-continua" element={<RevistaLeituraContinua />} />
                    </Route>

                    {/* Aluno Module Routes with Sidebar Layout */}
                    <Route
                      path="/ebd/aluno"
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE EBD">
                          <AlunoLayout />
                        </ModuleProtectedRoute>
                      }
                    >
                      <Route index element={<AlunoHome />} />
                      <Route path="turma" element={<AlunoTurma />} />
                      <Route path="aulas" element={<AlunoAulasPage />} />
                      <Route path="leituras" element={<AlunoLeiturasPage />} />
                      <Route path="perfil" element={<AlunoPerfilPage />} />
                      <Route path="quiz/:quizId" element={<AlunoQuizPage />} />
                      <Route path="revista-virtual" element={<AlunoRevistaVirtual />} />
                      <Route path="revista/:revistaId/licao/:numero" element={<RevistaLeitor />} />
                      <Route path="revista/:revistaId/leitura-continua" element={<RevistaLeituraContinua />} />
                    </Route>

                    {/* Professor Module Routes with Sidebar Layout */}
                    <Route
                      path="/ebd/professor"
                      element={
                        <ModuleProtectedRoute requiredModule="REOBOTE EBD">
                          <ProfessorLayout />
                        </ModuleProtectedRoute>
                      }
                    >
                      <Route index element={<ProfessorHome />} />
                      <Route path="escala" element={<ProfessorEscala />} />
                      <Route path="classe" element={<ProfessorClasse />} />
                      <Route path="aulas" element={<ProfessorAulas />} />
                      <Route path="lancamentos" element={<ProfessorLancamentos />} />
                      <Route path="quizzes" element={<ProfessorQuizzes />} />
                      <Route path="relatorios" element={<ProfessorRelatorios />} />
                      <Route path="revista-virtual" element={<AlunoRevistaVirtual />} />
                      <Route path="revista/:revistaId/licao/:numero" element={<RevistaLeitor />} />
                      <Route path="revista/:revistaId/leitura-continua" element={<RevistaLeituraContinua />} />
                    </Route>
                    
                    <Route path="/settings/users" element={<ChurchUsers />} />
                    <Route path="/ebd/livro/:revistaId/ler" element={<ProtectedRoute><LivroDigitalLeitura /></ProtectedRoute>} />
                    
                    {/* Admin Routes with Layout */}
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute requireAdmin>
                          <AdminLayout />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<AdminDashboard />} />
                      <Route path="clients" element={<AdminClients />} />
                      <Route path="processos" element={<AdminProcessList />} />
                      <Route path="client-view/:id" element={<AdminClientView />} />
                      <Route path="clients/:churchId" element={<AdminClientManagement />} />
                      <Route path="tasks" element={<AdminTasks />} />
                      <Route path="users" element={<AdminUsers />} />
                      <Route path="receivable" element={<AdminAccountsReceivable />} />
                      <Route path="payable" element={<AdminAccountsPayable />} />
                      <Route path="reports" element={<AdminFinancialReports />} />
                      <Route path="stages" element={<AdminStageManagement />} />
                      <Route path="clients/:clientId/modules" element={<ClientModules />} />
                      <Route path="branding" element={<BrandingCustomization />} />
                      <Route path="curriculo-ebd" element={<AdminEBDCurriculo />} />
                      <Route path="quiz-mestre" element={<AdminEBDQuizMestre />} />
                      <Route path="orders" element={<AdminOrders />} />
                      <Route path="bling" element={<BlingIntegration />} />
                      <Route path="shopify-pedidos" element={<ShopifyPedidos />} />
                      <Route path="tutoriais" element={<GestaoTutoriais />} />
                      <Route path="apresentacao" element={<ApresentacaoScreenshots />} />
                      <Route path="implementacoes" element={<Implementacoes />} />
                      <Route path="whatsapp" element={<RequireSuperadmin><WhatsAppPanel /></RequireSuperadmin>} />
                      <Route path="whatsapp/campanhas/:campanha_id/rastreamento" element={<RequireCampaignReportAccess><CampaignTracking /></RequireCampaignReportAccess>} />
                      <Route path="stripe-teste" element={<StripeTeste />} />
                      <Route path="agente-teste" element={<RequireSuperadmin><AdminAgenteTeste /></RequireSuperadmin>} />
                      <Route path="agente-ia" element={<AgenteIALayout />}>
                        <Route index element={<AgenteIAIndex />} />
                        <Route path="aprovacoes" element={<AgenteIAAprovacoes />} />
                        <Route path="conversas" element={<AgenteIAConversas />} />
                        <Route path="conversas/:id" element={<AgenteIAConversaDetalhe />} />
                        <Route path="escalations" element={<AgenteIAEscalations />} />
                        <Route path="metricas" element={<AgenteIAMetricas />} />
                      </Route>
                      <Route path="resumo-diario/destinatarios" element={<ResumoDiarioDestinatarios />} />
                    </Route>
                    <Route
                      path="/admin/ebd"
                      element={
                        <ProtectedRoute requireAdmin allowGerenteEbd allowFinanceiro allowGerenteSorteio>
                          <AdminEBDLayout />
                        </ProtectedRoute>
                      }
                    >
                      <Route index element={<AdminEBD />} />
                      <Route path="propostas" element={<AdminEBDPropostasPage />} />
                      <Route path="auditoria-vendedor" element={<RequireAuditoriaAccess><AuditoriaVendedor /></RequireAuditoriaAccess>} />
                      <Route path="aprovacao-faturamento" element={<AprovacaoFaturamento />} />
                      <Route path="comissoes" element={<GestaoComissoes />} />
                      <Route path="comissao-alfamarketing" element={<ComissaoAlfaMarketing />} />
                      <Route path="registrar-webhook" element={<RegistrarWebhook />} />
                      <Route path="pedidos-igrejas" element={<Navigate to="/admin/ebd/atribuir-clientes" replace />} />
                      <Route path="atribuir-clientes" element={<AtribuirClientes />} />
                      <Route path="pedidos-online" element={<PedidosCentralGospel />} />
                      <Route path="pedidos-igreja-cpf" element={<PedidosIgrejaCPF />} />
                      <Route path="pedidos-igreja-cnpj" element={<PedidosIgrejaCNPJ />} />
                      <Route path="pedidos-advecs" element={<PedidosAdvecs />} />
                      <Route path="pedidos-atacado" element={<PedidosAtacado />} />
                      <Route path="pedidos-amazon" element={<PedidosAmazon />} />
                      <Route path="pedidos-shopee" element={<PedidosShopee />} />
                      <Route path="pedidos-mercadolivre" element={<PedidosMercadoLivre />} />
                      <Route path="clientes" element={<AdminEBDClientes />} />
                      <Route path="leads" element={<AdminEBD />} />
                      <Route path="leads-landing" element={<LeadsLandingPage />} />
                      <Route path="vendedores" element={<AdminEBD />} />
                      <Route path="transferencias" element={<TransferRequests />} />
                      <Route path="catalogo" element={<AdminEBD />} />
                      <Route path="gestao-tutoriais" element={<GestaoTutoriais />} />
                      <Route path="tutoriais" element={<Tutoriais />} />
                      <Route path="shopify" element={<ShopifyIntegration />} />
                      <Route path="conteudo-biblico" element={<AdminEBDConteudoBiblico />} />
                      <Route path="revistas-digitais" element={<ProtectedRoute requireAdmin allowGerenteEbd><RevistasDigitais /></ProtectedRoute>} />
                      <Route path="revistas-assinaturas" element={<ProtectedRoute requireAdmin><RevistasAssinaturas /></ProtectedRoute>} />
                      <Route path="revista-licencas" element={<ProtectedRoute requireAdmin allowGerenteEbd><RevistaLicencasAdmin /></ProtectedRoute>} />
                      <Route path="revista-mapeamentos" element={<ProtectedRoute requireAdmin><RevistaMapeamentos /></ProtectedRoute>} />
                      <Route path="revista-mapa" element={<ProtectedRoute requireAdmin allowGerenteEbd><RevistaMapa /></ProtectedRoute>} />
                      <Route path="usuarios" element={<EBDSystemUsers />} />
                      <Route path="funil" element={<VendedorFunil isAdminView />} />
                      <Route path="emails-ebd" element={<VendedorEmailsEBD isAdminView />} />
                      <Route path="integracoes" element={<VendedorIntegracoes />} />
                      <Route path="google-ads" element={<GoogleAdsDashboard />} />
                      <Route path="meta-ads" element={<MetaAdsDashboard />} />
                      <Route path="google-ads-faturamento" element={<GoogleAdsFaturamento />} />
                      <Route path="google-ads-documentos" element={<GoogleAdsDocumentos />} />
                      <Route path="google-ads-integracoes" element={<GoogleAdsIntegracoes />} />
                      <Route path="google/notas" element={<GoogleNotasFiscais />} />
                      <Route path="google/recargas" element={<GoogleRecargas />} />
                      <Route path="sync-errors" element={<BlingSyncErrors />} />
                      <Route path="sorteio" element={<SorteioAdmin />} />
                      <Route path="eventos" element={<EventosAdmin />} />
                      <Route path="retencao" element={<EbdRetencao />} />
                      <Route path="atendimento-whatsapp" element={<AtendimentoWhatsApp />} />
                      <Route path="marketing" element={<MarketingPanel />} />
                      <Route path="marketing/campanhas/:campanha_id/rastreamento" element={<RequireCampaignReportAccess><CampaignTracking /></RequireCampaignReportAccess>} />
                    </Route>
                    <Route
                      path="/superadmin/branding"
                      element={
                        <ProtectedRoute requireAdmin>
                          <BrandingCustomization />
                        </ProtectedRoute>
                      }
                    />
                    
                    {/* Vendedor Routes with Layout */}
                    <Route path="/vendedor" element={<VendedorLayout />}>
                      <Route index element={<VendedorDashboard />} />
                      <Route path="clientes" element={<VendedorClientes />} />
                      <Route path="pdv" element={<VendedorPDV />} />
                      <Route path="pos-venda" element={
                        <VendedorProtectedRoute vendedorOnly>
                          <VendedorPosVenda />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="leads-landing" element={
                        <VendedorProtectedRoute vendedorOnly>
                          <VendedorLeadsLandingPage />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="pendentes" element={
                        <VendedorProtectedRoute vendedorOnly>
                          <VendedorPendentes />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="proximas-compras" element={<VendedorProximasCompras />} />
                      <Route path="em-risco" element={
                        <VendedorProtectedRoute vendedorOnly>
                          <VendedorEmRisco />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="leads" element={
                        <VendedorProtectedRoute vendedorOnly>
                          <VendedorLeadsPage />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="pedidos" element={<VendedorPedidosPage />} />
                      <Route path="notas-emitidas" element={<VendedorNotasEmitidas />} />
                      <Route path="parcelas" element={<VendedorParcelas />} />
                      <Route path="calculadora-peso" element={<VendedorCalculadoraPeso />} />
                      <Route path="shopify" element={<ShopifyPedidos />} />
                      
                      <Route path="funil" element={
                        <VendedorProtectedRoute vendedorOnly>
                          <VendedorFunil />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="atendimento" element={
                        <VendedorProtectedRoute>
                          <VendedorWhatsApp />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="whatsapp" element={
                        <VendedorProtectedRoute>
                          <VendedorWhatsApp />
                        </VendedorProtectedRoute>
                      } />
                      <Route path="tutoriais" element={<Tutoriais />} />
                    </Route>
                    <Route path="/vendedor/catalogo" element={<VendedorCatalogo />} />
                    <Route path="/vendedor/ativacao" element={
                      <VendedorProtectedRoute vendedorOnly>
                        <VendedorAtivacaoEBD />
                      </VendedorProtectedRoute>
                    } />
                    
                    {/* Royalties Admin Routes */}
                    <Route
                      path="/royalties"
                      element={
                        <RoyaltiesProtectedRoute requireAdmin>
                          <RoyaltiesAdminLayout />
                        </RoyaltiesProtectedRoute>
                      }
                    >
                      <Route index element={<RoyaltiesDashboard />} />
                      <Route path="autores" element={<RoyaltiesAutores />} />
                      <Route path="autores/:id" element={<RoyaltiesAutorDetalhes />} />
                      <Route path="livros" element={<RoyaltiesLivros />} />
                      <Route path="vendas" element={<RoyaltiesVendas />} />
                      <Route path="pagamentos" element={<RoyaltiesPagamentos />} />
                      <Route path="resgates" element={<RoyaltiesResgates />} />
                      <Route path="afiliados" element={<RoyaltiesAfiliados />} />
                      <Route path="contratos" element={<RoyaltiesContratos />} />
                      <Route path="emails" element={<RoyaltiesEmails />} />
                      <Route path="relatorios" element={<RoyaltiesRelatorios />} />
                    </Route>

                    {/* Autor Routes */}
                    <Route
                      path="/autor"
                      element={
                        <RoyaltiesProtectedRoute requireAutor>
                          <AutorLayout />
                        </RoyaltiesProtectedRoute>
                      }
                    >
                      <Route index element={<AutorDashboard />} />
                      <Route path="livros" element={<AutorMeusLivros />} />
                      <Route path="contrato" element={<AutorContratos />} />
                      <Route path="extrato" element={<AutorExtrato />} />
                      <Route path="pagamentos" element={<AutorMeusPagamentos />} />
                      <Route path="loja" element={<AutorLoja />} />
                      <Route path="resgates" element={<AutorMeusResgates />} />
                      <Route path="afiliados" element={<AutorMeusAfiliados />} />
                      <Route path="perfil" element={<AutorPerfil />} />
                    </Route>
                    
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                  </ConditionalNavigation>
                </ProtectedRoute>
              }
            />
          </Routes>
            </ImpersonationProvider>
          </AuthProvider>
      </BrowserRouter>
      </DomainBrandingProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
