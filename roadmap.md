# Roadmap

- [x] Registrar migration da permissão pública de `get_resumo_diario_publico(date)`
- [x] Limpeza/otimização da auditoria de propostas (trigger + índices + purge de ruído)
- [x] Reduzir escrita da sincronização de marketplace (só grava o que mudou, em lotes)
- [ ] Otimizar telas pesadas (colunas específicas + cache)
- [x] Segurança: auth/cron-secret nas funções de comissão (unauth_commission_cron)
- [x] Segurança: create-aluno-public (aluno_public_takeover)
- [x] Segurança: whatsapp-upload-template-media (wa_upload_media_ssrf)
- [x] Corrigir login preso em “Processando...” sem bloquear por atualizações secundárias
- [x] Corrigir rota e chamadas legadas de “Atribuir Clientes” (chamado #0184)
- [x] Ocultar pedidos somente digitais em “Atribuir Clientes” sem afetar “Pedidos Online”
- [x] Adicionar busca e filtro por tipo ao seletor de material da licença manual (chamado #197)
- [x] Corrigir “% Meta” do card individual de vendedor para sempre arredondar para baixo
- [x] Unir os itens do menu AdminEBD para usuários com múltiplos papéis
- [x] Remover duplicidade por `bling_order_id` no card Performance de Vendedores
- [x] Corrigir guardas das rotas administrativas para usuários com múltiplos papéis
- [x] Adicionar a aba Templates ao painel de Marketing
- [x] Devolver os controles nativos de navegação ao PDF do Modo Kindle
- [x] Restaurar e validar abas de pendências, faturados e pedidos confirmados em Aprovação de Faturamento
- [x] Corrigir e validar totais limitados a 1.000 em Pedidos Confirmados
- [x] Assistente passo a passo de nova campanha WhatsApp (wizard com preview ao vivo)
- [x] Mover o histórico de mensagens para dentro da aba Campanhas como seção retrátil
- [ ] Chamado #0252: permissão exclusiva e tela segura para Vinicius transferir clientes entre vendedores

- [ ] Segurança: depois de publicar a versão que usa `get_proposta_publica` / `confirmar_proposta_publica` / `get_campaign_link_by_token` / `get_igreja_publica`, remover as regras temporárias recriadas em `0004_temp_keep_public_token_policies_until_publish.sql` ("Leitura pública via token", "Atualização pública para confirmação", `anon_select_ebd_clientes_public`, "Public can read campaign_links by token") e marcar os 3 itens de segurança como corrigidos. Aguarda: publicação pelo usuário.
