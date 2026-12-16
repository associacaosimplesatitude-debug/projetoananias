export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      accounts_payable: {
        Row: {
          amount: number
          created_at: string
          current_installment: number | null
          description: string
          due_date: string
          id: string
          installments: number | null
          payment_date: string | null
          payment_type: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          current_installment?: number | null
          description: string
          due_date: string
          id?: string
          installments?: number | null
          payment_date?: string | null
          payment_type?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          current_installment?: number | null
          description?: string
          due_date?: string
          id?: string
          installments?: number | null
          payment_date?: string | null
          payment_type?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      accounts_receivable: {
        Row: {
          amount: number
          church_id: string
          created_at: string
          current_installment: number | null
          description: string | null
          due_date: string
          id: string
          installments: number | null
          payment_date: string | null
          payment_type: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          church_id: string
          created_at?: string
          current_installment?: number | null
          description?: string | null
          due_date: string
          id?: string
          installments?: number | null
          payment_date?: string | null
          payment_type?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          church_id?: string
          created_at?: string
          current_installment?: number | null
          description?: string | null
          due_date?: string
          id?: string
          installments?: number | null
          payment_date?: string | null
          payment_type?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "accounts_receivable_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          action: string
          admin_id: string
          created_at: string
          id: string
          new_values: Json | null
          old_values: Json | null
          record_id: string
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id: string
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          record_id: string
          table_name: string
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string
          table_name?: string
        }
        Relationships: []
      }
      agente_ia_conversas: {
        Row: {
          agente_pausado: boolean
          atribuida_em: string | null
          atribuida_por: string | null
          cliente_id: string | null
          created_at: string
          custo_estimado: number | null
          fechada_em: string | null
          gerou_venda: boolean | null
          id: string
          iniciada_em: string
          motivo_pausa: string | null
          proposta_id: string | null
          resolveu_sozinho: boolean | null
          status: string
          telefone: string
          total_tokens_in: number | null
          total_tokens_out: number | null
          total_turnos: number | null
          ultima_mensagem_em: string
          valor_venda: number | null
          vendedor_atribuido_id: string | null
          whatsapp_conversa_id: string | null
        }
        ComputedFields: never
        Insert: {
          agente_pausado?: boolean
          atribuida_em?: string | null
          atribuida_por?: string | null
          cliente_id?: string | null
          created_at?: string
          custo_estimado?: number | null
          fechada_em?: string | null
          gerou_venda?: boolean | null
          id?: string
          iniciada_em?: string
          motivo_pausa?: string | null
          proposta_id?: string | null
          resolveu_sozinho?: boolean | null
          status?: string
          telefone: string
          total_tokens_in?: number | null
          total_tokens_out?: number | null
          total_turnos?: number | null
          ultima_mensagem_em?: string
          valor_venda?: number | null
          vendedor_atribuido_id?: string | null
          whatsapp_conversa_id?: string | null
        }
        Update: {
          agente_pausado?: boolean
          atribuida_em?: string | null
          atribuida_por?: string | null
          cliente_id?: string | null
          created_at?: string
          custo_estimado?: number | null
          fechada_em?: string | null
          gerou_venda?: boolean | null
          id?: string
          iniciada_em?: string
          motivo_pausa?: string | null
          proposta_id?: string | null
          resolveu_sozinho?: boolean | null
          status?: string
          telefone?: string
          total_tokens_in?: number | null
          total_tokens_out?: number | null
          total_turnos?: number | null
          ultima_mensagem_em?: string
          valor_venda?: number | null
          vendedor_atribuido_id?: string | null
          whatsapp_conversa_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agente_ia_conversas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agente_ia_conversas_proposta_id_fkey"
            columns: ["proposta_id"]
            isOneToOne: false
            referencedRelation: "vendedor_propostas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agente_ia_conversas_vendedor_atribuido_id_fkey"
            columns: ["vendedor_atribuido_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agente_ia_conversas_whatsapp_conversa_id_fkey"
            columns: ["whatsapp_conversa_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      agente_ia_escalations: {
        Row: {
          cliente_id: string | null
          conversa_id: string
          created_at: string
          detalhes: string | null
          id: string
          motivo: string
          prioridade: string
          resolucao: string | null
          resolvida_em: string | null
          resolvida_por: string | null
          status: string
          vendedor_alvo_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          conversa_id: string
          created_at?: string
          detalhes?: string | null
          id?: string
          motivo: string
          prioridade?: string
          resolucao?: string | null
          resolvida_em?: string | null
          resolvida_por?: string | null
          status?: string
          vendedor_alvo_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          conversa_id?: string
          created_at?: string
          detalhes?: string | null
          id?: string
          motivo?: string
          prioridade?: string
          resolucao?: string | null
          resolvida_em?: string | null
          resolvida_por?: string | null
          status?: string
          vendedor_alvo_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agente_ia_escalations_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agente_ia_escalations_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "agente_ia_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agente_ia_escalations_resolvida_por_fkey"
            columns: ["resolvida_por"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agente_ia_escalations_vendedor_alvo_id_fkey"
            columns: ["vendedor_alvo_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      agente_ia_guardrail_alerts: {
        Row: {
          conversa_id: string | null
          created_at: string
          detalhes: Json | null
          id: string
          texto_bloqueado: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          conversa_id?: string | null
          created_at?: string
          detalhes?: Json | null
          id?: string
          texto_bloqueado?: string | null
          tipo: string
        }
        Update: {
          conversa_id?: string | null
          created_at?: string
          detalhes?: Json | null
          id?: string
          texto_bloqueado?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "agente_ia_guardrail_alerts_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "agente_ia_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      agente_ia_mensagens: {
        Row: {
          aprovada_em: string | null
          aprovada_por: string | null
          conteudo: string | null
          conteudo_editado: string | null
          conversa_id: string
          created_at: string
          enviada_ao_cliente_em: string | null
          id: string
          meta_message_id: string | null
          metadata: Json | null
          motivo_recusa: string | null
          role: string
          status_aprovacao: string | null
          tokens_in: number | null
          tokens_out: number | null
          tool_input: Json | null
          tool_name: string | null
          tool_output: Json | null
        }
        ComputedFields: never
        Insert: {
          aprovada_em?: string | null
          aprovada_por?: string | null
          conteudo?: string | null
          conteudo_editado?: string | null
          conversa_id: string
          created_at?: string
          enviada_ao_cliente_em?: string | null
          id?: string
          meta_message_id?: string | null
          metadata?: Json | null
          motivo_recusa?: string | null
          role: string
          status_aprovacao?: string | null
          tokens_in?: number | null
          tokens_out?: number | null
          tool_input?: Json | null
          tool_name?: string | null
          tool_output?: Json | null
        }
        Update: {
          aprovada_em?: string | null
          aprovada_por?: string | null
          conteudo?: string | null
          conteudo_editado?: string | null
          conversa_id?: string
          created_at?: string
          enviada_ao_cliente_em?: string | null
          id?: string
          meta_message_id?: string | null
          metadata?: Json | null
          motivo_recusa?: string | null
          role?: string
          status_aprovacao?: string | null
          tokens_in?: number | null
          tokens_out?: number | null
          tool_input?: Json | null
          tool_name?: string | null
          tool_output?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "agente_ia_mensagens_conversa_id_fkey"
            columns: ["conversa_id"]
            isOneToOne: false
            referencedRelation: "agente_ia_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      apresentacao_screenshots: {
        Row: {
          created_at: string
          feature_key: string
          id: string
          screenshot_url: string
          section: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feature_key: string
          id?: string
          screenshot_url: string
          section: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          feature_key?: string
          id?: string
          screenshot_url?: string
          section?: string
          updated_at?: string
        }
        Relationships: []
      }
      assinaturas: {
        Row: {
          cliente_id: string
          created_at: string
          data_ativacao: string
          id: string
          modulo_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          data_ativacao?: string
          id?: string
          modulo_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          data_ativacao?: string
          id?: string
          modulo_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assinaturas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assinaturas_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "modulos"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_accounts: {
        Row: {
          account_number: string
          account_type: string
          agency: string
          bank_name: string
          church_id: string
          created_at: string
          id: string
          initial_balance: number
          initial_balance_date: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_number: string
          account_type: string
          agency: string
          bank_name: string
          church_id: string
          created_at?: string
          id?: string
          initial_balance?: number
          initial_balance_date: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          account_number?: string
          account_type?: string
          agency?: string
          bank_name?: string
          church_id?: string
          created_at?: string
          id?: string
          initial_balance?: number
          initial_balance_date?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_accounts_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      beacon_clientes_consolidado: {
        Row: {
          cpf_cnpj: string | null
          created_at: string
          estado: string | null
          id: string
          nome: string | null
          skus_comprados: string | null
          telefone: string | null
          telefone_raw: string | null
          vendedor: string | null
        }
        ComputedFields: never
        Insert: {
          cpf_cnpj?: string | null
          created_at?: string
          estado?: string | null
          id?: string
          nome?: string | null
          skus_comprados?: string | null
          telefone?: string | null
          telefone_raw?: string | null
          vendedor?: string | null
        }
        Update: {
          cpf_cnpj?: string | null
          created_at?: string
          estado?: string | null
          id?: string
          nome?: string | null
          skus_comprados?: string | null
          telefone?: string | null
          telefone_raw?: string | null
          vendedor?: string | null
        }
        Relationships: []
      }
      bills_to_pay: {
        Row: {
          amount: number
          category_main: string
          category_sub: string
          church_id: string
          created_at: string
          description: string
          due_date: string
          id: string
          is_recurring: boolean
          paid_amount: number | null
          paid_date: string | null
          payment_account: string | null
          receipt_path: string | null
          recurring_expense_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category_main: string
          category_sub: string
          church_id: string
          created_at?: string
          description: string
          due_date: string
          id?: string
          is_recurring?: boolean
          paid_amount?: number | null
          paid_date?: string | null
          payment_account?: string | null
          receipt_path?: string | null
          recurring_expense_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category_main?: string
          category_sub?: string
          church_id?: string
          created_at?: string
          description?: string
          due_date?: string
          id?: string
          is_recurring?: boolean
          paid_amount?: number | null
          paid_date?: string | null
          payment_account?: string | null
          receipt_path?: string | null
          recurring_expense_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bills_to_pay_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bills_to_pay_recurring_expense_id_fkey"
            columns: ["recurring_expense_id"]
            isOneToOne: false
            referencedRelation: "recurring_expenses"
            referencedColumns: ["id"]
          },
        ]
      }
      bling_config: {
        Row: {
          access_token: string | null
          client_id: string | null
          client_secret: string | null
          created_at: string
          id: string
          loja_id: number | null
          redirect_uri: string | null
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          created_at?: string
          id?: string
          loja_id?: number | null
          redirect_uri?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          created_at?: string
          id?: string
          loja_id?: number | null
          redirect_uri?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_config_pe: {
        Row: {
          access_token: string | null
          client_id: string | null
          client_secret: string | null
          created_at: string
          id: string
          loja_id: number | null
          redirect_uri: string | null
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          created_at?: string
          id?: string
          loja_id?: number | null
          redirect_uri?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          created_at?: string
          id?: string
          loja_id?: number | null
          redirect_uri?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_config_penha: {
        Row: {
          access_token: string | null
          client_id: string | null
          client_secret: string | null
          created_at: string
          id: string
          loja_id: number | null
          redirect_uri: string | null
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          created_at?: string
          id?: string
          loja_id?: number | null
          redirect_uri?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string | null
          client_id?: string | null
          client_secret?: string | null
          created_at?: string
          id?: string
          loja_id?: number | null
          redirect_uri?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bling_depositos_config: {
        Row: {
          ativo_pdv: boolean
          bling_deposito_id: number
          cep_origem: string
          cidade: string | null
          created_at: string
          estado: string | null
          id: string
          nome: string
          ordem: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo_pdv?: boolean
          bling_deposito_id: number
          cep_origem: string
          cidade?: string | null
          created_at?: string
          estado?: string | null
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
        }
        Update: {
          ativo_pdv?: boolean
          bling_deposito_id?: number
          cep_origem?: string
          cidade?: string | null
          created_at?: string
          estado?: string | null
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
        }
        Relationships: []
      }
      bling_marketplace_pedidos: {
        Row: {
          bling_order_id: number
          codigo_rastreio: string | null
          created_at: string
          customer_document: string | null
          customer_email: string | null
          customer_name: string | null
          id: string
          marketplace: string
          order_date: string | null
          order_number: string
          status_logistico: string | null
          status_pagamento: string
          updated_at: string
          url_rastreio: string | null
          valor_frete: number
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          bling_order_id: number
          codigo_rastreio?: string | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          id?: string
          marketplace: string
          order_date?: string | null
          order_number: string
          status_logistico?: string | null
          status_pagamento?: string
          updated_at?: string
          url_rastreio?: string | null
          valor_frete?: number
          valor_total?: number
        }
        Update: {
          bling_order_id?: number
          codigo_rastreio?: string | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          id?: string
          marketplace?: string
          order_date?: string | null
          order_number?: string
          status_logistico?: string | null
          status_pagamento?: string
          updated_at?: string
          url_rastreio?: string | null
          valor_frete?: number
          valor_total?: number
        }
        Relationships: []
      }
      bling_operation_locks: {
        Row: {
          attempts: number
          created_at: string
          key: string
          locked_until: string
          result: Json | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          key: string
          locked_until: string
          result?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          key?: string
          locked_until?: string
          result?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      board_mandates: {
        Row: {
          church_id: string
          created_at: string
          end_date: string
          id: string
          notes: string | null
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          end_date: string
          id?: string
          notes?: string | null
          start_date: string
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          end_date?: string
          id?: string
          notes?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "board_mandates_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      board_members: {
        Row: {
          cargo: string
          cep: string
          church_id: string
          cpf: string
          created_at: string
          endereco: string
          estado_civil: string
          id: string
          nome_completo: string
          orgao_emissor: string
          profissao: string
          rg: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cargo: string
          cep: string
          church_id: string
          cpf: string
          created_at?: string
          endereco: string
          estado_civil: string
          id?: string
          nome_completo: string
          orgao_emissor: string
          profissao: string
          rg: string
          updated_at?: string
        }
        Update: {
          cargo?: string
          cep?: string
          church_id?: string
          cpf?: string
          created_at?: string
          endereco?: string
          estado_civil?: string
          id?: string
          nome_completo?: string
          orgao_emissor?: string
          profissao?: string
          rg?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "board_members_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      branding_settings: {
        Row: {
          accent_color: string | null
          created_at: string
          id: string
          login_logo_url: string | null
          nav_background_color: string | null
          nav_logo_url: string | null
          nav_text_color: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          created_at?: string
          id?: string
          login_logo_url?: string | null
          nav_background_color?: string | null
          nav_logo_url?: string | null
          nav_text_color?: string | null
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          created_at?: string
          id?: string
          login_logo_url?: string | null
          nav_background_color?: string | null
          nav_logo_url?: string | null
          nav_text_color?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      campaign_events: {
        Row: {
          campaign_id: string | null
          created_at: string | null
          event_data: Json | null
          event_type: string
          id: string
          ip_address: string | null
          link_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          link_id: string
          user_agent?: string | null
        }
        Update: {
          campaign_id?: string | null
          created_at?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          link_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_campanhas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_events_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "campaign_links"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_links: {
        Row: {
          access_email: string | null
          access_password: string | null
          campaign_id: string | null
          created_at: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          discount_percentage: number | null
          final_discount: number | null
          first_accessed_at: string | null
          has_discount: boolean | null
          id: string
          last_order_date: string | null
          last_order_value: number | null
          last_products: string[] | null
          panel_url: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          access_email?: string | null
          access_password?: string | null
          campaign_id?: string | null
          created_at?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          discount_percentage?: number | null
          final_discount?: number | null
          first_accessed_at?: string | null
          has_discount?: boolean | null
          id?: string
          last_order_date?: string | null
          last_order_value?: number | null
          last_products?: string[] | null
          panel_url?: string | null
          token?: string
        }
        Update: {
          access_email?: string | null
          access_password?: string | null
          campaign_id?: string | null
          created_at?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          discount_percentage?: number | null
          final_discount?: number | null
          first_accessed_at?: string | null
          has_discount?: boolean | null
          id?: string
          last_order_date?: string | null
          last_order_value?: number | null
          last_products?: string[] | null
          panel_url?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_links_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_campanhas"
            referencedColumns: ["id"]
          },
        ]
      }
      church_documents: {
        Row: {
          church_id: string
          created_at: string | null
          document_type: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          mime_type: string
          stage_id: number
          sub_task_id: string
          updated_at: string | null
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string | null
          document_type: string
          file_name: string
          file_path: string
          file_size: number
          id?: string
          mime_type: string
          stage_id: number
          sub_task_id: string
          updated_at?: string | null
          uploaded_by: string
        }
        Update: {
          church_id?: string
          created_at?: string | null
          document_type?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          mime_type?: string
          stage_id?: number
          sub_task_id?: string
          updated_at?: string | null
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "church_documents_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      church_member_permissions: {
        Row: {
          church_id: string
          created_at: string
          granted_by: string | null
          id: string
          permission: Database["public"]["Enums"]["church_permission"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          granted_by?: string | null
          id?: string
          permission: Database["public"]["Enums"]["church_permission"]
          updated_at?: string
          user_id: string
        }
        Update: {
          church_id?: string
          created_at?: string
          granted_by?: string | null
          id?: string
          permission?: Database["public"]["Enums"]["church_permission"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "church_member_permissions_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      church_members: {
        Row: {
          avatar_url: string | null
          bairro: string
          cargo: string
          cep: string
          church_id: string
          cidade: string
          complemento: string | null
          created_at: string
          data_aniversario: string
          email: string | null
          estado: string
          estado_civil: string | null
          id: string
          nome_completo: string
          numero: string
          rua: string
          sexo: string
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bairro?: string
          cargo: string
          cep?: string
          church_id: string
          cidade?: string
          complemento?: string | null
          created_at?: string
          data_aniversario: string
          email?: string | null
          estado?: string
          estado_civil?: string | null
          id?: string
          nome_completo: string
          numero?: string
          rua?: string
          sexo: string
          updated_at?: string
          whatsapp: string
        }
        Update: {
          avatar_url?: string | null
          bairro?: string
          cargo?: string
          cep?: string
          church_id?: string
          cidade?: string
          complemento?: string | null
          created_at?: string
          data_aniversario?: string
          email?: string | null
          estado?: string
          estado_civil?: string | null
          id?: string
          nome_completo?: string
          numero?: string
          rua?: string
          sexo?: string
          updated_at?: string
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "church_members_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      church_stage_progress: {
        Row: {
          church_id: string
          created_at: string
          id: string
          payment_link: string | null
          rejection_reason: string | null
          scheduled_datetime: string | null
          stage_id: number
          status: string
          sub_task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          id?: string
          payment_link?: string | null
          rejection_reason?: string | null
          scheduled_datetime?: string | null
          stage_id: number
          status?: string
          sub_task_id: string
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          id?: string
          payment_link?: string | null
          rejection_reason?: string | null
          scheduled_datetime?: string | null
          stage_id?: number
          status?: string
          sub_task_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "church_stage_progress_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      churches: {
        Row: {
          address: string | null
          church_name: string
          city: string | null
          client_type: string
          cnpj: string | null
          created_at: string
          current_stage: number | null
          id: string
          monthly_fee: number | null
          neighborhood: string | null
          pastor_cpf: string | null
          pastor_email: string
          pastor_name: string | null
          pastor_rg: string | null
          pastor_whatsapp: string | null
          payment_due_day: number | null
          postal_code: string | null
          process_status: string
          state: string | null
          updated_at: string
          user_id: string
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          church_name: string
          city?: string | null
          client_type?: string
          cnpj?: string | null
          created_at?: string
          current_stage?: number | null
          id?: string
          monthly_fee?: number | null
          neighborhood?: string | null
          pastor_cpf?: string | null
          pastor_email: string
          pastor_name?: string | null
          pastor_rg?: string | null
          pastor_whatsapp?: string | null
          payment_due_day?: number | null
          postal_code?: string | null
          process_status?: string
          state?: string | null
          updated_at?: string
          user_id: string
          vendedor_id?: string | null
        }
        Update: {
          address?: string | null
          church_name?: string
          city?: string | null
          client_type?: string
          cnpj?: string | null
          created_at?: string
          current_stage?: number | null
          id?: string
          monthly_fee?: number | null
          neighborhood?: string | null
          pastor_cpf?: string | null
          pastor_email?: string
          pastor_name?: string | null
          pastor_rg?: string | null
          pastor_whatsapp?: string | null
          payment_due_day?: number | null
          postal_code?: string | null
          process_status?: string
          state?: string | null
          updated_at?: string
          user_id?: string
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "churches_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes_cupom_fidelidade: {
        Row: {
          coupon_code: string
          cpf: string
          criado_em: string
          email: string | null
          expires_at: string | null
          id: string
          nome: string | null
          telefone: string | null
          usado: boolean
          usado_em: string | null
          whatsapp_enviado_em: string | null
        }
        ComputedFields: never
        Insert: {
          coupon_code: string
          cpf: string
          criado_em?: string
          email?: string | null
          expires_at?: string | null
          id?: string
          nome?: string | null
          telefone?: string | null
          usado?: boolean
          usado_em?: string | null
          whatsapp_enviado_em?: string | null
        }
        Update: {
          coupon_code?: string
          cpf?: string
          criado_em?: string
          email?: string | null
          expires_at?: string | null
          id?: string
          nome?: string | null
          telefone?: string | null
          usado?: boolean
          usado_em?: string | null
          whatsapp_enviado_em?: string | null
        }
        Relationships: []
      }
      comissao_lotes_pagamento: {
        Row: {
          created_at: string | null
          fechado_em: string | null
          id: string
          mes_referencia: string
          pago_em: string | null
          quantidade_itens: number
          referencia: string
          responsavel_id: string | null
          status: string | null
          tipo: string
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          fechado_em?: string | null
          id?: string
          mes_referencia: string
          pago_em?: string | null
          quantidade_itens?: number
          referencia: string
          responsavel_id?: string | null
          status?: string | null
          tipo?: string
          valor_total?: number
        }
        Update: {
          created_at?: string | null
          fechado_em?: string | null
          id?: string
          mes_referencia?: string
          pago_em?: string | null
          quantidade_itens?: number
          referencia?: string
          responsavel_id?: string | null
          status?: string | null
          tipo?: string
          valor_total?: number
        }
        Relationships: []
      }
      comissoes_alfamarketing: {
        Row: {
          canal: string
          created_at: string
          id: string
          mes_referencia: string
          pago_em: string | null
          status: string
          updated_at: string
          valor_bruto: number
          valor_comissao: number
        }
        ComputedFields: never
        Insert: {
          canal: string
          created_at?: string
          id?: string
          mes_referencia: string
          pago_em?: string | null
          status?: string
          updated_at?: string
          valor_bruto?: number
          valor_comissao?: number
        }
        Update: {
          canal?: string
          created_at?: string
          id?: string
          mes_referencia?: string
          pago_em?: string | null
          status?: string
          updated_at?: string
          valor_bruto?: number
          valor_comissao?: number
        }
        Relationships: []
      }
      comissoes_alfamarketing_eventos: {
        Row: {
          canal: string
          created_at: string
          data_pagamento: string
          id: string
          mercadopago_payment_id: string
          mes_referencia: string
          origem: string
          pedido_mp_id: string
          percentual: number
          proposta_id: string | null
          status: string
          updated_at: string
          valor_bruto: number
          valor_comissao: number
        }
        ComputedFields: never
        Insert: {
          canal?: string
          created_at?: string
          data_pagamento: string
          id?: string
          mercadopago_payment_id: string
          mes_referencia: string
          origem?: string
          pedido_mp_id: string
          percentual?: number
          proposta_id?: string | null
          status?: string
          updated_at?: string
          valor_bruto: number
          valor_comissao: number
        }
        Update: {
          canal?: string
          created_at?: string
          data_pagamento?: string
          id?: string
          mercadopago_payment_id?: string
          mes_referencia?: string
          origem?: string
          pedido_mp_id?: string
          percentual?: number
          proposta_id?: string | null
          status?: string
          updated_at?: string
          valor_bruto?: number
          valor_comissao?: number
        }
        Relationships: [
          {
            foreignKeyName: "comissoes_alfamarketing_eventos_pedido_mp_id_fkey"
            columns: ["pedido_mp_id"]
            isOneToOne: false
            referencedRelation: "ebd_shopify_pedidos_mercadopago"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comissoes_alfamarketing_eventos_proposta_id_fkey"
            columns: ["proposta_id"]
            isOneToOne: false
            referencedRelation: "vendedor_propostas"
            referencedColumns: ["id"]
          },
        ]
      }
      comissoes_config: {
        Row: {
          ativo: boolean | null
          created_at: string | null
          email_beneficiario: string | null
          id: string
          percentual: number
          tipo: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          created_at?: string | null
          email_beneficiario?: string | null
          id?: string
          percentual?: number
          tipo: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          ativo?: boolean | null
          created_at?: string | null
          email_beneficiario?: string | null
          id?: string
          percentual?: number
          tipo?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      comissoes_hierarquicas: {
        Row: {
          beneficiario_email: string | null
          beneficiario_id: string | null
          beneficiario_nome: string | null
          cliente_id: string | null
          cliente_nome: string | null
          created_at: string | null
          data_liberacao: string | null
          data_vencimento: string
          id: string
          pago_em: string | null
          parcela_origem_id: string | null
          percentual_comissao: number
          status: string | null
          tipo_beneficiario: string
          valor_comissao: number
          valor_venda: number
          vendedor_origem_id: string | null
          vendedor_origem_nome: string | null
        }
        ComputedFields: never
        Insert: {
          beneficiario_email?: string | null
          beneficiario_id?: string | null
          beneficiario_nome?: string | null
          cliente_id?: string | null
          cliente_nome?: string | null
          created_at?: string | null
          data_liberacao?: string | null
          data_vencimento: string
          id?: string
          pago_em?: string | null
          parcela_origem_id?: string | null
          percentual_comissao: number
          status?: string | null
          tipo_beneficiario: string
          valor_comissao: number
          valor_venda: number
          vendedor_origem_id?: string | null
          vendedor_origem_nome?: string | null
        }
        Update: {
          beneficiario_email?: string | null
          beneficiario_id?: string | null
          beneficiario_nome?: string | null
          cliente_id?: string | null
          cliente_nome?: string | null
          created_at?: string | null
          data_liberacao?: string | null
          data_vencimento?: string
          id?: string
          pago_em?: string | null
          parcela_origem_id?: string | null
          percentual_comissao?: number
          status?: string | null
          tipo_beneficiario?: string
          valor_comissao?: number
          valor_venda?: number
          vendedor_origem_id?: string | null
          vendedor_origem_nome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comissoes_hierarquicas_beneficiario_id_fkey"
            columns: ["beneficiario_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comissoes_hierarquicas_parcela_origem_id_fkey"
            columns: ["parcela_origem_id"]
            isOneToOne: false
            referencedRelation: "vendedor_propostas_parcelas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comissoes_hierarquicas_vendedor_origem_id_fkey"
            columns: ["vendedor_origem_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      desafio_biblico: {
        Row: {
          church_id: string
          created_at: string
          finalizado_em: string | null
          id: string
          iniciado_em: string | null
          nome: string
          num_blocos_charada: number
          num_perguntas_desbloqueio: number
          status: Database["public"]["Enums"]["desafio_status"]
          tempo_limite_minutos: number
          tipo_publico: Database["public"]["Enums"]["desafio_tipo_publico"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          finalizado_em?: string | null
          id?: string
          iniciado_em?: string | null
          nome: string
          num_blocos_charada?: number
          num_perguntas_desbloqueio?: number
          status?: Database["public"]["Enums"]["desafio_status"]
          tempo_limite_minutos?: number
          tipo_publico?: Database["public"]["Enums"]["desafio_tipo_publico"]
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          finalizado_em?: string | null
          id?: string
          iniciado_em?: string | null
          nome?: string
          num_blocos_charada?: number
          num_perguntas_desbloqueio?: number
          status?: Database["public"]["Enums"]["desafio_status"]
          tempo_limite_minutos?: number
          tipo_publico?: Database["public"]["Enums"]["desafio_tipo_publico"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "desafio_biblico_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      desafio_equipe: {
        Row: {
          created_at: string
          desafio_id: string
          id: string
          lider_id: string | null
          nome: Database["public"]["Enums"]["desafio_equipe_nome"]
          pontuacao: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          desafio_id: string
          id?: string
          lider_id?: string | null
          nome: Database["public"]["Enums"]["desafio_equipe_nome"]
          pontuacao?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          desafio_id?: string
          id?: string
          lider_id?: string | null
          nome?: Database["public"]["Enums"]["desafio_equipe_nome"]
          pontuacao?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "desafio_equipe_desafio_id_fkey"
            columns: ["desafio_id"]
            isOneToOne: false
            referencedRelation: "desafio_biblico"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafio_equipe_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "ebd_professores"
            referencedColumns: ["id"]
          },
        ]
      }
      desafio_membro_equipe: {
        Row: {
          created_at: string
          equipe_id: string
          id: string
          professor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          equipe_id: string
          id?: string
          professor_id: string
        }
        Update: {
          created_at?: string
          equipe_id?: string
          id?: string
          professor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "desafio_membro_equipe_equipe_id_fkey"
            columns: ["equipe_id"]
            isOneToOne: false
            referencedRelation: "desafio_equipe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafio_membro_equipe_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "ebd_professores"
            referencedColumns: ["id"]
          },
        ]
      }
      desafio_pergunta: {
        Row: {
          created_at: string
          desafio_id: string
          equipe_alvo: Database["public"]["Enums"]["desafio_equipe_nome"]
          id: string
          ordem: number
          resposta_correta: string
          texto_pergunta: string
          tipo: Database["public"]["Enums"]["desafio_pergunta_tipo"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          desafio_id: string
          equipe_alvo: Database["public"]["Enums"]["desafio_equipe_nome"]
          id?: string
          ordem: number
          resposta_correta: string
          texto_pergunta: string
          tipo: Database["public"]["Enums"]["desafio_pergunta_tipo"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          desafio_id?: string
          equipe_alvo?: Database["public"]["Enums"]["desafio_equipe_nome"]
          id?: string
          ordem?: number
          resposta_correta?: string
          texto_pergunta?: string
          tipo?: Database["public"]["Enums"]["desafio_pergunta_tipo"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "desafio_pergunta_desafio_id_fkey"
            columns: ["desafio_id"]
            isOneToOne: false
            referencedRelation: "desafio_biblico"
            referencedColumns: ["id"]
          },
        ]
      }
      desafio_tentativa_resposta: {
        Row: {
          acertou: boolean
          created_at: string
          desafio_id: string
          equipe_id: string
          id: string
          pergunta_id: string
          respondido_por: string | null
          resposta_enviada: string
        }
        ComputedFields: never
        Insert: {
          acertou?: boolean
          created_at?: string
          desafio_id: string
          equipe_id: string
          id?: string
          pergunta_id: string
          respondido_por?: string | null
          resposta_enviada: string
        }
        Update: {
          acertou?: boolean
          created_at?: string
          desafio_id?: string
          equipe_id?: string
          id?: string
          pergunta_id?: string
          respondido_por?: string | null
          resposta_enviada?: string
        }
        Relationships: [
          {
            foreignKeyName: "desafio_tentativa_resposta_desafio_id_fkey"
            columns: ["desafio_id"]
            isOneToOne: false
            referencedRelation: "desafio_biblico"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafio_tentativa_resposta_equipe_id_fkey"
            columns: ["equipe_id"]
            isOneToOne: false
            referencedRelation: "desafio_equipe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafio_tentativa_resposta_pergunta_id_fkey"
            columns: ["pergunta_id"]
            isOneToOne: false
            referencedRelation: "desafio_pergunta"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desafio_tentativa_resposta_respondido_por_fkey"
            columns: ["respondido_por"]
            isOneToOne: false
            referencedRelation: "ebd_professores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_aluno_badges: {
        Row: {
          aluno_id: string
          badge_id: string
          conquistado_em: string
          id: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          badge_id: string
          conquistado_em?: string
          id?: string
        }
        Update: {
          aluno_id?: string
          badge_id?: string
          conquistado_em?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_aluno_badges_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_aluno_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "ebd_badges"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_alunos: {
        Row: {
          aulas_seguidas: number
          avatar_url: string | null
          church_id: string
          conquistas: Json | null
          created_at: string
          data_nascimento: string | null
          email: string | null
          id: string
          is_active: boolean
          member_id: string | null
          nivel: string
          nome_completo: string
          pontos_totais: number
          responsavel: string | null
          telefone: string | null
          turma_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          aulas_seguidas?: number
          avatar_url?: string | null
          church_id: string
          conquistas?: Json | null
          created_at?: string
          data_nascimento?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          member_id?: string | null
          nivel?: string
          nome_completo: string
          pontos_totais?: number
          responsavel?: string | null
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          aulas_seguidas?: number
          avatar_url?: string | null
          church_id?: string
          conquistas?: Json | null
          created_at?: string
          data_nascimento?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          member_id?: string | null
          nivel?: string
          nome_completo?: string
          pontos_totais?: number
          responsavel?: string | null
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_alunos_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "church_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_alunos_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_anotacoes: {
        Row: {
          aluno_id: string
          church_id: string
          conteudo: string | null
          created_at: string
          id: string
          licao_id: string | null
          titulo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          church_id: string
          conteudo?: string | null
          created_at?: string
          id?: string
          licao_id?: string | null
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          aluno_id?: string
          church_id?: string
          conteudo?: string | null
          created_at?: string
          id?: string
          licao_id?: string | null
          titulo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_anotacoes_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_anotacoes_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "ebd_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_badges: {
        Row: {
          church_id: string
          created_at: string
          criterio: string
          descricao: string | null
          icone: string | null
          id: string
          nome: string
          pontos: number
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          criterio: string
          descricao?: string | null
          icone?: string | null
          id?: string
          nome: string
          pontos?: number
        }
        Update: {
          church_id?: string
          created_at?: string
          criterio?: string
          descricao?: string | null
          icone?: string | null
          id?: string
          nome?: string
          pontos?: number
        }
        Relationships: [
          {
            foreignKeyName: "ebd_badges_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_banner_dismissals: {
        Row: {
          church_id: string
          created_at: string
          dismissed_at: string
          id: string
          trimester_start: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          dismissed_at?: string
          id?: string
          trimester_start: string
          user_id: string
        }
        Update: {
          church_id?: string
          created_at?: string
          dismissed_at?: string
          id?: string
          trimester_start?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_banner_dismissals_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_clientes: {
        Row: {
          bling_cliente_id: number | null
          cnpj: string | null
          cpf: string | null
          created_at: string
          cupom_aniversario_ano: number | null
          cupom_aniversario_usado: boolean | null
          data_aniversario_pastor: string | null
          data_aniversario_superintendente: string | null
          data_inicio_ebd: string | null
          data_proxima_compra: string | null
          desconto_atribuido_em: string | null
          desconto_atribuido_por: string | null
          desconto_faturamento: number | null
          desconto_onboarding: number | null
          deve_trocar_senha: boolean | null
          dia_aula: string | null
          email_superintendente: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          id: string
          is_pos_venda_ecommerce: boolean
          modal_aniversario_visualizado_em: string | null
          nome_igreja: string
          nome_responsavel: string | null
          nome_superintendente: string | null
          onboarding_concluido: boolean | null
          onboarding_concluido_em: string | null
          pode_faturar: boolean
          possui_cnpj: boolean | null
          rg: string | null
          senha_provisoria_enviada_em: string | null
          senha_temporaria: string | null
          status_ativacao_ebd: boolean
          superintendente_user_id: string | null
          telefone: string | null
          tipo_cliente: string | null
          ultimo_login: string | null
          updated_at: string
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          bling_cliente_id?: number | null
          cnpj?: string | null
          cpf?: string | null
          created_at?: string
          cupom_aniversario_ano?: number | null
          cupom_aniversario_usado?: boolean | null
          data_aniversario_pastor?: string | null
          data_aniversario_superintendente?: string | null
          data_inicio_ebd?: string | null
          data_proxima_compra?: string | null
          desconto_atribuido_em?: string | null
          desconto_atribuido_por?: string | null
          desconto_faturamento?: number | null
          desconto_onboarding?: number | null
          deve_trocar_senha?: boolean | null
          dia_aula?: string | null
          email_superintendente?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          is_pos_venda_ecommerce?: boolean
          modal_aniversario_visualizado_em?: string | null
          nome_igreja: string
          nome_responsavel?: string | null
          nome_superintendente?: string | null
          onboarding_concluido?: boolean | null
          onboarding_concluido_em?: string | null
          pode_faturar?: boolean
          possui_cnpj?: boolean | null
          rg?: string | null
          senha_provisoria_enviada_em?: string | null
          senha_temporaria?: string | null
          status_ativacao_ebd?: boolean
          superintendente_user_id?: string | null
          telefone?: string | null
          tipo_cliente?: string | null
          ultimo_login?: string | null
          updated_at?: string
          vendedor_id?: string | null
        }
        Update: {
          bling_cliente_id?: number | null
          cnpj?: string | null
          cpf?: string | null
          created_at?: string
          cupom_aniversario_ano?: number | null
          cupom_aniversario_usado?: boolean | null
          data_aniversario_pastor?: string | null
          data_aniversario_superintendente?: string | null
          data_inicio_ebd?: string | null
          data_proxima_compra?: string | null
          desconto_atribuido_em?: string | null
          desconto_atribuido_por?: string | null
          desconto_faturamento?: number | null
          desconto_onboarding?: number | null
          deve_trocar_senha?: boolean | null
          dia_aula?: string | null
          email_superintendente?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          is_pos_venda_ecommerce?: boolean
          modal_aniversario_visualizado_em?: string | null
          nome_igreja?: string
          nome_responsavel?: string | null
          nome_superintendente?: string | null
          onboarding_concluido?: boolean | null
          onboarding_concluido_em?: string | null
          pode_faturar?: boolean
          possui_cnpj?: boolean | null
          rg?: string | null
          senha_provisoria_enviada_em?: string | null
          senha_temporaria?: string | null
          status_ativacao_ebd?: boolean
          superintendente_user_id?: string | null
          telefone?: string | null
          tipo_cliente?: string | null
          ultimo_login?: string | null
          updated_at?: string
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_clientes_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_creditos: {
        Row: {
          cliente_id: string
          created_at: string
          descricao: string | null
          id: string
          pedido_id: string | null
          tipo: string
          updated_at: string
          usado: boolean
          usado_em: string | null
          validade: string | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          descricao?: string | null
          id?: string
          pedido_id?: string | null
          tipo: string
          updated_at?: string
          usado?: boolean
          usado_em?: string | null
          validade?: string | null
          valor?: number
        }
        Update: {
          cliente_id?: string
          created_at?: string
          descricao?: string | null
          id?: string
          pedido_id?: string | null
          tipo?: string
          updated_at?: string
          usado?: boolean
          usado_em?: string | null
          validade?: string | null
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "ebd_creditos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_dados_aula: {
        Row: {
          church_id: string
          created_at: string
          data: string
          id: string
          num_biblias: number | null
          num_revistas: number | null
          num_visitantes: number | null
          observacao: string | null
          registrado_por: string | null
          turma_id: string
          updated_at: string
          valor_ofertas: number | null
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          data: string
          id?: string
          num_biblias?: number | null
          num_revistas?: number | null
          num_visitantes?: number | null
          observacao?: string | null
          registrado_por?: string | null
          turma_id: string
          updated_at?: string
          valor_ofertas?: number | null
        }
        Update: {
          church_id?: string
          created_at?: string
          data?: string
          id?: string
          num_biblias?: number | null
          num_revistas?: number | null
          num_visitantes?: number | null
          observacao?: string | null
          registrado_por?: string | null
          turma_id?: string
          updated_at?: string
          valor_ofertas?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_dados_aula_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_dados_aula_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_desafio_biblico_conteudo: {
        Row: {
          created_at: string
          dia1_livro: string
          dia1_versiculo: string
          dia2_livro: string
          dia2_versiculo: string
          dia3_livro: string
          dia3_versiculo: string
          dia4_livro: string
          dia4_versiculo: string
          dia5_livro: string
          dia5_versiculo: string
          dia6_livro: string
          dia6_versiculo: string
          id: string
          licao_numero: number
          pergunta: string
          resposta_correta: string
          revista_id: string
          texto_aureo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dia1_livro: string
          dia1_versiculo: string
          dia2_livro: string
          dia2_versiculo: string
          dia3_livro: string
          dia3_versiculo: string
          dia4_livro: string
          dia4_versiculo: string
          dia5_livro: string
          dia5_versiculo: string
          dia6_livro: string
          dia6_versiculo: string
          id?: string
          licao_numero: number
          pergunta: string
          resposta_correta: string
          revista_id: string
          texto_aureo?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          dia1_livro?: string
          dia1_versiculo?: string
          dia2_livro?: string
          dia2_versiculo?: string
          dia3_livro?: string
          dia3_versiculo?: string
          dia4_livro?: string
          dia4_versiculo?: string
          dia5_livro?: string
          dia5_versiculo?: string
          dia6_livro?: string
          dia6_versiculo?: string
          id?: string
          licao_numero?: number
          pergunta?: string
          resposta_correta?: string
          revista_id?: string
          texto_aureo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_desafio_biblico_conteudo_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_desafio_leitura_registro: {
        Row: {
          church_id: string
          conteudo_id: string
          created_at: string
          data_agendada: string
          data_leitura: string
          dia_numero: number
          id: string
          pontos_ganhos: number
          user_id: string
          user_type: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          conteudo_id: string
          created_at?: string
          data_agendada: string
          data_leitura?: string
          dia_numero: number
          id?: string
          pontos_ganhos?: number
          user_id: string
          user_type: string
        }
        Update: {
          church_id?: string
          conteudo_id?: string
          created_at?: string
          data_agendada?: string
          data_leitura?: string
          dia_numero?: number
          id?: string
          pontos_ganhos?: number
          user_id?: string
          user_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_desafio_leitura_registro_conteudo_id_fkey"
            columns: ["conteudo_id"]
            isOneToOne: false
            referencedRelation: "ebd_desafio_biblico_conteudo"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_descontos_categoria_representante: {
        Row: {
          categoria: string
          cliente_id: string
          created_at: string
          id: string
          percentual_desconto: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria: string
          cliente_id: string
          created_at?: string
          id?: string
          percentual_desconto?: number
          updated_at?: string
        }
        Update: {
          categoria?: string
          cliente_id?: string
          created_at?: string
          id?: string
          percentual_desconto?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_descontos_categoria_representante_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_devocionais: {
        Row: {
          church_id: string
          conteudo: string
          created_at: string
          data: string
          id: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          conteudo: string
          created_at?: string
          data: string
          id?: string
          titulo: string
        }
        Update: {
          church_id?: string
          conteudo?: string
          created_at?: string
          data?: string
          id?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_devocionais_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_devocional_registro: {
        Row: {
          aluno_id: string
          devocional_id: string
          feito_em: string
          id: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          devocional_id: string
          feito_em?: string
          id?: string
        }
        Update: {
          aluno_id?: string
          devocional_id?: string
          feito_em?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_devocional_registro_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_devocional_registro_devocional_id_fkey"
            columns: ["devocional_id"]
            isOneToOne: false
            referencedRelation: "ebd_devocionais"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_email_logs: {
        Row: {
          assunto: string | null
          cliente_id: string | null
          created_at: string
          dados_enviados: Json | null
          data_abertura: string | null
          data_clique: string | null
          destinatario: string
          email_aberto: boolean
          erro: string | null
          id: string
          link_clicado: boolean
          resend_email_id: string | null
          status: string
          template_id: string | null
          tipo_envio: string | null
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          assunto?: string | null
          cliente_id?: string | null
          created_at?: string
          dados_enviados?: Json | null
          data_abertura?: string | null
          data_clique?: string | null
          destinatario: string
          email_aberto?: boolean
          erro?: string | null
          id?: string
          link_clicado?: boolean
          resend_email_id?: string | null
          status?: string
          template_id?: string | null
          tipo_envio?: string | null
          vendedor_id?: string | null
        }
        Update: {
          assunto?: string | null
          cliente_id?: string | null
          created_at?: string
          dados_enviados?: Json | null
          data_abertura?: string | null
          data_clique?: string | null
          destinatario?: string
          email_aberto?: boolean
          erro?: string | null
          id?: string
          link_clicado?: boolean
          resend_email_id?: string | null
          status?: string
          template_id?: string | null
          tipo_envio?: string | null
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_email_logs_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_email_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "ebd_email_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_email_logs_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_email_templates: {
        Row: {
          assunto: string
          codigo: string
          corpo_html: string
          created_at: string
          descricao: string | null
          id: string
          is_active: boolean | null
          nome: string
          updated_at: string
          variaveis: Json | null
        }
        ComputedFields: never
        Insert: {
          assunto: string
          codigo: string
          corpo_html: string
          created_at?: string
          descricao?: string | null
          id?: string
          is_active?: boolean | null
          nome: string
          updated_at?: string
          variaveis?: Json | null
        }
        Update: {
          assunto?: string
          codigo?: string
          corpo_html?: string
          created_at?: string
          descricao?: string | null
          id?: string
          is_active?: boolean | null
          nome?: string
          updated_at?: string
          variaveis?: Json | null
        }
        Relationships: []
      }
      ebd_endereco_entrega: {
        Row: {
          bairro: string
          cep: string
          cidade: string
          complemento: string | null
          cpf_cnpj: string | null
          created_at: string
          email: string | null
          estado: string
          id: string
          nome: string
          numero: string
          rua: string
          sobrenome: string | null
          telefone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bairro: string
          cep: string
          cidade: string
          complemento?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          email?: string | null
          estado: string
          id?: string
          nome: string
          numero: string
          rua: string
          sobrenome?: string | null
          telefone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bairro?: string
          cep?: string
          cidade?: string
          complemento?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          email?: string | null
          estado?: string
          id?: string
          nome?: string
          numero?: string
          rua?: string
          sobrenome?: string | null
          telefone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ebd_escalas: {
        Row: {
          church_id: string
          confirmado: boolean
          created_at: string
          data: string
          id: string
          observacao: string | null
          professor_id: string | null
          professor_id_2: string | null
          sem_aula: boolean
          tipo: string
          turma_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          confirmado?: boolean
          created_at?: string
          data: string
          id?: string
          observacao?: string | null
          professor_id?: string | null
          professor_id_2?: string | null
          sem_aula?: boolean
          tipo: string
          turma_id: string
          updated_at?: string
        }
        Update: {
          church_id?: string
          confirmado?: boolean
          created_at?: string
          data?: string
          id?: string
          observacao?: string | null
          professor_id?: string | null
          professor_id_2?: string | null
          sem_aula?: boolean
          tipo?: string
          turma_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_escalas_professor_id_2_fkey"
            columns: ["professor_id_2"]
            isOneToOne: false
            referencedRelation: "ebd_professores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_escalas_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "ebd_professores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_escalas_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_faixas_etarias: {
        Row: {
          church_id: string
          created_at: string
          id: string
          idade_max: number
          idade_min: number
          nome_faixa: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          id?: string
          idade_max: number
          idade_min: number
          nome_faixa: string
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          id?: string
          idade_max?: number
          idade_min?: number
          nome_faixa?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_faixas_etarias_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_frequencia: {
        Row: {
          aluno_id: string
          church_id: string
          created_at: string
          data: string
          id: string
          observacao: string | null
          presente: boolean
          turma_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          church_id: string
          created_at?: string
          data: string
          id?: string
          observacao?: string | null
          presente?: boolean
          turma_id: string
          updated_at?: string
        }
        Update: {
          aluno_id?: string
          church_id?: string
          created_at?: string
          data?: string
          id?: string
          observacao?: string | null
          presente?: boolean
          turma_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_frequencia_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_frequencia_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_frequencia_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_historico_revistas_manual: {
        Row: {
          cliente_id: string
          created_at: string
          id: string
          registrado_por: string | null
          revista_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          id?: string
          registrado_por?: string | null
          revista_id: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          id?: string
          registrado_por?: string | null
          revista_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_historico_revistas_manual_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_historico_revistas_manual_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_leads_reativacao: {
        Row: {
          cnpj: string | null
          como_conheceu: string | null
          conta_criada: boolean | null
          created_at: string
          created_via: string | null
          data_fechamento: string | null
          data_followup: string | null
          email: string | null
          email_aberto: boolean
          email_nota: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          id: string
          lead_score: string
          motivo_perda: string | null
          nome_igreja: string
          nome_responsavel: string | null
          observacoes: string | null
          origem_lead: string | null
          status_kanban: string | null
          status_lead: string
          telefone: string | null
          tipo_lead: string | null
          total_compras_historico: number | null
          ultima_compra: string | null
          ultimo_login_ebd: string | null
          updated_at: string
          valor_fechamento: number | null
          valor_ultima_compra: number | null
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cnpj?: string | null
          como_conheceu?: string | null
          conta_criada?: boolean | null
          created_at?: string
          created_via?: string | null
          data_fechamento?: string | null
          data_followup?: string | null
          email?: string | null
          email_aberto?: boolean
          email_nota?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          lead_score?: string
          motivo_perda?: string | null
          nome_igreja: string
          nome_responsavel?: string | null
          observacoes?: string | null
          origem_lead?: string | null
          status_kanban?: string | null
          status_lead?: string
          telefone?: string | null
          tipo_lead?: string | null
          total_compras_historico?: number | null
          ultima_compra?: string | null
          ultimo_login_ebd?: string | null
          updated_at?: string
          valor_fechamento?: number | null
          valor_ultima_compra?: number | null
          vendedor_id?: string | null
        }
        Update: {
          cnpj?: string | null
          como_conheceu?: string | null
          conta_criada?: boolean | null
          created_at?: string
          created_via?: string | null
          data_fechamento?: string | null
          data_followup?: string | null
          email?: string | null
          email_aberto?: boolean
          email_nota?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          lead_score?: string
          motivo_perda?: string | null
          nome_igreja?: string
          nome_responsavel?: string | null
          observacoes?: string | null
          origem_lead?: string | null
          status_kanban?: string | null
          status_lead?: string
          telefone?: string | null
          tipo_lead?: string | null
          total_compras_historico?: number | null
          ultima_compra?: string | null
          ultimo_login_ebd?: string | null
          updated_at?: string
          valor_fechamento?: number | null
          valor_ultima_compra?: number | null
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_leads_reativacao_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_leituras: {
        Row: {
          aluno_id: string
          church_id: string
          created_at: string
          data_leitura: string
          id: string
          licao_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          church_id: string
          created_at?: string
          data_leitura?: string
          id?: string
          licao_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          aluno_id?: string
          church_id?: string
          created_at?: string
          data_leitura?: string
          id?: string
          licao_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_leituras_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_leituras_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "ebd_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_licoes: {
        Row: {
          arquivo_url: string | null
          church_id: string | null
          conteudo: string | null
          created_at: string
          data_aula: string
          id: string
          numero_licao: number | null
          plano_leitura_semanal: Json | null
          publicada: boolean
          revista_id: string | null
          titulo: string
          turma_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arquivo_url?: string | null
          church_id?: string | null
          conteudo?: string | null
          created_at?: string
          data_aula: string
          id?: string
          numero_licao?: number | null
          plano_leitura_semanal?: Json | null
          publicada?: boolean
          revista_id?: string | null
          titulo: string
          turma_id?: string | null
          updated_at?: string
        }
        Update: {
          arquivo_url?: string | null
          church_id?: string | null
          conteudo?: string | null
          created_at?: string
          data_aula?: string
          id?: string
          numero_licao?: number | null
          plano_leitura_semanal?: Json | null
          publicada?: boolean
          revista_id?: string | null
          titulo?: string
          turma_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_licoes_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_licoes_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_licoes_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_licoes_acesso: {
        Row: {
          acessado_em: string
          aluno_id: string
          id: string
          licao_id: string
        }
        ComputedFields: never
        Insert: {
          acessado_em?: string
          aluno_id: string
          id?: string
          licao_id: string
        }
        Update: {
          acessado_em?: string
          aluno_id?: string
          id?: string
          licao_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_licoes_acesso_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_licoes_acesso_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "ebd_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_loja_pedidos_cg: {
        Row: {
          cliente_id: string | null
          codigo_rastreio: string | null
          comissao_aprovada: boolean | null
          created_at: string
          customer_document: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_nome: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          endereco_telefone: string | null
          id: string
          loja_order_id: string
          loja_order_number: number
          mp_payment_id: string | null
          order_date: string | null
          origem_venda: string | null
          paid_at: string | null
          payment_method: string | null
          provisionamento_erro: string | null
          provisionamento_status: string | null
          status_pagamento: string
          status_pedido: string
          stripe_payment_id: string | null
          updated_at: string
          url_rastreio: string | null
          valor_desconto: number
          valor_frete: number
          valor_subtotal: number
          valor_total: number
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          codigo_rastreio?: string | null
          comissao_aprovada?: boolean | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_nome?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          endereco_telefone?: string | null
          id?: string
          loja_order_id: string
          loja_order_number: number
          mp_payment_id?: string | null
          order_date?: string | null
          origem_venda?: string | null
          paid_at?: string | null
          payment_method?: string | null
          provisionamento_erro?: string | null
          provisionamento_status?: string | null
          status_pagamento?: string
          status_pedido?: string
          stripe_payment_id?: string | null
          updated_at?: string
          url_rastreio?: string | null
          valor_desconto?: number
          valor_frete?: number
          valor_subtotal?: number
          valor_total?: number
          vendedor_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          codigo_rastreio?: string | null
          comissao_aprovada?: boolean | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_nome?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          endereco_telefone?: string | null
          id?: string
          loja_order_id?: string
          loja_order_number?: number
          mp_payment_id?: string | null
          order_date?: string | null
          origem_venda?: string | null
          paid_at?: string | null
          payment_method?: string | null
          provisionamento_erro?: string | null
          provisionamento_status?: string | null
          status_pagamento?: string
          status_pedido?: string
          stripe_payment_id?: string | null
          updated_at?: string
          url_rastreio?: string | null
          valor_desconto?: number
          valor_frete?: number
          valor_subtotal?: number
          valor_total?: number
          vendedor_id?: string | null
        }
        Relationships: []
      }
      ebd_materiais: {
        Row: {
          arquivo_url: string | null
          church_id: string
          created_at: string
          descricao: string | null
          id: string
          licao_id: string | null
          tipo: string
          titulo: string
          turma_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arquivo_url?: string | null
          church_id: string
          created_at?: string
          descricao?: string | null
          id?: string
          licao_id?: string | null
          tipo?: string
          titulo: string
          turma_id: string
          updated_at?: string
        }
        Update: {
          arquivo_url?: string | null
          church_id?: string
          created_at?: string
          descricao?: string | null
          id?: string
          licao_id?: string | null
          tipo?: string
          titulo?: string
          turma_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_materiais_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "ebd_licoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_materiais_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_notifications: {
        Row: {
          created_at: string
          id: string
          lida: boolean
          link: string | null
          mensagem: string
          metadata: Json | null
          tipo: string
          titulo: string
          user_email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lida?: boolean
          link?: string | null
          mensagem: string
          metadata?: Json | null
          tipo?: string
          titulo: string
          user_email: string
        }
        Update: {
          created_at?: string
          id?: string
          lida?: boolean
          link?: string | null
          mensagem?: string
          metadata?: Json | null
          tipo?: string
          titulo?: string
          user_email?: string
        }
        Relationships: []
      }
      ebd_onboarding_progress: {
        Row: {
          church_id: string
          completada: boolean
          completada_em: string | null
          created_at: string
          etapa_id: number
          id: string
          revista_identificada_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          completada?: boolean
          completada_em?: string | null
          created_at?: string
          etapa_id: number
          id?: string
          revista_identificada_id?: string | null
          updated_at?: string
        }
        Update: {
          church_id?: string
          completada?: boolean
          completada_em?: string | null
          created_at?: string
          etapa_id?: number
          id?: string
          revista_identificada_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_onboarding_progress_revista_identificada_id_fkey"
            columns: ["revista_identificada_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_pedidos: {
        Row: {
          approved_at: string | null
          bandeira_cartao: string | null
          bling_order_id: number | null
          church_id: string
          codigo_rastreio: string | null
          cpf_cnpj_cliente: string | null
          created_at: string | null
          deposito_origem: string | null
          email_cliente: string | null
          endereco_bairro: string
          endereco_cep: string
          endereco_cidade: string
          endereco_complemento: string | null
          endereco_estado: string
          endereco_numero: string
          endereco_rua: string
          forma_pagamento_loja: string | null
          id: string
          mercadopago_payment_id: string | null
          mercadopago_preference_id: string | null
          metodo_frete: string | null
          nome_cliente: string | null
          parcelas_cartao: number | null
          payment_status: string | null
          sobrenome_cliente: string | null
          status: string
          status_logistico: string | null
          telefone_cliente: string | null
          updated_at: string | null
          valor_frete: number
          valor_produtos: number
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          bandeira_cartao?: string | null
          bling_order_id?: number | null
          church_id: string
          codigo_rastreio?: string | null
          cpf_cnpj_cliente?: string | null
          created_at?: string | null
          deposito_origem?: string | null
          email_cliente?: string | null
          endereco_bairro: string
          endereco_cep: string
          endereco_cidade: string
          endereco_complemento?: string | null
          endereco_estado: string
          endereco_numero: string
          endereco_rua: string
          forma_pagamento_loja?: string | null
          id?: string
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          metodo_frete?: string | null
          nome_cliente?: string | null
          parcelas_cartao?: number | null
          payment_status?: string | null
          sobrenome_cliente?: string | null
          status?: string
          status_logistico?: string | null
          telefone_cliente?: string | null
          updated_at?: string | null
          valor_frete?: number
          valor_produtos?: number
          valor_total?: number
        }
        Update: {
          approved_at?: string | null
          bandeira_cartao?: string | null
          bling_order_id?: number | null
          church_id?: string
          codigo_rastreio?: string | null
          cpf_cnpj_cliente?: string | null
          created_at?: string | null
          deposito_origem?: string | null
          email_cliente?: string | null
          endereco_bairro?: string
          endereco_cep?: string
          endereco_cidade?: string
          endereco_complemento?: string | null
          endereco_estado?: string
          endereco_numero?: string
          endereco_rua?: string
          forma_pagamento_loja?: string | null
          id?: string
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          metodo_frete?: string | null
          nome_cliente?: string | null
          parcelas_cartao?: number | null
          payment_status?: string | null
          sobrenome_cliente?: string | null
          status?: string
          status_logistico?: string | null
          telefone_cliente?: string | null
          updated_at?: string | null
          valor_frete?: number
          valor_produtos?: number
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "ebd_pedidos_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_pedidos_itens: {
        Row: {
          created_at: string | null
          id: string
          pedido_id: string
          preco_total: number
          preco_unitario: number
          quantidade: number
          revista_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          pedido_id: string
          preco_total: number
          preco_unitario: number
          quantidade: number
          revista_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          pedido_id?: string
          preco_total?: number
          preco_unitario?: number
          quantidade?: number
          revista_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_pedidos_itens_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "ebd_pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_pedidos_itens_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_planejamento: {
        Row: {
          church_id: string
          created_at: string
          data_inicio: string
          data_termino: string
          dia_semana: string
          id: string
          revista_id: string
          turma_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          data_inicio: string
          data_termino: string
          dia_semana: string
          id?: string
          revista_id: string
          turma_id?: string | null
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          data_inicio?: string
          data_termino?: string
          dia_semana?: string
          id?: string
          revista_id?: string
          turma_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_planejamento_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_planejamento_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_pontuacao_manual: {
        Row: {
          aluno_id: string
          church_id: string
          created_at: string
          data: string
          id: string
          motivo: string
          pontos: number
          registrado_por: string | null
          turma_id: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          church_id: string
          created_at?: string
          data?: string
          id?: string
          motivo?: string
          pontos?: number
          registrado_por?: string | null
          turma_id: string
        }
        Update: {
          aluno_id?: string
          church_id?: string
          created_at?: string
          data?: string
          id?: string
          motivo?: string
          pontos?: number
          registrado_por?: string | null
          turma_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_pontuacao_manual_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_pontuacao_manual_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_pos_venda_ecommerce: {
        Row: {
          cliente_id: string | null
          created_at: string
          email_cliente: string
          id: string
          pedido_id: string
          status: string
          updated_at: string
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          created_at?: string
          email_cliente: string
          id?: string
          pedido_id: string
          status?: string
          updated_at?: string
          vendedor_id: string
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          email_cliente?: string
          id?: string
          pedido_id?: string
          status?: string
          updated_at?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_pos_venda_ecommerce_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_pos_venda_ecommerce_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_produto_revista_mapping: {
        Row: {
          bling_produto_id: number | null
          created_at: string
          id: string
          product_title: string | null
          revista_digital_id: string | null
          revista_id: string | null
          shopify_url: string | null
          sku: string | null
          tipo_material: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bling_produto_id?: number | null
          created_at?: string
          id?: string
          product_title?: string | null
          revista_digital_id?: string | null
          revista_id?: string | null
          shopify_url?: string | null
          sku?: string | null
          tipo_material?: string | null
          updated_at?: string
        }
        Update: {
          bling_produto_id?: number | null
          created_at?: string
          id?: string
          product_title?: string | null
          revista_digital_id?: string | null
          revista_id?: string | null
          shopify_url?: string | null
          sku?: string | null
          tipo_material?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_produto_revista_mapping_revista_digital_id_fkey"
            columns: ["revista_digital_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_produto_revista_mapping_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_professores: {
        Row: {
          avatar_url: string | null
          church_id: string
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          member_id: string | null
          nome_completo: string
          telefone: string | null
          turma_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          church_id: string
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          member_id?: string | null
          nome_completo: string
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          church_id?: string
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          member_id?: string | null
          nome_completo?: string
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_professores_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "church_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_professores_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_professores_turmas: {
        Row: {
          created_at: string
          id: string
          professor_id: string
          turma_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          professor_id: string
          turma_id: string
        }
        Update: {
          created_at?: string
          id?: string
          professor_id?: string
          turma_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_professores_turmas_professor_id_fkey"
            columns: ["professor_id"]
            isOneToOne: false
            referencedRelation: "ebd_professores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_professores_turmas_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_quiz_mestre_questoes: {
        Row: {
          created_at: string
          id: string
          licao_id: string
          opcao_a: string
          opcao_b: string
          opcao_c: string
          ordem: number
          pergunta: string
          resposta_correta: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          licao_id: string
          opcao_a: string
          opcao_b: string
          opcao_c: string
          ordem: number
          pergunta: string
          resposta_correta: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          licao_id?: string
          opcao_a?: string
          opcao_b?: string
          opcao_c?: string
          ordem?: number
          pergunta?: string
          resposta_correta?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_quiz_mestre_questoes_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "ebd_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_quiz_questoes: {
        Row: {
          created_at: string
          id: string
          opcao_a: string
          opcao_b: string
          opcao_c: string | null
          opcao_d: string | null
          ordem: number
          pergunta: string
          quiz_id: string
          resposta_correta: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          opcao_a: string
          opcao_b: string
          opcao_c?: string | null
          opcao_d?: string | null
          ordem: number
          pergunta: string
          quiz_id: string
          resposta_correta: string
        }
        Update: {
          created_at?: string
          id?: string
          opcao_a?: string
          opcao_b?: string
          opcao_c?: string | null
          opcao_d?: string | null
          ordem?: number
          pergunta?: string
          quiz_id?: string
          resposta_correta?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_quiz_questoes_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "ebd_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_quiz_respostas: {
        Row: {
          aluno_id: string
          completado: boolean
          completado_em: string | null
          created_at: string
          id: string
          pontos_obtidos: number
          quiz_id: string
          respostas: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          completado?: boolean
          completado_em?: string | null
          created_at?: string
          id?: string
          pontos_obtidos?: number
          quiz_id: string
          respostas?: Json | null
          updated_at?: string
        }
        Update: {
          aluno_id?: string
          completado?: boolean
          completado_em?: string | null
          created_at?: string
          id?: string
          pontos_obtidos?: number
          quiz_id?: string
          respostas?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_quiz_respostas_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "ebd_alunos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_quiz_respostas_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "ebd_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_quizzes: {
        Row: {
          church_id: string
          contexto: string | null
          created_at: string
          data_limite: string | null
          descricao: string | null
          escala_id: string | null
          hora_liberacao: string | null
          id: string
          is_active: boolean
          licao_id: string | null
          nivel: string | null
          pontos_max: number
          titulo: string
          turma_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          contexto?: string | null
          created_at?: string
          data_limite?: string | null
          descricao?: string | null
          escala_id?: string | null
          hora_liberacao?: string | null
          id?: string
          is_active?: boolean
          licao_id?: string | null
          nivel?: string | null
          pontos_max?: number
          titulo: string
          turma_id?: string | null
          updated_at?: string
        }
        Update: {
          church_id?: string
          contexto?: string | null
          created_at?: string
          data_limite?: string | null
          descricao?: string | null
          escala_id?: string | null
          hora_liberacao?: string | null
          id?: string
          is_active?: boolean
          licao_id?: string | null
          nivel?: string | null
          pontos_max?: number
          titulo?: string
          turma_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_quizzes_escala_id_fkey"
            columns: ["escala_id"]
            isOneToOne: false
            referencedRelation: "ebd_escalas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_quizzes_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "ebd_licoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_quizzes_turma_id_fkey"
            columns: ["turma_id"]
            isOneToOne: false
            referencedRelation: "ebd_turmas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_retencao_contatos: {
        Row: {
          cliente_id: string
          created_at: string
          data_contato: string
          id: string
          motivo_perda: string | null
          observacao: string | null
          resultado: string
          tipo_contato: string
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          data_contato?: string
          id?: string
          motivo_perda?: string | null
          observacao?: string | null
          resultado: string
          tipo_contato: string
          vendedor_id?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          data_contato?: string
          id?: string
          motivo_perda?: string | null
          observacao?: string | null
          resultado?: string
          tipo_contato?: string
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_retencao_contatos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_retencao_contatos_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_revistas: {
        Row: {
          autor: string | null
          bling_produto_id: number | null
          capitulos_obrigatorio: boolean
          categoria: string | null
          created_at: string
          estoque: number | null
          faixa_etaria_alvo: string
          id: string
          imagem_url: string | null
          last_sync_at: string | null
          leitura_continua: boolean
          num_licoes: number
          peso_bruto: number | null
          possui_plano_leitura: boolean
          possui_quiz_mestre: boolean
          preco_cheio: number | null
          sinopse: string | null
          tipo_conteudo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor?: string | null
          bling_produto_id?: number | null
          capitulos_obrigatorio?: boolean
          categoria?: string | null
          created_at?: string
          estoque?: number | null
          faixa_etaria_alvo: string
          id?: string
          imagem_url?: string | null
          last_sync_at?: string | null
          leitura_continua?: boolean
          num_licoes?: number
          peso_bruto?: number | null
          possui_plano_leitura?: boolean
          possui_quiz_mestre?: boolean
          preco_cheio?: number | null
          sinopse?: string | null
          tipo_conteudo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          autor?: string | null
          bling_produto_id?: number | null
          capitulos_obrigatorio?: boolean
          categoria?: string | null
          created_at?: string
          estoque?: number | null
          faixa_etaria_alvo?: string
          id?: string
          imagem_url?: string | null
          last_sync_at?: string | null
          leitura_continua?: boolean
          num_licoes?: number
          peso_bruto?: number | null
          possui_plano_leitura?: boolean
          possui_quiz_mestre?: boolean
          preco_cheio?: number | null
          sinopse?: string | null
          tipo_conteudo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      ebd_revistas_compradas: {
        Row: {
          church_id: string
          created_at: string | null
          data_compra: string | null
          id: string
          preco_pago: number
          revista_id: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string | null
          data_compra?: string | null
          id?: string
          preco_pago: number
          revista_id: string
        }
        Update: {
          church_id?: string
          created_at?: string | null
          data_compra?: string | null
          id?: string
          preco_pago?: number
          revista_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_revistas_compradas_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_revistas_compradas_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "ebd_revistas"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_shopify_pedidos: {
        Row: {
          arquivada: boolean
          bling_order_id: number | null
          bling_status: string | null
          bling_status_id: number | null
          cliente_id: string | null
          codigo_rastreio: string | null
          codigo_rastreio_bling: string | null
          comissao_aprovada: boolean | null
          created_at: string
          customer_document: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          id: string
          nfe_id: number | null
          nota_fiscal_chave: string | null
          nota_fiscal_numero: string | null
          nota_fiscal_url: string | null
          order_date: string | null
          order_number: string
          shopify_cancelled_at: string | null
          shopify_order_id: number
          status_nfe: string | null
          status_pagamento: string
          updated_at: string
          url_rastreio: string | null
          valor_frete: number
          valor_para_meta: number
          valor_total: number
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          bling_order_id?: number | null
          bling_status?: string | null
          bling_status_id?: number | null
          cliente_id?: string | null
          codigo_rastreio?: string | null
          codigo_rastreio_bling?: string | null
          comissao_aprovada?: boolean | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          nfe_id?: number | null
          nota_fiscal_chave?: string | null
          nota_fiscal_numero?: string | null
          nota_fiscal_url?: string | null
          order_date?: string | null
          order_number: string
          shopify_cancelled_at?: string | null
          shopify_order_id: number
          status_nfe?: string | null
          status_pagamento?: string
          updated_at?: string
          url_rastreio?: string | null
          valor_frete?: number
          valor_para_meta?: number
          valor_total?: number
          vendedor_id?: string | null
        }
        Update: {
          arquivada?: boolean
          bling_order_id?: number | null
          bling_status?: string | null
          bling_status_id?: number | null
          cliente_id?: string | null
          codigo_rastreio?: string | null
          codigo_rastreio_bling?: string | null
          comissao_aprovada?: boolean | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          nfe_id?: number | null
          nota_fiscal_chave?: string | null
          nota_fiscal_numero?: string | null
          nota_fiscal_url?: string | null
          order_date?: string | null
          order_number?: string
          shopify_cancelled_at?: string | null
          shopify_order_id?: number
          status_nfe?: string | null
          status_pagamento?: string
          updated_at?: string
          url_rastreio?: string | null
          valor_frete?: number
          valor_para_meta?: number
          valor_total?: number
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_shopify_pedidos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_shopify_pedidos_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_shopify_pedidos_cg: {
        Row: {
          arquivada: boolean
          cliente_id: string | null
          codigo_rastreio: string | null
          comissao_aprovada: boolean | null
          created_at: string
          customer_document: string | null
          customer_email: string | null
          customer_name: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_nome: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          endereco_telefone: string | null
          id: string
          order_date: string | null
          order_number: string
          shopify_order_id: number
          status_pagamento: string
          updated_at: string
          url_rastreio: string | null
          valor_frete: number
          valor_total: number
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          cliente_id?: string | null
          codigo_rastreio?: string | null
          comissao_aprovada?: boolean | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_nome?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          endereco_telefone?: string | null
          id?: string
          order_date?: string | null
          order_number: string
          shopify_order_id: number
          status_pagamento?: string
          updated_at?: string
          url_rastreio?: string | null
          valor_frete?: number
          valor_total?: number
          vendedor_id?: string | null
        }
        Update: {
          arquivada?: boolean
          cliente_id?: string | null
          codigo_rastreio?: string | null
          comissao_aprovada?: boolean | null
          created_at?: string
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_nome?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          endereco_telefone?: string | null
          id?: string
          order_date?: string | null
          order_number?: string
          shopify_order_id?: number
          status_pagamento?: string
          updated_at?: string
          url_rastreio?: string | null
          valor_frete?: number
          valor_total?: number
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_shopify_pedidos_cg_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_shopify_pedidos_cg_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_shopify_pedidos_cg_itens: {
        Row: {
          arquivada: boolean
          created_at: string
          id: string
          pedido_id: string
          price: number
          product_title: string
          quantity: number
          shopify_line_item_id: number
          sku: string | null
          total_discount: number
          variant_title: string | null
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          created_at?: string
          id?: string
          pedido_id: string
          price?: number
          product_title: string
          quantity?: number
          shopify_line_item_id: number
          sku?: string | null
          total_discount?: number
          variant_title?: string | null
        }
        Update: {
          arquivada?: boolean
          created_at?: string
          id?: string
          pedido_id?: string
          price?: number
          product_title?: string
          quantity?: number
          shopify_line_item_id?: number
          sku?: string | null
          total_discount?: number
          variant_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_shopify_pedidos_cg_itens_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "ebd_shopify_pedidos_cg"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_shopify_pedidos_itens: {
        Row: {
          arquivada: boolean
          created_at: string
          id: string
          pedido_id: string
          price: number
          product_title: string
          quantity: number
          shopify_line_item_id: number
          sku: string | null
          total_discount: number
          variant_title: string | null
        }
        ComputedFields: never
        Insert: {
          arquivada?: boolean
          created_at?: string
          id?: string
          pedido_id: string
          price?: number
          product_title: string
          quantity?: number
          shopify_line_item_id: number
          sku?: string | null
          total_discount?: number
          variant_title?: string | null
        }
        Update: {
          arquivada?: boolean
          created_at?: string
          id?: string
          pedido_id?: string
          price?: number
          product_title?: string
          quantity?: number
          shopify_line_item_id?: number
          sku?: string | null
          total_discount?: number
          variant_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_shopify_pedidos_itens_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "ebd_shopify_pedidos"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_shopify_pedidos_mercadopago: {
        Row: {
          application_fee: number | null
          arquivada: boolean
          bling_created_at: string | null
          bling_order_id: number | null
          cliente_cpf_cnpj: string | null
          cliente_email: string | null
          cliente_id: string | null
          cliente_nome: string | null
          cliente_telefone: string | null
          created_at: string
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_numero: string | null
          endereco_rua: string | null
          id: string
          items: NonNullable<Json>
          mercadopago_payment_id: string | null
          mercadopago_preference_id: string | null
          metodo_frete: string | null
          observacoes: string | null
          payment_method: string | null
          payment_status: string | null
          prazo_entrega_dias: number | null
          proposta_id: string | null
          proposta_token: string | null
          status: string | null
          sync_error: string | null
          sync_retries: number | null
          updated_at: string
          valor_desconto: number | null
          valor_frete: number | null
          valor_produtos: number
          valor_total: number
          vendedor_email: string | null
          vendedor_id: string | null
          vendedor_nome: string | null
        }
        ComputedFields: never
        Insert: {
          application_fee?: number | null
          arquivada?: boolean
          bling_created_at?: string | null
          bling_order_id?: number | null
          cliente_cpf_cnpj?: string | null
          cliente_email?: string | null
          cliente_id?: string | null
          cliente_nome?: string | null
          cliente_telefone?: string | null
          created_at?: string
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          items: NonNullable<Json>
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          metodo_frete?: string | null
          observacoes?: string | null
          payment_method?: string | null
          payment_status?: string | null
          prazo_entrega_dias?: number | null
          proposta_id?: string | null
          proposta_token?: string | null
          status?: string | null
          sync_error?: string | null
          sync_retries?: number | null
          updated_at?: string
          valor_desconto?: number | null
          valor_frete?: number | null
          valor_produtos: number
          valor_total: number
          vendedor_email?: string | null
          vendedor_id?: string | null
          vendedor_nome?: string | null
        }
        Update: {
          application_fee?: number | null
          arquivada?: boolean
          bling_created_at?: string | null
          bling_order_id?: number | null
          cliente_cpf_cnpj?: string | null
          cliente_email?: string | null
          cliente_id?: string | null
          cliente_nome?: string | null
          cliente_telefone?: string | null
          created_at?: string
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_numero?: string | null
          endereco_rua?: string | null
          id?: string
          items?: NonNullable<Json>
          mercadopago_payment_id?: string | null
          mercadopago_preference_id?: string | null
          metodo_frete?: string | null
          observacoes?: string | null
          payment_method?: string | null
          payment_status?: string | null
          prazo_entrega_dias?: number | null
          proposta_id?: string | null
          proposta_token?: string | null
          status?: string | null
          sync_error?: string | null
          sync_retries?: number | null
          updated_at?: string
          valor_desconto?: number | null
          valor_frete?: number | null
          valor_produtos?: number
          valor_total?: number
          vendedor_email?: string | null
          vendedor_id?: string | null
          vendedor_nome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ebd_shopify_pedidos_mercadopago_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_shopify_pedidos_mercadopago_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_transfer_requests: {
        Row: {
          aprovado_por: string | null
          cliente_id: string
          created_at: string
          id: string
          motivo_rejeicao: string | null
          motivo_solicitacao: string | null
          resolved_at: string | null
          status: string
          updated_at: string
          vendedor_atual_id: string | null
          vendedor_solicitante_id: string
        }
        ComputedFields: never
        Insert: {
          aprovado_por?: string | null
          cliente_id: string
          created_at?: string
          id?: string
          motivo_rejeicao?: string | null
          motivo_solicitacao?: string | null
          resolved_at?: string | null
          status?: string
          updated_at?: string
          vendedor_atual_id?: string | null
          vendedor_solicitante_id: string
        }
        Update: {
          aprovado_por?: string | null
          cliente_id?: string
          created_at?: string
          id?: string
          motivo_rejeicao?: string | null
          motivo_solicitacao?: string | null
          resolved_at?: string | null
          status?: string
          updated_at?: string
          vendedor_atual_id?: string | null
          vendedor_solicitante_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ebd_transfer_requests_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_transfer_requests_vendedor_atual_id_fkey"
            columns: ["vendedor_atual_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ebd_transfer_requests_vendedor_solicitante_id_fkey"
            columns: ["vendedor_solicitante_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      ebd_turmas: {
        Row: {
          church_id: string
          created_at: string
          descricao: string | null
          faixa_etaria: string
          id: string
          is_active: boolean
          nome: string
          permite_lancamento_biblias: boolean
          permite_lancamento_ofertas: boolean
          permite_lancamento_revistas: boolean
          responsavel_chamada: string
          responsavel_dados_aula: string
          responsavel_pontuacao: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          descricao?: string | null
          faixa_etaria: string
          id?: string
          is_active?: boolean
          nome: string
          permite_lancamento_biblias?: boolean
          permite_lancamento_ofertas?: boolean
          permite_lancamento_revistas?: boolean
          responsavel_chamada?: string
          responsavel_dados_aula?: string
          responsavel_pontuacao?: string
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          descricao?: string | null
          faixa_etaria?: string
          id?: string
          is_active?: boolean
          nome?: string
          permite_lancamento_biblias?: boolean
          permite_lancamento_ofertas?: boolean
          permite_lancamento_revistas?: boolean
          responsavel_chamada?: string
          responsavel_dados_aula?: string
          responsavel_pontuacao?: string
          updated_at?: string
        }
        Relationships: []
      }
      ebd_user_roles: {
        Row: {
          church_id: string
          created_at: string | null
          granted_at: string | null
          granted_by: string | null
          id: string
          role: Database["public"]["Enums"]["ebd_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["ebd_role"]
          user_id: string
        }
        Update: {
          church_id?: string
          created_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["ebd_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_ebd_user_roles_church_id"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      embaixadoras: {
        Row: {
          codigo_unico: string
          created_at: string | null
          email: string
          id: string
          nome: string
          participante_id: string | null
          status: string | null
          tier_id: string | null
          total_comissao: number | null
          total_vendas: number | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          codigo_unico: string
          created_at?: string | null
          email: string
          id?: string
          nome: string
          participante_id?: string | null
          status?: string | null
          tier_id?: string | null
          total_comissao?: number | null
          total_vendas?: number | null
          whatsapp: string
        }
        Update: {
          codigo_unico?: string
          created_at?: string | null
          email?: string
          id?: string
          nome?: string
          participante_id?: string | null
          status?: string | null
          tier_id?: string | null
          total_comissao?: number | null
          total_vendas?: number | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "embaixadoras_participante_id_fkey"
            columns: ["participante_id"]
            isOneToOne: false
            referencedRelation: "sorteio_participantes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "embaixadoras_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "embaixadoras_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      embaixadoras_cliques: {
        Row: {
          canal_origem: string | null
          cep: string | null
          cidade: string | null
          created_at: string | null
          dispositivo: string | null
          embaixadora_id: string | null
          estado: string | null
          fuso_horario: string | null
          hora_clique: number | null
          id: string
          ip_hash: string | null
          largura_tela: number | null
          navegador: string | null
          operadora: string | null
          pais: string | null
          referrer: string | null
          sistema_operacional: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          canal_origem?: string | null
          cep?: string | null
          cidade?: string | null
          created_at?: string | null
          dispositivo?: string | null
          embaixadora_id?: string | null
          estado?: string | null
          fuso_horario?: string | null
          hora_clique?: number | null
          id?: string
          ip_hash?: string | null
          largura_tela?: number | null
          navegador?: string | null
          operadora?: string | null
          pais?: string | null
          referrer?: string | null
          sistema_operacional?: string | null
          user_agent?: string | null
        }
        Update: {
          canal_origem?: string | null
          cep?: string | null
          cidade?: string | null
          created_at?: string | null
          dispositivo?: string | null
          embaixadora_id?: string | null
          estado?: string | null
          fuso_horario?: string | null
          hora_clique?: number | null
          id?: string
          ip_hash?: string | null
          largura_tela?: number | null
          navegador?: string | null
          operadora?: string | null
          pais?: string | null
          referrer?: string | null
          sistema_operacional?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "embaixadoras_cliques_embaixadora_id_fkey"
            columns: ["embaixadora_id"]
            isOneToOne: false
            referencedRelation: "embaixadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      embaixadoras_tiers: {
        Row: {
          created_at: string | null
          id: string
          nome: string
          percentual_comissao: number
          volume_maximo: number | null
          volume_minimo: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          nome: string
          percentual_comissao: number
          volume_maximo?: number | null
          volume_minimo?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          nome?: string
          percentual_comissao?: number
          volume_maximo?: number | null
          volume_minimo?: number | null
        }
        Relationships: []
      }
      embaixadoras_vendas: {
        Row: {
          canal: string | null
          created_at: string | null
          embaixadora_id: string | null
          id: string
          pago_em: string | null
          pedido_id: string | null
          percentual_comissao: number
          status: string | null
          valor_comissao: number
          valor_venda: number
        }
        ComputedFields: never
        Insert: {
          canal?: string | null
          created_at?: string | null
          embaixadora_id?: string | null
          id?: string
          pago_em?: string | null
          pedido_id?: string | null
          percentual_comissao: number
          status?: string | null
          valor_comissao: number
          valor_venda: number
        }
        Update: {
          canal?: string | null
          created_at?: string | null
          embaixadora_id?: string | null
          id?: string
          pago_em?: string | null
          pedido_id?: string | null
          percentual_comissao?: number
          status?: string | null
          valor_comissao?: number
          valor_venda?: number
        }
        Relationships: [
          {
            foreignKeyName: "embaixadoras_vendas_embaixadora_id_fkey"
            columns: ["embaixadora_id"]
            isOneToOne: false
            referencedRelation: "embaixadoras"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          ativo: boolean
          banner_url: string | null
          campos_extra: NonNullable<Json>
          conteudo_liberado_ate: string | null
          conteudo_liberado_label: string | null
          conteudo_liberado_url: string | null
          cor_primaria: string | null
          created_at: string
          created_by: string | null
          data_fim: string | null
          data_inicio: string | null
          descricao: string | null
          id: string
          nome: string
          slug: string
          texto_botao_cta: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          banner_url?: string | null
          campos_extra?: NonNullable<Json>
          conteudo_liberado_ate?: string | null
          conteudo_liberado_label?: string | null
          conteudo_liberado_url?: string | null
          cor_primaria?: string | null
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          descricao?: string | null
          id?: string
          nome: string
          slug: string
          texto_botao_cta?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          banner_url?: string | null
          campos_extra?: NonNullable<Json>
          conteudo_liberado_ate?: string | null
          conteudo_liberado_label?: string | null
          conteudo_liberado_url?: string | null
          cor_primaria?: string | null
          created_at?: string
          created_by?: string | null
          data_fim?: string | null
          data_inicio?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          slug?: string
          texto_botao_cta?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      eventos_inscritos: {
        Row: {
          cidade: string | null
          created_at: string
          email: string | null
          evento_id: string
          id: string
          ip_hash: string | null
          nome: string
          referrer: string | null
          respostas_extra: NonNullable<Json>
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          created_at?: string
          email?: string | null
          evento_id: string
          id?: string
          ip_hash?: string | null
          nome: string
          referrer?: string | null
          respostas_extra?: NonNullable<Json>
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          whatsapp?: string | null
        }
        Update: {
          cidade?: string | null
          created_at?: string
          email?: string | null
          evento_id?: string
          id?: string
          ip_hash?: string | null
          nome?: string
          referrer?: string | null
          respostas_extra?: NonNullable<Json>
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eventos_inscritos_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos_page_views: {
        Row: {
          created_at: string
          evento_id: string
          id: string
          ip_hash: string | null
          referrer: string | null
          sessao_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento_id: string
          id?: string
          ip_hash?: string | null
          referrer?: string | null
          sessao_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          evento_id?: string
          id?: string
          ip_hash?: string | null
          referrer?: string | null
          sessao_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eventos_page_views_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_entries: {
        Row: {
          church_id: string
          created_at: string
          data: string
          descricao: string
          hora: string | null
          id: string
          membro_id: string | null
          membro_nome: string | null
          payment_account: string | null
          tipo: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          data: string
          descricao: string
          hora?: string | null
          id?: string
          membro_id?: string | null
          membro_nome?: string | null
          payment_account?: string | null
          tipo: string
          updated_at?: string
          valor?: number
        }
        Update: {
          church_id?: string
          created_at?: string
          data?: string
          descricao?: string
          hora?: string | null
          id?: string
          membro_id?: string | null
          membro_nome?: string | null
          payment_account?: string | null
          tipo?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "financial_entries_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_expenses: {
        Row: {
          categoria_main: string
          categoria_sub: string
          church_id: string
          created_at: string
          data: string
          descricao: string
          id: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria_main: string
          categoria_sub: string
          church_id: string
          created_at?: string
          data: string
          descricao: string
          id?: string
          updated_at?: string
          valor?: number
        }
        Update: {
          categoria_main?: string
          categoria_sub?: string
          church_id?: string
          created_at?: string
          data?: string
          descricao?: string
          id?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "financial_expenses_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      funil_posv_tracking: {
        Row: {
          cliente_id: string
          concluido: boolean
          created_at: string
          email_acesso: string | null
          fase_atual: number
          fase1_enviada_em: string | null
          fase1_link_clicado: boolean
          fase1_link_clicado_em: string | null
          fase2_enviada_em: string | null
          fase2_link_clicado: boolean
          fase2_link_clicado_em: string | null
          fase3a_enviada_em: string | null
          fase3b_enviada_em: string | null
          fase4a_enviada_em: string | null
          fase4b_enviada_em: string | null
          fase5_enviada_em: string | null
          id: string
          senha_temp: string | null
          ultima_mensagem_em: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          concluido?: boolean
          created_at?: string
          email_acesso?: string | null
          fase_atual?: number
          fase1_enviada_em?: string | null
          fase1_link_clicado?: boolean
          fase1_link_clicado_em?: string | null
          fase2_enviada_em?: string | null
          fase2_link_clicado?: boolean
          fase2_link_clicado_em?: string | null
          fase3a_enviada_em?: string | null
          fase3b_enviada_em?: string | null
          fase4a_enviada_em?: string | null
          fase4b_enviada_em?: string | null
          fase5_enviada_em?: string | null
          id?: string
          senha_temp?: string | null
          ultima_mensagem_em?: string | null
          updated_at?: string
        }
        Update: {
          cliente_id?: string
          concluido?: boolean
          created_at?: string
          email_acesso?: string | null
          fase_atual?: number
          fase1_enviada_em?: string | null
          fase1_link_clicado?: boolean
          fase1_link_clicado_em?: string | null
          fase2_enviada_em?: string | null
          fase2_link_clicado?: boolean
          fase2_link_clicado_em?: string | null
          fase3a_enviada_em?: string | null
          fase3b_enviada_em?: string | null
          fase4a_enviada_em?: string | null
          fase4b_enviada_em?: string | null
          fase5_enviada_em?: string | null
          id?: string
          senha_temp?: string | null
          ultima_mensagem_em?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "funil_posv_tracking_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: true
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      google_ads_conversion_logs: {
        Row: {
          aceitos: number
          canal: string
          enviados: number
          erros: NonNullable<Json>
          executed_at: string
          id: string
          period_end: string
          period_start: string
          raw_response: Json | null
          trigger: string
        }
        ComputedFields: never
        Insert: {
          aceitos?: number
          canal: string
          enviados?: number
          erros?: NonNullable<Json>
          executed_at?: string
          id?: string
          period_end: string
          period_start: string
          raw_response?: Json | null
          trigger: string
        }
        Update: {
          aceitos?: number
          canal?: string
          enviados?: number
          erros?: NonNullable<Json>
          executed_at?: string
          id?: string
          period_end?: string
          period_start?: string
          raw_response?: Json | null
          trigger?: string
        }
        Relationships: []
      }
      google_ads_invoices: {
        Row: {
          amount: number | null
          competencia_month: number
          competencia_year: number
          created_at: string | null
          created_by: string | null
          currency: string | null
          customer_id: string
          id: string
          invoice_number: string | null
          issue_date: string | null
          notes: string | null
          pdf_filename: string | null
          pdf_url: string | null
          status: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          competencia_month: number
          competencia_year: number
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_id: string
          id?: string
          invoice_number?: string | null
          issue_date?: string | null
          notes?: string | null
          pdf_filename?: string | null
          pdf_url?: string | null
          status?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          amount?: number | null
          competencia_month?: number
          competencia_year?: number
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_id?: string
          id?: string
          invoice_number?: string | null
          issue_date?: string | null
          notes?: string | null
          pdf_filename?: string | null
          pdf_url?: string | null
          status?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      google_ads_topups: {
        Row: {
          cost_center: string | null
          created_at: string | null
          customer_id: string
          id: string
          paid_marked_at: string | null
          paid_marked_by: string | null
          payment_proof_filename: string | null
          payment_proof_url: string | null
          pix_code: string | null
          pix_expires_at: string | null
          pix_qr_url: string | null
          provided_at: string | null
          provided_by: string | null
          request_note: string | null
          requested_amount: number
          requested_at: string | null
          requested_by: string
          status: string
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cost_center?: string | null
          created_at?: string | null
          customer_id: string
          id?: string
          paid_marked_at?: string | null
          paid_marked_by?: string | null
          payment_proof_filename?: string | null
          payment_proof_url?: string | null
          pix_code?: string | null
          pix_expires_at?: string | null
          pix_qr_url?: string | null
          provided_at?: string | null
          provided_by?: string | null
          request_note?: string | null
          requested_amount: number
          requested_at?: string | null
          requested_by: string
          status?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          cost_center?: string | null
          created_at?: string | null
          customer_id?: string
          id?: string
          paid_marked_at?: string | null
          paid_marked_by?: string | null
          payment_proof_filename?: string | null
          payment_proof_url?: string | null
          pix_code?: string | null
          pix_expires_at?: string | null
          pix_qr_url?: string | null
          provided_at?: string | null
          provided_by?: string | null
          request_note?: string | null
          requested_amount?: number
          requested_at?: string | null
          requested_by?: string
          status?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      implementacoes: {
        Row: {
          ativo: boolean
          audience_roles: string[] | null
          audience_type: string
          audience_user_ids: string[] | null
          categoria: string | null
          created_at: string | null
          criado_por: string | null
          data_publicacao: string
          descricao_completa: string | null
          descricao_curta: string
          id: string
          tipo: string
          titulo: string
          updated_at: string
          versao: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          audience_roles?: string[] | null
          audience_type?: string
          audience_user_ids?: string[] | null
          categoria?: string | null
          created_at?: string | null
          criado_por?: string | null
          data_publicacao: string
          descricao_completa?: string | null
          descricao_curta: string
          id?: string
          tipo?: string
          titulo: string
          updated_at?: string
          versao?: string | null
        }
        Update: {
          ativo?: boolean
          audience_roles?: string[] | null
          audience_type?: string
          audience_user_ids?: string[] | null
          categoria?: string | null
          created_at?: string | null
          criado_por?: string | null
          data_publicacao?: string
          descricao_completa?: string | null
          descricao_curta?: string
          id?: string
          tipo?: string
          titulo?: string
          updated_at?: string
          versao?: string | null
        }
        Relationships: []
      }
      implementacoes_attachments: {
        Row: {
          created_at: string
          id: string
          implementacao_id: string
          mime_type: string | null
          nome_arquivo: string
          storage_path: string
          tamanho_bytes: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          implementacao_id: string
          mime_type?: string | null
          nome_arquivo: string
          storage_path: string
          tamanho_bytes?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          implementacao_id?: string
          mime_type?: string | null
          nome_arquivo?: string
          storage_path?: string
          tamanho_bytes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "implementacoes_attachments_implementacao_id_fkey"
            columns: ["implementacao_id"]
            isOneToOne: false
            referencedRelation: "implementacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "implementacoes_attachments_implementacao_id_fkey"
            columns: ["implementacao_id"]
            isOneToOne: false
            referencedRelation: "v_implementacoes_for_user"
            referencedColumns: ["id"]
          },
        ]
      }
      implementacoes_reads: {
        Row: {
          id: string
          implementacao_id: string
          lido_em: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          implementacao_id: string
          lido_em?: string
          user_id: string
        }
        Update: {
          id?: string
          implementacao_id?: string
          lido_em?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "implementacoes_reads_implementacao_id_fkey"
            columns: ["implementacao_id"]
            isOneToOne: false
            referencedRelation: "implementacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "implementacoes_reads_implementacao_id_fkey"
            columns: ["implementacao_id"]
            isOneToOne: false
            referencedRelation: "v_implementacoes_for_user"
            referencedColumns: ["id"]
          },
        ]
      }
      lancamentos_contabeis: {
        Row: {
          church_id: string
          conta_credito: string
          conta_debito: string
          created_at: string
          data: string
          documento: string | null
          entry_id: string | null
          expense_id: string | null
          historico: string
          id: string
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          church_id: string
          conta_credito: string
          conta_debito: string
          created_at?: string
          data: string
          documento?: string | null
          entry_id?: string | null
          expense_id?: string | null
          historico: string
          id?: string
          updated_at?: string
          valor?: number
        }
        Update: {
          church_id?: string
          conta_credito?: string
          conta_debito?: string
          created_at?: string
          data?: string
          documento?: string | null
          entry_id?: string | null
          expense_id?: string | null
          historico?: string
          id?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "lancamentos_contabeis_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_contabeis_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "financial_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_contabeis_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "bills_to_pay"
            referencedColumns: ["id"]
          },
        ]
      }
      modulos: {
        Row: {
          created_at: string
          descricao: string | null
          id: string
          nome_modulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descricao?: string | null
          id?: string
          nome_modulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          id?: string
          nome_modulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      mp_connected_accounts: {
        Row: {
          access_token: string
          collector_id: string
          created_at: string
          expires_at: string | null
          id: string
          live_mode: boolean | null
          public_key: string | null
          refresh_token: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          collector_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          live_mode?: boolean | null
          public_key?: string | null
          refresh_token?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          collector_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          live_mode?: boolean | null
          public_key?: string | null
          refresh_token?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      plano_de_contas: {
        Row: {
          codigo_conta: string
          created_at: string
          grupo: string
          id: string
          natureza: string
          nome_conta: string
          tipo_conta: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo_conta: string
          created_at?: string
          grupo: string
          id?: string
          natureza: string
          nome_conta: string
          tipo_conta: string
          updated_at?: string
        }
        Update: {
          codigo_conta?: string
          created_at?: string
          grupo?: string
          id?: string
          natureza?: string
          nome_conta?: string
          tipo_conta?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          church_id: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          senha_padrao_usada: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          church_id?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          senha_padrao_usada?: boolean | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          church_id?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          senha_padrao_usada?: boolean | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      recurring_expenses: {
        Row: {
          amount: number
          category_main: string
          category_sub: string
          church_id: string
          created_at: string
          description: string
          due_day: number
          end_date: string | null
          frequency: string
          id: string
          is_active: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category_main: string
          category_sub: string
          church_id: string
          created_at?: string
          description: string
          due_day: number
          end_date?: string | null
          frequency?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          amount?: number
          category_main?: string
          category_sub?: string
          church_id?: string
          created_at?: string
          description?: string
          due_day?: number
          end_date?: string | null
          frequency?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recurring_expenses_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      resumo_diario_destinatarios: {
        Row: {
          ativo: boolean
          cargo: string | null
          created_at: string
          created_by: string | null
          id: string
          nome: string
          telefone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cargo?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          nome: string
          telefone: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cargo?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          nome?: string
          telefone?: string
          updated_at?: string
        }
        Relationships: []
      }
      resumo_diario_envios_log: {
        Row: {
          created_at: string
          data_ref: string
          destinatario_id: string | null
          disparado_por: string | null
          disparo_tipo: string
          erro_mensagem: string | null
          id: string
          payload_enviado: Json | null
          status: string
          telefone: string
          whatsapp_message_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_ref: string
          destinatario_id?: string | null
          disparado_por?: string | null
          disparo_tipo: string
          erro_mensagem?: string | null
          id?: string
          payload_enviado?: Json | null
          status: string
          telefone: string
          whatsapp_message_id?: string | null
        }
        Update: {
          created_at?: string
          data_ref?: string
          destinatario_id?: string | null
          disparado_por?: string | null
          disparo_tipo?: string
          erro_mensagem?: string | null
          id?: string
          payload_enviado?: Json | null
          status?: string
          telefone?: string
          whatsapp_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resumo_diario_envios_log_destinatario_id_fkey"
            columns: ["destinatario_id"]
            isOneToOne: false
            referencedRelation: "resumo_diario_destinatarios"
            referencedColumns: ["id"]
          },
        ]
      }
      retencao_campanhas: {
        Row: {
          concluida_em: string | null
          created_at: string
          enviadas: number
          erro: string | null
          excluir_recentes: boolean | null
          faixa: string
          falhas: number
          id: string
          iniciada_em: string
          iniciada_por: string | null
          limite: number | null
          status: string
          sucessos: number
          total_alvo: number
        }
        ComputedFields: never
        Insert: {
          concluida_em?: string | null
          created_at?: string
          enviadas?: number
          erro?: string | null
          excluir_recentes?: boolean | null
          faixa: string
          falhas?: number
          id?: string
          iniciada_em?: string
          iniciada_por?: string | null
          limite?: number | null
          status?: string
          sucessos?: number
          total_alvo?: number
        }
        Update: {
          concluida_em?: string | null
          created_at?: string
          enviadas?: number
          erro?: string | null
          excluir_recentes?: boolean | null
          faixa?: string
          falhas?: number
          id?: string
          iniciada_em?: string
          iniciada_por?: string | null
          limite?: number | null
          status?: string
          sucessos?: number
          total_alvo?: number
        }
        Relationships: []
      }
      retencao_disparos: {
        Row: {
          cliente_id: string
          created_at: string
          enviado_em: string
          enviado_por: string | null
          erro: string | null
          faixa: string
          id: string
          meta_message_id: string | null
          status: string
          telefone: string
          template_nome: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          enviado_em?: string
          enviado_por?: string | null
          erro?: string | null
          faixa: string
          id?: string
          meta_message_id?: string | null
          status: string
          telefone: string
          template_nome: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          enviado_em?: string
          enviado_por?: string | null
          erro?: string | null
          faixa?: string
          id?: string
          meta_message_id?: string | null
          status?: string
          telefone?: string
          template_nome?: string
        }
        Relationships: []
      }
      retencao_respostas: {
        Row: {
          auto_replied_em: string | null
          cliente_id: string | null
          created_at: string
          id: string
          licenca_concedida_em: string | null
          licenca_erro: string | null
          licenca_infografico_id: string | null
          licenca_revista_id: string | null
          mensagem_recebida: string | null
          telefone: string
          tipo: string
          wa_acesso_enviado_em: string | null
        }
        ComputedFields: never
        Insert: {
          auto_replied_em?: string | null
          cliente_id?: string | null
          created_at?: string
          id?: string
          licenca_concedida_em?: string | null
          licenca_erro?: string | null
          licenca_infografico_id?: string | null
          licenca_revista_id?: string | null
          mensagem_recebida?: string | null
          telefone: string
          tipo: string
          wa_acesso_enviado_em?: string | null
        }
        Update: {
          auto_replied_em?: string | null
          cliente_id?: string | null
          created_at?: string
          id?: string
          licenca_concedida_em?: string | null
          licenca_erro?: string | null
          licenca_infografico_id?: string | null
          licenca_revista_id?: string | null
          mensagem_recebida?: string | null
          telefone?: string
          tipo?: string
          wa_acesso_enviado_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "retencao_respostas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_acessos: {
        Row: {
          cliente_id: string
          created_at: string | null
          device_info: Json | null
          evento: string
          id: string
          licao_id: string | null
          revista_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string | null
          device_info?: Json | null
          evento: string
          id?: string
          licao_id?: string | null
          revista_id?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string | null
          device_info?: Json | null
          evento?: string
          id?: string
          licao_id?: string | null
          revista_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_acessos_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_acessos_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_acessos_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_acessos_bloqueados: {
        Row: {
          aluno_id: string
          created_at: string
          device_info_tentativa: Json | null
          device_token_tentativa: string | null
          id: string
          ip_address: string | null
        }
        ComputedFields: never
        Insert: {
          aluno_id: string
          created_at?: string
          device_info_tentativa?: Json | null
          device_token_tentativa?: string | null
          id?: string
          ip_address?: string | null
        }
        Update: {
          aluno_id?: string
          created_at?: string
          device_info_tentativa?: Json | null
          device_token_tentativa?: string | null
          id?: string
          ip_address?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_acessos_bloqueados_aluno_id_fkey"
            columns: ["aluno_id"]
            isOneToOne: false
            referencedRelation: "revista_licenca_alunos"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_acessos_geo: {
        Row: {
          cidade: string | null
          created_at: string | null
          estado: string | null
          fonte_localizacao: string | null
          id: string
          ip: string | null
          is_mobile: boolean | null
          latitude: number | null
          latitude_gps: number | null
          longitude: number | null
          longitude_gps: number | null
          pais: string | null
          precisao_gps: number | null
          revista_id: string | null
          screen_width: number | null
          user_agent: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          created_at?: string | null
          estado?: string | null
          fonte_localizacao?: string | null
          id?: string
          ip?: string | null
          is_mobile?: boolean | null
          latitude?: number | null
          latitude_gps?: number | null
          longitude?: number | null
          longitude_gps?: number | null
          pais?: string | null
          precisao_gps?: number | null
          revista_id?: string | null
          screen_width?: number | null
          user_agent?: string | null
          whatsapp?: string | null
        }
        Update: {
          cidade?: string | null
          created_at?: string | null
          estado?: string | null
          fonte_localizacao?: string | null
          id?: string
          ip?: string | null
          is_mobile?: boolean | null
          latitude?: number | null
          latitude_gps?: number | null
          longitude?: number | null
          longitude_gps?: number | null
          pais?: string | null
          precisao_gps?: number | null
          revista_id?: string | null
          screen_width?: number | null
          user_agent?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_acessos_geo_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_anotacoes_publico: {
        Row: {
          created_at: string | null
          id: string
          licao_id: string | null
          pagina: number
          revista_id: string | null
          texto: string
          updated_at: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          licao_id?: string | null
          pagina: number
          revista_id?: string | null
          texto: string
          updated_at?: string | null
          whatsapp: string
        }
        Update: {
          created_at?: string | null
          id?: string
          licao_id?: string | null
          pagina?: number
          revista_id?: string | null
          texto?: string
          updated_at?: string | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_anotacoes_publico_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_anotacoes_publico_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_assinaturas: {
        Row: {
          cliente_id: string
          created_at: string | null
          expira_em: string | null
          id: string
          inicio_em: string | null
          plano: string | null
          revista_id: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string | null
          expira_em?: string | null
          id?: string
          inicio_em?: string | null
          plano?: string | null
          revista_id: string
          status?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string | null
          expira_em?: string | null
          id?: string
          inicio_em?: string | null
          plano?: string | null
          revista_id?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_assinaturas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_assinaturas_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_licao_quiz: {
        Row: {
          created_at: string | null
          id: string
          licao_id: string
          perguntas: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          licao_id: string
          perguntas?: NonNullable<Json>
        }
        Update: {
          created_at?: string | null
          id?: string
          licao_id?: string
          perguntas?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "revista_licao_quiz_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: true
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_licao_quiz_respostas: {
        Row: {
          acertos: number | null
          created_at: string | null
          id: string
          pontos_ganhos: number | null
          quiz_id: string
          respostas: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acertos?: number | null
          created_at?: string | null
          id?: string
          pontos_ganhos?: number | null
          quiz_id: string
          respostas?: NonNullable<Json>
          user_id: string
        }
        Update: {
          acertos?: number | null
          created_at?: string | null
          id?: string
          pontos_ganhos?: number | null
          quiz_id?: string
          respostas?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_licao_quiz_respostas_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "revista_licao_quiz"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_licenca_alunos: {
        Row: {
          aluno_email: string | null
          aluno_nome: string
          aluno_telefone: string | null
          aluno_turma: string | null
          aprovado_em: string | null
          aprovado_por: string | null
          comprovante_enviado_em: string | null
          comprovante_url: string | null
          created_at: string
          device_autorizado_em: string | null
          device_info: Json | null
          device_token: string | null
          id: string
          licenca_id: string
          senha_provisoria: string | null
          status: string
          superintendente_id: string
          tipo_revista: string | null
          troca_dispositivo_solicitada: boolean
          troca_solicitada_em: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          aluno_email?: string | null
          aluno_nome: string
          aluno_telefone?: string | null
          aluno_turma?: string | null
          aprovado_em?: string | null
          aprovado_por?: string | null
          comprovante_enviado_em?: string | null
          comprovante_url?: string | null
          created_at?: string
          device_autorizado_em?: string | null
          device_info?: Json | null
          device_token?: string | null
          id?: string
          licenca_id: string
          senha_provisoria?: string | null
          status?: string
          superintendente_id: string
          tipo_revista?: string | null
          troca_dispositivo_solicitada?: boolean
          troca_solicitada_em?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          aluno_email?: string | null
          aluno_nome?: string
          aluno_telefone?: string | null
          aluno_turma?: string | null
          aprovado_em?: string | null
          aprovado_por?: string | null
          comprovante_enviado_em?: string | null
          comprovante_url?: string | null
          created_at?: string
          device_autorizado_em?: string | null
          device_info?: Json | null
          device_token?: string | null
          id?: string
          licenca_id?: string
          senha_provisoria?: string | null
          status?: string
          superintendente_id?: string
          tipo_revista?: string | null
          troca_dispositivo_solicitada?: boolean
          troca_solicitada_em?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_licenca_alunos_aprovado_por_fkey"
            columns: ["aprovado_por"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_licenca_alunos_licenca_id_fkey"
            columns: ["licenca_id"]
            isOneToOne: false
            referencedRelation: "revista_licencas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_licenca_alunos_superintendente_id_fkey"
            columns: ["superintendente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_licencas: {
        Row: {
          chave_pix: string | null
          codigo_pagamento: string | null
          created_at: string
          expira_em: string | null
          id: string
          inicio_em: string
          link_pagamento: string | null
          loja_order_id: string | null
          origem: string | null
          pacote_id: string | null
          plano: string
          qrcode_url: string | null
          quantidade_total: number
          quantidade_usada: number
          revista_aluno_id: string | null
          revista_id: string | null
          revista_professor_id: string | null
          status: string
          superintendente_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chave_pix?: string | null
          codigo_pagamento?: string | null
          created_at?: string
          expira_em?: string | null
          id?: string
          inicio_em?: string
          link_pagamento?: string | null
          loja_order_id?: string | null
          origem?: string | null
          pacote_id?: string | null
          plano?: string
          qrcode_url?: string | null
          quantidade_total?: number
          quantidade_usada?: number
          revista_aluno_id?: string | null
          revista_id?: string | null
          revista_professor_id?: string | null
          status?: string
          superintendente_id: string
          updated_at?: string
        }
        Update: {
          chave_pix?: string | null
          codigo_pagamento?: string | null
          created_at?: string
          expira_em?: string | null
          id?: string
          inicio_em?: string
          link_pagamento?: string | null
          loja_order_id?: string | null
          origem?: string | null
          pacote_id?: string | null
          plano?: string
          qrcode_url?: string | null
          quantidade_total?: number
          quantidade_usada?: number
          revista_aluno_id?: string | null
          revista_id?: string | null
          revista_professor_id?: string | null
          status?: string
          superintendente_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_licencas_pacote_id_fkey"
            columns: ["pacote_id"]
            isOneToOne: false
            referencedRelation: "revista_planos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_licencas_revista_aluno_id_fkey"
            columns: ["revista_aluno_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_licencas_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_licencas_revista_professor_id_fkey"
            columns: ["revista_professor_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_licencas_superintendente_id_fkey"
            columns: ["superintendente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_licencas_shopify: {
        Row: {
          ativo: boolean | null
          created_at: string | null
          email: string | null
          expira_em: string | null
          id: string
          nome_comprador: string | null
          origem: string | null
          primeiro_acesso_em: string | null
          revista_id: string | null
          shopify_order_id: string | null
          shopify_order_number: string | null
          ultimo_acesso_em: string | null
          updated_at: string | null
          versao_preferida: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          created_at?: string | null
          email?: string | null
          expira_em?: string | null
          id?: string
          nome_comprador?: string | null
          origem?: string | null
          primeiro_acesso_em?: string | null
          revista_id?: string | null
          shopify_order_id?: string | null
          shopify_order_number?: string | null
          ultimo_acesso_em?: string | null
          updated_at?: string | null
          versao_preferida?: string | null
          whatsapp: string
        }
        Update: {
          ativo?: boolean | null
          created_at?: string | null
          email?: string | null
          expira_em?: string | null
          id?: string
          nome_comprador?: string | null
          origem?: string | null
          primeiro_acesso_em?: string | null
          revista_id?: string | null
          shopify_order_id?: string | null
          shopify_order_number?: string | null
          ultimo_acesso_em?: string | null
          updated_at?: string | null
          versao_preferida?: string | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_licencas_shopify_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_licoes: {
        Row: {
          audio_gerado_em: string | null
          audio_modelo: string | null
          audio_url: string | null
          audio_voz: string | null
          created_at: string | null
          id: string
          numero: number
          paginas: string[] | null
          revista_id: string
          titulo: string | null
          transcricao_audio: string | null
          transcricao_gerada_em: string | null
        }
        ComputedFields: never
        Insert: {
          audio_gerado_em?: string | null
          audio_modelo?: string | null
          audio_url?: string | null
          audio_voz?: string | null
          created_at?: string | null
          id?: string
          numero: number
          paginas?: string[] | null
          revista_id: string
          titulo?: string | null
          transcricao_audio?: string | null
          transcricao_gerada_em?: string | null
        }
        Update: {
          audio_gerado_em?: string | null
          audio_modelo?: string | null
          audio_url?: string | null
          audio_voz?: string | null
          created_at?: string | null
          id?: string
          numero?: number
          paginas?: string[] | null
          revista_id?: string
          titulo?: string | null
          transcricao_audio?: string | null
          transcricao_gerada_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_licoes_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_otp: {
        Row: {
          codigo: string
          created_at: string | null
          expira_em: string
          id: string
          usado: boolean | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          codigo: string
          created_at?: string | null
          expira_em: string
          id?: string
          usado?: boolean | null
          whatsapp: string
        }
        Update: {
          codigo?: string
          created_at?: string | null
          expira_em?: string
          id?: string
          usado?: boolean | null
          whatsapp?: string
        }
        Relationships: []
      }
      revista_planos: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
          preco_anual: number
          preco_semestral: number
          preco_trimestral: number
          quantidade_licencas: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
          preco_anual?: number
          preco_semestral?: number
          preco_trimestral?: number
          quantidade_licencas: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
          preco_anual?: number
          preco_semestral?: number
          preco_trimestral?: number
          quantidade_licencas?: number
          updated_at?: string
        }
        Relationships: []
      }
      revista_progresso: {
        Row: {
          cliente_id: string
          concluida: boolean | null
          id: string
          licao_id: string
          pagina_atual: number | null
          tempo_leitura_segundos: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          concluida?: boolean | null
          id?: string
          licao_id: string
          pagina_atual?: number | null
          tempo_leitura_segundos?: number | null
          updated_at?: string | null
        }
        Update: {
          cliente_id?: string
          concluida?: boolean | null
          id?: string
          licao_id?: string
          pagina_atual?: number | null
          tempo_leitura_segundos?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revista_progresso_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_progresso_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_progresso_publico: {
        Row: {
          concluida: boolean | null
          id: string
          licao_id: string | null
          licao_numero: number | null
          licao_titulo: string | null
          pagina_atual: number | null
          revista_id: string | null
          updated_at: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          concluida?: boolean | null
          id?: string
          licao_id?: string | null
          licao_numero?: number | null
          licao_titulo?: string | null
          pagina_atual?: number | null
          revista_id?: string | null
          updated_at?: string | null
          whatsapp: string
        }
        Update: {
          concluida?: boolean | null
          id?: string
          licao_id?: string | null
          licao_numero?: number | null
          licao_titulo?: string | null
          pagina_atual?: number | null
          revista_id?: string | null
          updated_at?: string | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_progresso_publico_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_progresso_publico_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_quiz_respostas_publico: {
        Row: {
          acertos: number | null
          created_at: string | null
          id: string
          licao_id: string | null
          pontos_ganhos: number | null
          quiz_id: string | null
          respostas: NonNullable<Json>
          total_perguntas: number | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          acertos?: number | null
          created_at?: string | null
          id?: string
          licao_id?: string | null
          pontos_ganhos?: number | null
          quiz_id?: string | null
          respostas?: NonNullable<Json>
          total_perguntas?: number | null
          whatsapp: string
        }
        Update: {
          acertos?: number | null
          created_at?: string | null
          id?: string
          licao_id?: string | null
          pontos_ganhos?: number | null
          quiz_id?: string | null
          respostas?: NonNullable<Json>
          total_perguntas?: number | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_quiz_respostas_publico_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revista_quiz_respostas_publico_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "revista_licao_quiz"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_ranking_publico: {
        Row: {
          id: string
          nome_comprador: string | null
          revista_id: string | null
          total_pontos: number | null
          total_quizzes: number | null
          updated_at: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          nome_comprador?: string | null
          revista_id?: string | null
          total_pontos?: number | null
          total_quizzes?: number | null
          updated_at?: string | null
          whatsapp: string
        }
        Update: {
          id?: string
          nome_comprador?: string | null
          revista_id?: string | null
          total_pontos?: number | null
          total_quizzes?: number | null
          updated_at?: string | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "revista_ranking_publico_revista_id_fkey"
            columns: ["revista_id"]
            isOneToOne: false
            referencedRelation: "revistas_digitais"
            referencedColumns: ["id"]
          },
        ]
      }
      revista_referencias_pagina: {
        Row: {
          created_at: string | null
          id: string
          licao_id: string | null
          pagina: number
          referencias: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          licao_id?: string | null
          pagina: number
          referencias?: NonNullable<Json>
        }
        Update: {
          created_at?: string | null
          id?: string
          licao_id?: string | null
          pagina?: number
          referencias?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "revista_referencias_pagina_licao_id_fkey"
            columns: ["licao_id"]
            isOneToOne: false
            referencedRelation: "revista_licoes"
            referencedColumns: ["id"]
          },
        ]
      }
      revistas_digitais: {
        Row: {
          ano_publicacao: number | null
          ativo: boolean | null
          autor: string | null
          capa_url: string | null
          created_at: string | null
          descricao: string | null
          id: string
          leitura_continua: boolean
          pdf_storage_path: string | null
          pdf_url: string | null
          status_publicacao: string | null
          tipo: string
          tipo_conteudo: string
          titulo: string
          total_licoes: number | null
          trimestre: string | null
          video_celular_cg_digital: string | null
          video_celular_leitor: string | null
          video_desktop_cg_digital: string | null
          video_desktop_leitor: string | null
        }
        ComputedFields: never
        Insert: {
          ano_publicacao?: number | null
          ativo?: boolean | null
          autor?: string | null
          capa_url?: string | null
          created_at?: string | null
          descricao?: string | null
          id?: string
          leitura_continua?: boolean
          pdf_storage_path?: string | null
          pdf_url?: string | null
          status_publicacao?: string | null
          tipo?: string
          tipo_conteudo?: string
          titulo: string
          total_licoes?: number | null
          trimestre?: string | null
          video_celular_cg_digital?: string | null
          video_celular_leitor?: string | null
          video_desktop_cg_digital?: string | null
          video_desktop_leitor?: string | null
        }
        Update: {
          ano_publicacao?: number | null
          ativo?: boolean | null
          autor?: string | null
          capa_url?: string | null
          created_at?: string | null
          descricao?: string | null
          id?: string
          leitura_continua?: boolean
          pdf_storage_path?: string | null
          pdf_url?: string | null
          status_publicacao?: string | null
          tipo?: string
          tipo_conteudo?: string
          titulo?: string
          total_licoes?: number | null
          trimestre?: string | null
          video_celular_cg_digital?: string | null
          video_celular_leitor?: string | null
          video_desktop_cg_digital?: string | null
          video_desktop_leitor?: string | null
        }
        Relationships: []
      }
      royalties_affiliate_clicks: {
        Row: {
          affiliate_link_id: string
          clicked_at: string
          id: string
          ip_hash: string | null
          referrer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          affiliate_link_id: string
          clicked_at?: string
          id?: string
          ip_hash?: string | null
          referrer?: string | null
          user_agent?: string | null
        }
        Update: {
          affiliate_link_id?: string
          clicked_at?: string
          id?: string
          ip_hash?: string | null
          referrer?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "royalties_affiliate_clicks_affiliate_link_id_fkey"
            columns: ["affiliate_link_id"]
            isOneToOne: false
            referencedRelation: "royalties_affiliate_links"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_affiliate_links: {
        Row: {
          autor_id: string
          codigo_afiliado: string
          comissao_percentual: number
          created_at: string
          descricao_lp: string | null
          id: string
          is_active: boolean | null
          link_externo: string
          livro_id: string
          slug: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          codigo_afiliado: string
          comissao_percentual?: number
          created_at?: string
          descricao_lp?: string | null
          id?: string
          is_active?: boolean | null
          link_externo: string
          livro_id: string
          slug: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          autor_id?: string
          codigo_afiliado?: string
          comissao_percentual?: number
          created_at?: string
          descricao_lp?: string | null
          id?: string
          is_active?: boolean | null
          link_externo?: string
          livro_id?: string
          slug?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "royalties_affiliate_links_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "royalties_affiliate_links_livro_id_fkey"
            columns: ["livro_id"]
            isOneToOne: false
            referencedRelation: "royalties_livros"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_affiliate_sales: {
        Row: {
          affiliate_link_id: string
          created_at: string
          id: string
          quantidade: number
          shopify_order_id: string | null
          shopify_order_number: string | null
          status: string
          valor_comissao: number
          valor_venda: number
        }
        ComputedFields: never
        Insert: {
          affiliate_link_id: string
          created_at?: string
          id?: string
          quantidade?: number
          shopify_order_id?: string | null
          shopify_order_number?: string | null
          status?: string
          valor_comissao: number
          valor_venda: number
        }
        Update: {
          affiliate_link_id?: string
          created_at?: string
          id?: string
          quantidade?: number
          shopify_order_id?: string | null
          shopify_order_number?: string | null
          status?: string
          valor_comissao?: number
          valor_venda?: number
        }
        Relationships: [
          {
            foreignKeyName: "royalties_affiliate_sales_affiliate_link_id_fkey"
            columns: ["affiliate_link_id"]
            isOneToOne: false
            referencedRelation: "royalties_affiliate_links"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_audit_logs: {
        Row: {
          acao: string
          created_at: string
          dados_antigos: Json | null
          dados_novos: Json | null
          id: string
          registro_id: string | null
          tabela: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          created_at?: string
          dados_antigos?: Json | null
          dados_novos?: Json | null
          id?: string
          registro_id?: string | null
          tabela: string
          user_id?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          dados_antigos?: Json | null
          dados_novos?: Json | null
          id?: string
          registro_id?: string | null
          tabela?: string
          user_id?: string | null
        }
        Relationships: []
      }
      royalties_autores: {
        Row: {
          bio: string | null
          cpf_cnpj: string | null
          created_at: string
          dados_bancarios: Json | null
          desconto_livros_proprios: number | null
          email: string
          endereco: Json | null
          foto_url: string | null
          id: string
          is_active: boolean | null
          nome_completo: string
          telefone: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          dados_bancarios?: Json | null
          desconto_livros_proprios?: number | null
          email: string
          endereco?: Json | null
          foto_url?: string | null
          id?: string
          is_active?: boolean | null
          nome_completo: string
          telefone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bio?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          dados_bancarios?: Json | null
          desconto_livros_proprios?: number | null
          email?: string
          endereco?: Json | null
          foto_url?: string | null
          id?: string
          is_active?: boolean | null
          nome_completo?: string
          telefone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      royalties_comissoes: {
        Row: {
          created_at: string
          id: string
          livro_id: string
          percentual: number
          periodo_pagamento:
            | Database["public"]["Enums"]["royalties_periodo_pagamento"]
            | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          livro_id: string
          percentual?: number
          periodo_pagamento?:
            | Database["public"]["Enums"]["royalties_periodo_pagamento"]
            | null
        }
        Update: {
          created_at?: string
          id?: string
          livro_id?: string
          percentual?: number
          periodo_pagamento?:
            | Database["public"]["Enums"]["royalties_periodo_pagamento"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "royalties_comissoes_livro_id_fkey"
            columns: ["livro_id"]
            isOneToOne: true
            referencedRelation: "royalties_livros"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_contratos: {
        Row: {
          autor_id: string
          created_at: string
          data_inicio: string
          data_termino: string
          id: string
          is_active: boolean | null
          livro_id: string
          pdf_url: string | null
          termos_contrato: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          created_at?: string
          data_inicio: string
          data_termino: string
          id?: string
          is_active?: boolean | null
          livro_id: string
          pdf_url?: string | null
          termos_contrato?: string | null
          updated_at?: string
        }
        Update: {
          autor_id?: string
          created_at?: string
          data_inicio?: string
          data_termino?: string
          id?: string
          is_active?: boolean | null
          livro_id?: string
          pdf_url?: string | null
          termos_contrato?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "royalties_contratos_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "royalties_contratos_livro_id_fkey"
            columns: ["livro_id"]
            isOneToOne: false
            referencedRelation: "royalties_livros"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_descontos_categoria_autor: {
        Row: {
          autor_id: string
          categoria: string
          created_at: string
          id: string
          percentual_desconto: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          categoria: string
          created_at?: string
          id?: string
          percentual_desconto: number
          updated_at?: string
        }
        Update: {
          autor_id?: string
          categoria?: string
          created_at?: string
          id?: string
          percentual_desconto?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "royalties_descontos_categoria_autor_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_email_logs: {
        Row: {
          assunto: string
          autor_id: string | null
          created_at: string | null
          dados_enviados: Json | null
          destinatario: string
          erro: string | null
          id: string
          resend_email_id: string | null
          status: string | null
          template_id: string | null
          tipo_envio: string
        }
        ComputedFields: never
        Insert: {
          assunto: string
          autor_id?: string | null
          created_at?: string | null
          dados_enviados?: Json | null
          destinatario: string
          erro?: string | null
          id?: string
          resend_email_id?: string | null
          status?: string | null
          template_id?: string | null
          tipo_envio?: string
        }
        Update: {
          assunto?: string
          autor_id?: string | null
          created_at?: string | null
          dados_enviados?: Json | null
          destinatario?: string
          erro?: string | null
          id?: string
          resend_email_id?: string | null
          status?: string | null
          template_id?: string | null
          tipo_envio?: string
        }
        Relationships: [
          {
            foreignKeyName: "royalties_email_logs_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "royalties_email_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "royalties_email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_email_templates: {
        Row: {
          assunto: string
          codigo: string
          corpo_html: string
          created_at: string | null
          descricao: string | null
          id: string
          is_active: boolean | null
          nome: string
          updated_at: string | null
          variaveis: Json | null
        }
        ComputedFields: never
        Insert: {
          assunto: string
          codigo: string
          corpo_html: string
          created_at?: string | null
          descricao?: string | null
          id?: string
          is_active?: boolean | null
          nome: string
          updated_at?: string | null
          variaveis?: Json | null
        }
        Update: {
          assunto?: string
          codigo?: string
          corpo_html?: string
          created_at?: string | null
          descricao?: string | null
          id?: string
          is_active?: boolean | null
          nome?: string
          updated_at?: string | null
          variaveis?: Json | null
        }
        Relationships: []
      }
      royalties_livros: {
        Row: {
          autor_id: string
          bling_produto_id: number | null
          capa_url: string | null
          codigo_bling: string | null
          created_at: string
          descricao: string | null
          diferenciais: string[] | null
          especificacoes: Json | null
          id: string
          is_active: boolean | null
          preco_capa: number | null
          subtitulo: string | null
          titulo: string
          updated_at: string
          valor_capa: number
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          bling_produto_id?: number | null
          capa_url?: string | null
          codigo_bling?: string | null
          created_at?: string
          descricao?: string | null
          diferenciais?: string[] | null
          especificacoes?: Json | null
          id?: string
          is_active?: boolean | null
          preco_capa?: number | null
          subtitulo?: string | null
          titulo: string
          updated_at?: string
          valor_capa?: number
        }
        Update: {
          autor_id?: string
          bling_produto_id?: number | null
          capa_url?: string | null
          codigo_bling?: string | null
          created_at?: string
          descricao?: string | null
          diferenciais?: string[] | null
          especificacoes?: Json | null
          id?: string
          is_active?: boolean | null
          preco_capa?: number | null
          subtitulo?: string | null
          titulo?: string
          updated_at?: string
          valor_capa?: number
        }
        Relationships: [
          {
            foreignKeyName: "royalties_livros_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_pagamentos: {
        Row: {
          autor_id: string
          comprovante_url: string | null
          created_at: string
          data_efetivacao: string | null
          data_prevista: string
          id: string
          observacoes: string | null
          status:
            | Database["public"]["Enums"]["royalties_pagamento_status"]
            | null
          updated_at: string
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          comprovante_url?: string | null
          created_at?: string
          data_efetivacao?: string | null
          data_prevista: string
          id?: string
          observacoes?: string | null
          status?:
            | Database["public"]["Enums"]["royalties_pagamento_status"]
            | null
          updated_at?: string
          valor_total: number
        }
        Update: {
          autor_id?: string
          comprovante_url?: string | null
          created_at?: string
          data_efetivacao?: string | null
          data_prevista?: string
          id?: string
          observacoes?: string | null
          status?:
            | Database["public"]["Enums"]["royalties_pagamento_status"]
            | null
          updated_at?: string
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "royalties_pagamentos_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_resgates: {
        Row: {
          autor_id: string
          bling_order_id: string | null
          bling_order_number: string | null
          created_at: string
          data_solicitacao: string
          endereco_entrega: Json | null
          id: string
          itens: NonNullable<Json>
          observacoes: string | null
          status: string
          updated_at: string
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          bling_order_id?: string | null
          bling_order_number?: string | null
          created_at?: string
          data_solicitacao?: string
          endereco_entrega?: Json | null
          id?: string
          itens: NonNullable<Json>
          observacoes?: string | null
          status?: string
          updated_at?: string
          valor_total: number
        }
        Update: {
          autor_id?: string
          bling_order_id?: string | null
          bling_order_number?: string | null
          created_at?: string
          data_solicitacao?: string
          endereco_entrega?: Json | null
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          status?: string
          updated_at?: string
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "royalties_resgates_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "royalties_autores"
            referencedColumns: ["id"]
          },
        ]
      }
      royalties_vendas: {
        Row: {
          bling_order_id: number | null
          bling_order_number: string | null
          created_at: string
          data_venda: string
          id: string
          is_compra_autor: boolean | null
          livro_id: string
          nota_fiscal_numero: string | null
          nota_fiscal_url: string | null
          observacao: string | null
          pagamento_id: string | null
          quantidade: number
          valor_comissao_total: number
          valor_comissao_unitario: number
          valor_unitario: number
        }
        ComputedFields: never
        Insert: {
          bling_order_id?: number | null
          bling_order_number?: string | null
          created_at?: string
          data_venda?: string
          id?: string
          is_compra_autor?: boolean | null
          livro_id: string
          nota_fiscal_numero?: string | null
          nota_fiscal_url?: string | null
          observacao?: string | null
          pagamento_id?: string | null
          quantidade?: number
          valor_comissao_total: number
          valor_comissao_unitario: number
          valor_unitario: number
        }
        Update: {
          bling_order_id?: number | null
          bling_order_number?: string | null
          created_at?: string
          data_venda?: string
          id?: string
          is_compra_autor?: boolean | null
          livro_id?: string
          nota_fiscal_numero?: string | null
          nota_fiscal_url?: string | null
          observacao?: string | null
          pagamento_id?: string | null
          quantidade?: number
          valor_comissao_total?: number
          valor_comissao_unitario?: number
          valor_unitario?: number
        }
        Relationships: [
          {
            foreignKeyName: "royalties_vendas_livro_id_fkey"
            columns: ["livro_id"]
            isOneToOne: false
            referencedRelation: "royalties_livros"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "royalties_vendas_pagamento_id_fkey"
            columns: ["pagamento_id"]
            isOneToOne: false
            referencedRelation: "royalties_pagamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_produto_pesos: {
        Row: {
          bling_product_id: number | null
          peso_bruto_kg: number
          peso_liquido_kg: number
          sku: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bling_product_id?: number | null
          peso_bruto_kg?: number
          peso_liquido_kg?: number
          sku: string
          updated_at?: string
        }
        Update: {
          bling_product_id?: number | null
          peso_bruto_kg?: number
          peso_liquido_kg?: number
          sku?: string
          updated_at?: string
        }
        Relationships: []
      }
      sorteio_eventos: {
        Row: {
          ativo: boolean
          banner_url: string | null
          cor_primaria: string | null
          created_at: string
          data_fim: string | null
          data_inicio: string | null
          descricao: string | null
          id: string
          imagem_premio_url: string | null
          mostrar_campo_embaixadora: boolean
          nome: string
          premio_destaque: string | null
          slug: string | null
          subtitulo: string | null
          texto_botao_cta: string | null
          titulo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          banner_url?: string | null
          cor_primaria?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          descricao?: string | null
          id?: string
          imagem_premio_url?: string | null
          mostrar_campo_embaixadora?: boolean
          nome: string
          premio_destaque?: string | null
          slug?: string | null
          subtitulo?: string | null
          texto_botao_cta?: string | null
          titulo?: string | null
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          banner_url?: string | null
          cor_primaria?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          descricao?: string | null
          id?: string
          imagem_premio_url?: string | null
          mostrar_campo_embaixadora?: boolean
          nome?: string
          premio_destaque?: string | null
          slug?: string | null
          subtitulo?: string | null
          texto_botao_cta?: string | null
          titulo?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      sorteio_ganhadores: {
        Row: {
          confirmado_em: string | null
          created_at: string | null
          evento_id: string | null
          expira_em: string | null
          foto_url: string | null
          id: string
          participante_id: string | null
          premio_descricao: string | null
          recusou_foto: boolean | null
          sessao_id: string | null
          sorteado_em: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          confirmado_em?: string | null
          created_at?: string | null
          evento_id?: string | null
          expira_em?: string | null
          foto_url?: string | null
          id?: string
          participante_id?: string | null
          premio_descricao?: string | null
          recusou_foto?: boolean | null
          sessao_id?: string | null
          sorteado_em?: string | null
          status?: string | null
        }
        Update: {
          confirmado_em?: string | null
          created_at?: string | null
          evento_id?: string | null
          expira_em?: string | null
          foto_url?: string | null
          id?: string
          participante_id?: string | null
          premio_descricao?: string | null
          recusou_foto?: boolean | null
          sessao_id?: string | null
          sorteado_em?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sorteio_ganhadores_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "sorteio_eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sorteio_ganhadores_participante_id_fkey"
            columns: ["participante_id"]
            isOneToOne: false
            referencedRelation: "sorteio_participantes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sorteio_ganhadores_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "sorteio_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      sorteio_page_views: {
        Row: {
          created_at: string | null
          evento_id: string | null
          id: string
          ip_hash: string | null
          referrer: string | null
          sessao_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          evento_id?: string | null
          id?: string
          ip_hash?: string | null
          referrer?: string | null
          sessao_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          evento_id?: string | null
          id?: string
          ip_hash?: string | null
          referrer?: string | null
          sessao_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sorteio_page_views_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "sorteio_eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sorteio_page_views_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "sorteio_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      sorteio_participantes: {
        Row: {
          cidade: string | null
          created_at: string | null
          email: string
          evento_id: string | null
          id: string
          igreja: string | null
          nome: string
          quer_ser_embaixadora: boolean | null
          sessao_id: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          cidade?: string | null
          created_at?: string | null
          email: string
          evento_id?: string | null
          id?: string
          igreja?: string | null
          nome: string
          quer_ser_embaixadora?: boolean | null
          sessao_id?: string | null
          whatsapp: string
        }
        Update: {
          cidade?: string | null
          created_at?: string | null
          email?: string
          evento_id?: string | null
          id?: string
          igreja?: string | null
          nome?: string
          quer_ser_embaixadora?: boolean | null
          sessao_id?: string | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "sorteio_participantes_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "sorteio_eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sorteio_participantes_sessao_id_fkey"
            columns: ["sessao_id"]
            isOneToOne: false
            referencedRelation: "sorteio_sessoes"
            referencedColumns: ["id"]
          },
        ]
      }
      sorteio_sessoes: {
        Row: {
          ativo: boolean | null
          created_at: string | null
          data_fim: string
          data_inicio: string
          evento_id: string | null
          id: string
          intervalo_minutos: number
          nome: string
          premio_padrao: string | null
          slug: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean | null
          created_at?: string | null
          data_fim: string
          data_inicio: string
          evento_id?: string | null
          id?: string
          intervalo_minutos?: number
          nome: string
          premio_padrao?: string | null
          slug?: string | null
        }
        Update: {
          ativo?: boolean | null
          created_at?: string | null
          data_fim?: string
          data_inicio?: string
          evento_id?: string | null
          id?: string
          intervalo_minutos?: number
          nome?: string
          premio_padrao?: string | null
          slug?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sorteio_sessoes_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "sorteio_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_info_texts: {
        Row: {
          created_at: string
          id: string
          info_text: string
          stage_id: number
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          info_text: string
          stage_id: number
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          info_text?: string
          stage_id?: number
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      stripe_test_logs: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          fee_amount: number
          id: string
          net_amount: number
          payment_intent_id: string | null
          raw_payload: Json | null
          status: string
          stripe_event: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          description?: string | null
          fee_amount?: number
          id?: string
          net_amount?: number
          payment_intent_id?: string | null
          raw_payload?: Json | null
          status?: string
          stripe_event?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          fee_amount?: number
          id?: string
          net_amount?: number
          payment_intent_id?: string | null
          raw_payload?: Json | null
          status?: string
          stripe_event?: string | null
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      tutoriais: {
        Row: {
          categorias: string[] | null
          created_at: string
          descricao: string | null
          id: string
          link_video: string
          ordem: number | null
          titulo: string
          updated_at: string
          video_path: string | null
        }
        ComputedFields: never
        Insert: {
          categorias?: string[] | null
          created_at?: string
          descricao?: string | null
          id?: string
          link_video: string
          ordem?: number | null
          titulo: string
          updated_at?: string
          video_path?: string | null
        }
        Update: {
          categorias?: string[] | null
          created_at?: string
          descricao?: string | null
          id?: string
          link_video?: string
          ordem?: number | null
          titulo?: string
          updated_at?: string
          video_path?: string | null
        }
        Relationships: []
      }
      tutoriais_perfis: {
        Row: {
          created_at: string
          id: string
          perfil: Database["public"]["Enums"]["tutorial_perfil"]
          tutorial_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          perfil: Database["public"]["Enums"]["tutorial_perfil"]
          tutorial_id: string
        }
        Update: {
          created_at?: string
          id?: string
          perfil?: Database["public"]["Enums"]["tutorial_perfil"]
          tutorial_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutoriais_perfis_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutoriais"
            referencedColumns: ["id"]
          },
        ]
      }
      tutorial_visualizacoes: {
        Row: {
          assistido_em: string
          created_at: string
          id: string
          tutorial_id: string
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          assistido_em?: string
          created_at?: string
          id?: string
          tutorial_id: string
          vendedor_id: string
        }
        Update: {
          assistido_em?: string
          created_at?: string
          id?: string
          tutorial_id?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_visualizacoes_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutoriais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutorial_visualizacoes_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      variable_payments: {
        Row: {
          amount: number | null
          church_id: string
          created_at: string
          id: string
          status: string
          sub_task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          church_id: string
          created_at?: string
          id?: string
          status?: string
          sub_task_id: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          church_id?: string
          created_at?: string
          id?: string
          status?: string
          sub_task_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "variable_payments_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      vendas_balcao: {
        Row: {
          bling_order_id: number | null
          bling_synced_at: string | null
          cliente_cpf: string | null
          cliente_nome: string
          cliente_telefone: string | null
          created_at: string
          forma_pagamento: string
          id: string
          itens: NonNullable<Json>
          nfe_id: number | null
          nota_fiscal_chave: string | null
          nota_fiscal_numero: string | null
          nota_fiscal_url: string | null
          observacoes: string | null
          polo: string
          status: string
          status_nfe: string | null
          updated_at: string
          valor_desconto: number
          valor_subtotal: number
          valor_total: number
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          bling_order_id?: number | null
          bling_synced_at?: string | null
          cliente_cpf?: string | null
          cliente_nome: string
          cliente_telefone?: string | null
          created_at?: string
          forma_pagamento: string
          id?: string
          itens?: NonNullable<Json>
          nfe_id?: number | null
          nota_fiscal_chave?: string | null
          nota_fiscal_numero?: string | null
          nota_fiscal_url?: string | null
          observacoes?: string | null
          polo?: string
          status?: string
          status_nfe?: string | null
          updated_at?: string
          valor_desconto?: number
          valor_subtotal?: number
          valor_total?: number
          vendedor_id: string
        }
        Update: {
          bling_order_id?: number | null
          bling_synced_at?: string | null
          cliente_cpf?: string | null
          cliente_nome?: string
          cliente_telefone?: string | null
          created_at?: string
          forma_pagamento?: string
          id?: string
          itens?: NonNullable<Json>
          nfe_id?: number | null
          nota_fiscal_chave?: string | null
          nota_fiscal_numero?: string | null
          nota_fiscal_url?: string | null
          observacoes?: string | null
          polo?: string
          status?: string
          status_nfe?: string | null
          updated_at?: string
          valor_desconto?: number
          valor_subtotal?: number
          valor_total?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendas_balcao_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vendedor_orcamentos_frete: {
        Row: {
          cliente_id: string
          created_at: string
          desconto_percentual: number | null
          endereco_coleta: NonNullable<Json>
          endereco_entrega: NonNullable<Json>
          id: string
          itens: NonNullable<Json>
          observacoes: string | null
          peso_total_kg: number
          prazo_entrega: string | null
          proposta_id: string | null
          status: string
          transportadora_nome: string | null
          updated_at: string
          valor_com_desconto: number
          valor_frete: number | null
          valor_produtos: number
          vendedor_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          desconto_percentual?: number | null
          endereco_coleta: NonNullable<Json>
          endereco_entrega: NonNullable<Json>
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          peso_total_kg?: number
          prazo_entrega?: string | null
          proposta_id?: string | null
          status?: string
          transportadora_nome?: string | null
          updated_at?: string
          valor_com_desconto?: number
          valor_frete?: number | null
          valor_produtos?: number
          vendedor_id: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          desconto_percentual?: number | null
          endereco_coleta?: NonNullable<Json>
          endereco_entrega?: NonNullable<Json>
          id?: string
          itens?: NonNullable<Json>
          observacoes?: string | null
          peso_total_kg?: number
          prazo_entrega?: string | null
          proposta_id?: string | null
          status?: string
          transportadora_nome?: string | null
          updated_at?: string
          valor_com_desconto?: number
          valor_frete?: number | null
          valor_produtos?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendedor_orcamentos_frete_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_orcamentos_frete_proposta_id_fkey"
            columns: ["proposta_id"]
            isOneToOne: false
            referencedRelation: "vendedor_propostas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_orcamentos_frete_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vendedor_propostas: {
        Row: {
          bling_order_id: number | null
          bling_order_number: string | null
          bling_status: string | null
          bling_status_id: number | null
          bling_synced_at: string | null
          cep_origem_frete: string | null
          cliente_cnpj: string | null
          cliente_endereco: Json | null
          cliente_id: string | null
          cliente_nome: string
          comissao_aprovada: boolean | null
          confirmado_em: string | null
          created_at: string
          deposito_id: number | null
          deposito_nome: string | null
          desconto_percentual: number | null
          documento_invalido: boolean | null
          documento_invalido_motivo: string | null
          frete_definido_por: string | null
          frete_observacao: string | null
          frete_prazo_estimado: string | null
          frete_tipo: string | null
          frete_transportadora: string | null
          id: string
          itens: NonNullable<Json>
          link_danfe: string | null
          metodo_frete: string | null
          origem_venda: string | null
          payment_link: string | null
          pode_faturar: boolean | null
          prazo_faturamento_selecionado: string | null
          prazos_disponiveis: string[] | null
          proposta_grupo_id: string | null
          status: string
          token: string
          updated_at: string
          valor_frete: number | null
          valor_produtos: number
          valor_total: number
          vendedor_email: string | null
          vendedor_id: string | null
          vendedor_nome: string | null
        }
        ComputedFields: never
        Insert: {
          bling_order_id?: number | null
          bling_order_number?: string | null
          bling_status?: string | null
          bling_status_id?: number | null
          bling_synced_at?: string | null
          cep_origem_frete?: string | null
          cliente_cnpj?: string | null
          cliente_endereco?: Json | null
          cliente_id?: string | null
          cliente_nome: string
          comissao_aprovada?: boolean | null
          confirmado_em?: string | null
          created_at?: string
          deposito_id?: number | null
          deposito_nome?: string | null
          desconto_percentual?: number | null
          documento_invalido?: boolean | null
          documento_invalido_motivo?: string | null
          frete_definido_por?: string | null
          frete_observacao?: string | null
          frete_prazo_estimado?: string | null
          frete_tipo?: string | null
          frete_transportadora?: string | null
          id?: string
          itens?: NonNullable<Json>
          link_danfe?: string | null
          metodo_frete?: string | null
          origem_venda?: string | null
          payment_link?: string | null
          pode_faturar?: boolean | null
          prazo_faturamento_selecionado?: string | null
          prazos_disponiveis?: string[] | null
          proposta_grupo_id?: string | null
          status?: string
          token: string
          updated_at?: string
          valor_frete?: number | null
          valor_produtos?: number
          valor_total?: number
          vendedor_email?: string | null
          vendedor_id?: string | null
          vendedor_nome?: string | null
        }
        Update: {
          bling_order_id?: number | null
          bling_order_number?: string | null
          bling_status?: string | null
          bling_status_id?: number | null
          bling_synced_at?: string | null
          cep_origem_frete?: string | null
          cliente_cnpj?: string | null
          cliente_endereco?: Json | null
          cliente_id?: string | null
          cliente_nome?: string
          comissao_aprovada?: boolean | null
          confirmado_em?: string | null
          created_at?: string
          deposito_id?: number | null
          deposito_nome?: string | null
          desconto_percentual?: number | null
          documento_invalido?: boolean | null
          documento_invalido_motivo?: string | null
          frete_definido_por?: string | null
          frete_observacao?: string | null
          frete_prazo_estimado?: string | null
          frete_tipo?: string | null
          frete_transportadora?: string | null
          id?: string
          itens?: NonNullable<Json>
          link_danfe?: string | null
          metodo_frete?: string | null
          origem_venda?: string | null
          payment_link?: string | null
          pode_faturar?: boolean | null
          prazo_faturamento_selecionado?: string | null
          prazos_disponiveis?: string[] | null
          proposta_grupo_id?: string | null
          status?: string
          token?: string
          updated_at?: string
          valor_frete?: number | null
          valor_produtos?: number
          valor_total?: number
          vendedor_email?: string | null
          vendedor_id?: string | null
          vendedor_nome?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendedor_propostas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_propostas_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vendedor_propostas_audit: {
        Row: {
          action: string
          created_at: string | null
          id: string
          new_data: Json | null
          old_data: Json | null
          proposta_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          proposta_id: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          proposta_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      vendedor_propostas_parcelas: {
        Row: {
          bling_order_id: number | null
          bling_order_number: string | null
          cliente_id: string | null
          comissao_paga_em: string | null
          comissao_status: string | null
          created_at: string | null
          data_liberacao: string | null
          data_pagamento: string | null
          data_vencimento: string
          id: string
          link_danfe: string | null
          lote_pagamento_id: string | null
          metodo_pagamento: string | null
          mp_pedido_id: string | null
          nota_fiscal_numero: string | null
          numero_parcela: number
          origem: string | null
          proposta_id: string | null
          shopify_pedido_id: string | null
          status: string | null
          total_parcelas: number
          updated_at: string | null
          valor: number
          valor_comissao: number
          vendedor_email: string | null
          vendedor_id: string | null
        }
        ComputedFields: never
        Insert: {
          bling_order_id?: number | null
          bling_order_number?: string | null
          cliente_id?: string | null
          comissao_paga_em?: string | null
          comissao_status?: string | null
          created_at?: string | null
          data_liberacao?: string | null
          data_pagamento?: string | null
          data_vencimento: string
          id?: string
          link_danfe?: string | null
          lote_pagamento_id?: string | null
          metodo_pagamento?: string | null
          mp_pedido_id?: string | null
          nota_fiscal_numero?: string | null
          numero_parcela: number
          origem?: string | null
          proposta_id?: string | null
          shopify_pedido_id?: string | null
          status?: string | null
          total_parcelas: number
          updated_at?: string | null
          valor: number
          valor_comissao: number
          vendedor_email?: string | null
          vendedor_id?: string | null
        }
        Update: {
          bling_order_id?: number | null
          bling_order_number?: string | null
          cliente_id?: string | null
          comissao_paga_em?: string | null
          comissao_status?: string | null
          created_at?: string | null
          data_liberacao?: string | null
          data_pagamento?: string | null
          data_vencimento?: string
          id?: string
          link_danfe?: string | null
          lote_pagamento_id?: string | null
          metodo_pagamento?: string | null
          mp_pedido_id?: string | null
          nota_fiscal_numero?: string | null
          numero_parcela?: number
          origem?: string | null
          proposta_id?: string | null
          shopify_pedido_id?: string | null
          status?: string | null
          total_parcelas?: number
          updated_at?: string | null
          valor?: number
          valor_comissao?: number
          vendedor_email?: string | null
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_parcelas_lote_pagamento"
            columns: ["lote_pagamento_id"]
            isOneToOne: false
            referencedRelation: "comissao_lotes_pagamento"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_propostas_parcelas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_propostas_parcelas_mp_pedido_id_fkey"
            columns: ["mp_pedido_id"]
            isOneToOne: false
            referencedRelation: "ebd_shopify_pedidos_mercadopago"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_propostas_parcelas_proposta_id_fkey"
            columns: ["proposta_id"]
            isOneToOne: false
            referencedRelation: "vendedor_propostas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_propostas_parcelas_shopify_pedido_id_fkey"
            columns: ["shopify_pedido_id"]
            isOneToOne: false
            referencedRelation: "ebd_shopify_pedidos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendedor_propostas_parcelas_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      vendedores: {
        Row: {
          comissao_percentual: number
          created_at: string
          email: string
          email_bling: string | null
          foto_url: string | null
          gerente_id: string | null
          id: string
          is_gerente: boolean | null
          meta_mensal_valor: number
          nome: string
          polo: string | null
          status: string
          tipo_perfil: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comissao_percentual?: number
          created_at?: string
          email: string
          email_bling?: string | null
          foto_url?: string | null
          gerente_id?: string | null
          id?: string
          is_gerente?: boolean | null
          meta_mensal_valor?: number
          nome: string
          polo?: string | null
          status?: string
          tipo_perfil?: string
          updated_at?: string
        }
        Update: {
          comissao_percentual?: number
          created_at?: string
          email?: string
          email_bling?: string | null
          foto_url?: string | null
          gerente_id?: string | null
          id?: string
          is_gerente?: boolean | null
          meta_mensal_valor?: number
          nome?: string
          polo?: string | null
          status?: string
          tipo_perfil?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendedores_gerente_id_fkey"
            columns: ["gerente_id"]
            isOneToOne: false
            referencedRelation: "vendedores"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_campanha_destinatarios: {
        Row: {
          campanha_id: string
          cliente_id: string | null
          cliques_botoes: Json | null
          comprou: boolean | null
          created_at: string
          data_pedido: string | null
          email: string | null
          entregue_em: string | null
          enviado_em: string | null
          erro_codigo: string | null
          erro_mensagem: string | null
          falhou_em: string | null
          id: string
          lido_em: string | null
          meta_message_id: string | null
          nome: string | null
          produtos_pedido: string | null
          respondido_em: string | null
          status_envio: string
          telefone: string | null
          tipo_documento: string | null
          valor_compra: number | null
          valor_pedido: string | null
          visitou_link: boolean | null
        }
        ComputedFields: never
        Insert: {
          campanha_id: string
          cliente_id?: string | null
          cliques_botoes?: Json | null
          comprou?: boolean | null
          created_at?: string
          data_pedido?: string | null
          email?: string | null
          entregue_em?: string | null
          enviado_em?: string | null
          erro_codigo?: string | null
          erro_mensagem?: string | null
          falhou_em?: string | null
          id?: string
          lido_em?: string | null
          meta_message_id?: string | null
          nome?: string | null
          produtos_pedido?: string | null
          respondido_em?: string | null
          status_envio?: string
          telefone?: string | null
          tipo_documento?: string | null
          valor_compra?: number | null
          valor_pedido?: string | null
          visitou_link?: boolean | null
        }
        Update: {
          campanha_id?: string
          cliente_id?: string | null
          cliques_botoes?: Json | null
          comprou?: boolean | null
          created_at?: string
          data_pedido?: string | null
          email?: string | null
          entregue_em?: string | null
          enviado_em?: string | null
          erro_codigo?: string | null
          erro_mensagem?: string | null
          falhou_em?: string | null
          id?: string
          lido_em?: string | null
          meta_message_id?: string | null
          nome?: string | null
          produtos_pedido?: string | null
          respondido_em?: string | null
          status_envio?: string
          telefone?: string | null
          tipo_documento?: string | null
          valor_compra?: number | null
          valor_pedido?: string | null
          visitou_link?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_campanha_destinatarios_campanha_id_fkey"
            columns: ["campanha_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_campanhas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_campanha_destinatarios_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_campanhas: {
        Row: {
          agendada_para: string | null
          cabecalho_midia_url: string | null
          created_at: string
          created_by: string | null
          filtros_publico: Json | null
          filtros_publico_snapshot: Json | null
          finalizada_em: string | null
          id: string
          iniciada_em: string | null
          nome: string
          pausada_em: string | null
          publico_id: string | null
          status: string
          template_id: string | null
          template_variaveis: Json | null
          total_entregues: number
          total_enviados: number
          total_erros: number
          total_falhas: number
          total_lidos: number
          total_link_clicks: number | null
          total_page_views: number | null
          total_panel_accesses: number | null
          total_publico: number
          total_purchases: number | null
          total_respondidos: number
          total_revenue: number | null
          total_visitas_pagina: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agendada_para?: string | null
          cabecalho_midia_url?: string | null
          created_at?: string
          created_by?: string | null
          filtros_publico?: Json | null
          filtros_publico_snapshot?: Json | null
          finalizada_em?: string | null
          id?: string
          iniciada_em?: string | null
          nome: string
          pausada_em?: string | null
          publico_id?: string | null
          status?: string
          template_id?: string | null
          template_variaveis?: Json | null
          total_entregues?: number
          total_enviados?: number
          total_erros?: number
          total_falhas?: number
          total_lidos?: number
          total_link_clicks?: number | null
          total_page_views?: number | null
          total_panel_accesses?: number | null
          total_publico?: number
          total_purchases?: number | null
          total_respondidos?: number
          total_revenue?: number | null
          total_visitas_pagina?: number | null
          updated_at?: string
        }
        Update: {
          agendada_para?: string | null
          cabecalho_midia_url?: string | null
          created_at?: string
          created_by?: string | null
          filtros_publico?: Json | null
          filtros_publico_snapshot?: Json | null
          finalizada_em?: string | null
          id?: string
          iniciada_em?: string | null
          nome?: string
          pausada_em?: string | null
          publico_id?: string | null
          status?: string
          template_id?: string | null
          template_variaveis?: Json | null
          total_entregues?: number
          total_enviados?: number
          total_erros?: number
          total_falhas?: number
          total_lidos?: number
          total_link_clicks?: number | null
          total_page_views?: number | null
          total_panel_accesses?: number | null
          total_publico?: number
          total_purchases?: number | null
          total_respondidos?: number
          total_revenue?: number | null
          total_visitas_pagina?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_campanhas_publico_id_fkey"
            columns: ["publico_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_publicos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_campanhas_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_conversas: {
        Row: {
          audio_url: string | null
          cliente_id: string | null
          content: string
          created_at: string | null
          id: string
          imagem_url: string | null
          role: string
          telefone: string
          tool_used: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          cliente_id?: string | null
          content: string
          created_at?: string | null
          id?: string
          imagem_url?: string | null
          role: string
          telefone: string
          tool_used?: string | null
        }
        Update: {
          audio_url?: string | null
          cliente_id?: string | null
          content?: string
          created_at?: string | null
          id?: string
          imagem_url?: string | null
          role?: string
          telefone?: string
          tool_used?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_conversas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "ebd_clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_envio_locks: {
        Row: {
          created_at: string
          id: string
          shopify_order_id: string
          sku: string
          tipo_mensagem: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          shopify_order_id: string
          sku: string
          tipo_mensagem: string
        }
        Update: {
          created_at?: string
          id?: string
          shopify_order_id?: string
          sku?: string
          tipo_mensagem?: string
        }
        Relationships: []
      }
      whatsapp_mensagens: {
        Row: {
          created_at: string
          enviado_por: string | null
          erro_detalhes: string | null
          id: string
          imagem_url: string | null
          mensagem: string
          meta_message_id: string | null
          nome_destino: string | null
          payload_enviado: Json | null
          resposta_recebida: Json | null
          status: string
          telefone_destino: string
          tipo_mensagem: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enviado_por?: string | null
          erro_detalhes?: string | null
          id?: string
          imagem_url?: string | null
          mensagem: string
          meta_message_id?: string | null
          nome_destino?: string | null
          payload_enviado?: Json | null
          resposta_recebida?: Json | null
          status?: string
          telefone_destino: string
          tipo_mensagem: string
        }
        Update: {
          created_at?: string
          enviado_por?: string | null
          erro_detalhes?: string | null
          id?: string
          imagem_url?: string | null
          mensagem?: string
          meta_message_id?: string | null
          nome_destino?: string | null
          payload_enviado?: Json | null
          resposta_recebida?: Json | null
          status?: string
          telefone_destino?: string
          tipo_mensagem?: string
        }
        Relationships: []
      }
      whatsapp_optouts: {
        Row: {
          motivo: string | null
          opted_out_at: string
          opted_out_by: string | null
          opted_out_via: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          motivo?: string | null
          opted_out_at?: string
          opted_out_by?: string | null
          opted_out_via: string
          telefone: string
        }
        Update: {
          motivo?: string | null
          opted_out_at?: string
          opted_out_by?: string | null
          opted_out_via?: string
          telefone?: string
        }
        Relationships: []
      }
      whatsapp_publicos: {
        Row: {
          calculado_em: string | null
          created_at: string
          created_by: string
          descricao: string | null
          filtros: NonNullable<Json>
          id: string
          nome: string
          total_calculado: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calculado_em?: string | null
          created_at?: string
          created_by: string
          descricao?: string | null
          filtros: NonNullable<Json>
          id?: string
          nome: string
          total_calculado?: number | null
          updated_at?: string
        }
        Update: {
          calculado_em?: string | null
          created_at?: string
          created_by?: string
          descricao?: string | null
          filtros?: NonNullable<Json>
          id?: string
          nome?: string
          total_calculado?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_templates: {
        Row: {
          botao_url_destino: string | null
          botoes: Json | null
          cabecalho_media_id: string | null
          cabecalho_media_id_atualizado_em: string | null
          cabecalho_midia_url: string | null
          cabecalho_texto: string | null
          cabecalho_tipo: string | null
          categoria: string
          corpo: string
          created_at: string | null
          created_by: string | null
          id: string
          idioma: string
          meta_rejection_reason: string | null
          meta_template_id: string | null
          nome: string
          rodape: string | null
          status: string
          updated_at: string | null
          variaveis_usadas: string[] | null
        }
        ComputedFields: never
        Insert: {
          botao_url_destino?: string | null
          botoes?: Json | null
          cabecalho_media_id?: string | null
          cabecalho_media_id_atualizado_em?: string | null
          cabecalho_midia_url?: string | null
          cabecalho_texto?: string | null
          cabecalho_tipo?: string | null
          categoria?: string
          corpo: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          idioma?: string
          meta_rejection_reason?: string | null
          meta_template_id?: string | null
          nome: string
          rodape?: string | null
          status?: string
          updated_at?: string | null
          variaveis_usadas?: string[] | null
        }
        Update: {
          botao_url_destino?: string | null
          botoes?: Json | null
          cabecalho_media_id?: string | null
          cabecalho_media_id_atualizado_em?: string | null
          cabecalho_midia_url?: string | null
          cabecalho_texto?: string | null
          cabecalho_tipo?: string | null
          categoria?: string
          corpo?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          idioma?: string
          meta_rejection_reason?: string | null
          meta_template_id?: string | null
          nome?: string
          rodape?: string | null
          status?: string
          updated_at?: string | null
          variaveis_usadas?: string[] | null
        }
        Relationships: []
      }
      whatsapp_webhooks: {
        Row: {
          created_at: string
          evento: string
          id: string
          message_id: string | null
          payload: NonNullable<Json>
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evento: string
          id?: string
          message_id?: string | null
          payload: NonNullable<Json>
          telefone?: string | null
        }
        Update: {
          created_at?: string
          evento?: string
          id?: string
          message_id?: string | null
          payload?: NonNullable<Json>
          telefone?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      pedidos_cliente_360: {
        Row: {
          arquivado: boolean | null
          cliente_id: string | null
          data_pedido: string | null
          email: string | null
          origem: string | null
          pedido_id: string | null
          status_pagamento: string | null
          telefone: string | null
          valor_total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_implementacoes_for_user: {
        Row: {
          ativo: boolean | null
          audience_type: string | null
          categoria: string | null
          created_at: string | null
          criado_por: string | null
          data_publicacao: string | null
          descricao_completa: string | null
          descricao_curta: string | null
          id: string | null
          lida: boolean | null
          lido_em: string | null
          tipo: string | null
          titulo: string | null
          updated_at: string | null
          versao: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      whatsapp_contatos_360: {
        Row: {
          cliente_id: string | null
          dias_sem_comprar: number | null
          email: string | null
          is_advec: boolean | null
          is_ecommerce: boolean | null
          is_igreja_cnpj: boolean | null
          is_igreja_cpf: boolean | null
          is_licenciado_revista: boolean | null
          is_lojista: boolean | null
          is_pessoa_fisica: boolean | null
          is_representante: boolean | null
          is_revendedor: boolean | null
          nome: string | null
          telefone: string | null
          tem_optout: boolean | null
          total_pedidos: number | null
          ultima_compra_em: string | null
          ultima_compra_em_raw: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      acessos_revista_digital: {
        Args: { p_cliente_id?: string; p_email?: string; p_telefone?: string }
        Returns: Json
      }
      adicionar_pontos_aluno: {
        Args: { p_aluno_id: string; p_motivo?: string; p_pontos: number }
        Returns: number
      }
      bling_lock_acquire: {
        Args: { p_force?: boolean; p_key: string; p_ttl_seconds: number }
        Returns: Json
      }
      bling_lock_release: {
        Args: { p_key: string; p_result?: Json; p_status: string }
        Returns: undefined
      }
      buscar_catalogo_unificado: {
        Args: { p_max?: number; p_termo: string }
        Returns: Json
      }
      buscar_clientes_transferencia: {
        Args: { _termo: string }
        Returns: {
          cliente_id: string
          documento: string
          nome: string
          source: string
          vendedor_id: string
          vendedor_nome: string
        }[]
      }
      calcular_preco_para_cliente: {
        Args: { p_cliente_id: string; p_items: Json }
        Returns: Json
      }
      calculate_next_purchase_date: {
        Args: { start_date: string }
        Returns: string
      }
      can_manage_revistas: { Args: { _user_id: string }; Returns: boolean }
      can_view_implementacao: {
        Args: { _impl_id: string; _user_id: string }
        Returns: boolean
      }
      cliente_em_campanha_ativa: {
        Args: { p_cliente_id?: string; p_telefone: string }
        Returns: Json
      }
      confirmar_proposta_publica: {
        Args: { _dados: Json; _token: string }
        Returns: Json
      }
      contexto_inicial_cliente: { Args: { p_telefone: string }; Returns: Json }
      current_vendedor_id: { Args: Record<PropertyKey, never>; Returns: string }
      devolver_conversa_para_agente: {
        Args: { _conversa_id: string }
        Returns: Json
      }
      disparos_recebidos: {
        Args: { p_dias?: number; p_email?: string; p_telefone: string }
        Returns: Json
      }
      encaminhar_conversa_para_vendedor:
        | {
            Args: { _conversa_id: string; _vendedor_id: string }
            Returns: Json
          }
        | {
            Args: {
              _conversa_id?: string
              _telefone?: string
              _vendedor_id: string
            }
            Returns: Json
          }
      execute_readonly_query: { Args: { sql_query: string }; Returns: Json }
      get_auth_email: { Args: Record<PropertyKey, never>; Returns: string }
      get_autor_id_by_user: { Args: { _user_id: string }; Returns: string }
      get_campaign_link_by_token: { Args: { _token: string }; Returns: Json }
      get_cliente_by_documento: { Args: { _documento: string }; Returns: Json }
      get_co_professor_ids: { Args: { p_user_id: string }; Returns: string[] }
      get_dashboard_user_context: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_funil_stage_counts: {
        Args: { p_vendedor_id?: string }
        Returns: Json
      }
      get_funil_stage_list: {
        Args: { p_limit?: number; p_stage?: string; p_vendedor_id?: string }
        Returns: Json
      }
      get_igreja_publica: {
        Args: { _id: string }
        Returns: {
          id: string
          nome_igreja: string
          status_ativacao_ebd: boolean
          telefone: string
        }[]
      }
      get_licenca_by_codigo: {
        Args: { _codigo: string }
        Returns: {
          chave_pix: string
          codigo_pagamento: string
          id: string
          quantidade_total: number
          quantidade_usada: number
          revista_aluno_id: string
          revista_professor_id: string
          status: string
          superintendente_id: string
        }[]
      }
      get_pedidos_sem_itens: {
        Args: { p_limit?: number }
        Returns: {
          id: string
          shopify_order_id: number
        }[]
      }
      get_primeira_compra_funil_count: {
        Args: { p_vendedor_id?: string }
        Returns: number
      }
      get_primeira_compra_funil_list: {
        Args: { p_limit?: number; p_vendedor_id?: string }
        Returns: {
          created_at: string
          customer_email: string
          customer_name: string
          customer_phone: string
          id: string
          valor_total: number
          vendedor_id: string
        }[]
      }
      get_primeira_compra_funil_total: {
        Args: { p_vendedor_id?: string }
        Returns: Json
      }
      get_proposta_publica: { Args: { _token: string }; Returns: Json }
      get_publicos_revistas_por_mes: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_resumo_diario: { Args: { data_ref: string }; Returns: Json }
      get_resumo_diario_canal_pedidos: {
        Args: { canal: string; data_ref: string }
        Returns: Json
      }
      get_resumo_diario_publico: { Args: { data_ref: string }; Returns: Json }
      get_retencao_dashboard: {
        Args: { p_vendedor_id?: string }
        Returns: Json
      }
      get_sales_channel_totals: {
        Args: { p_end_date?: string; p_start_date?: string }
        Returns: Json
      }
      get_student_turma_id: { Args: { _user_id: string }; Returns: string }
      get_vendedor_id_by_email: { Args: { _email: string }; Returns: string }
      get_vendedor_public: { Args: { _vendedor_id: string }; Returns: Json }
      has_church_permission: {
        Args: {
          _church_id: string
          _permission: Database["public"]["Enums"]["church_permission"]
          _user_id: string
        }
        Returns: boolean
      }
      has_ebd_role: {
        Args: {
          _church_id: string
          _role: Database["public"]["Enums"]["ebd_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_royalties_access: { Args: { _user_id: string }; Returns: boolean }
      historico_compras_completo: {
        Args: {
          p_cliente_id?: string
          p_email?: string
          p_limite?: number
          p_telefone?: string
        }
        Returns: Json
      }
      identificar_pessoa_unificada: {
        Args: { p_documento?: string; p_email?: string; p_telefone?: string }
        Returns: Json
      }
      increment_comissao: {
        Args: { emb_id: string; valor: number }
        Returns: number
      }
      is_admin_geral: { Args: { _user_id: string }; Returns: boolean }
      is_ebd_member: { Args: { _user_id: string }; Returns: boolean }
      is_ebd_superintendent: {
        Args: { _church_id: string; _user_id: string }
        Returns: boolean
      }
      is_ebd_superintendente: { Args: { _user_id: string }; Returns: boolean }
      is_ebd_superintendente_for_church: {
        Args: { _church_id: string; _user_id: string }
        Returns: boolean
      }
      is_financeiro_or_admin: { Args: { _user_id: string }; Returns: boolean }
      is_marketing_staff: { Args: { _user_id: string }; Returns: boolean }
      is_royalties_autor: { Args: { _user_id: string }; Returns: boolean }
      is_sorteio_staff: { Args: { _user_id: string }; Returns: boolean }
      is_vendedor: { Args: { _user_email: string }; Returns: boolean }
      listar_vendedores_transferencia: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          nome: string
        }[]
      }
      normalizar_telefone_whatsapp: { Args: { input: string }; Returns: string }
      normalizar_termo_busca: { Args: { termo: string }; Returns: string }
      owns_revista_progresso: {
        Args: { _cliente_id: string }
        Returns: boolean
      }
      recalcular_royalties_pendentes: {
        Args: Record<PropertyKey, never>
        Returns: {
          total_antes: number
          total_depois: number
          vendas_atualizadas: number
        }[]
      }
      transfer_cliente_vendedor: {
        Args: { _cliente_id: string; _source: string; _vendedor_id: string }
        Returns: undefined
      }
      variantes_telefone: { Args: { p_telefone: string }; Returns: string[] }
      whatsapp_campanha_materializar: {
        Args: { p_campanha_id: string }
        Returns: number
      }
      whatsapp_dentro_quiet_hours: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      whatsapp_publico_contar: { Args: { filtros: Json }; Returns: number }
      whatsapp_publico_materializar: {
        Args: { filtros: Json; limite?: number }
        Returns: {
          cliente_id: string
          email: string
          nome: string
          telefone: string
        }[]
      }
      whatsapp_publico_recalcular: {
        Args: { publico_id: string }
        Returns: number
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "client"
        | "tesoureiro"
        | "secretario"
        | "gerente_ebd"
        | "financeiro"
        | "representante"
        | "autor"
        | "gerente_royalties"
        | "gerente_sorteio"
        | "superadmin"
        | "transferir_clientes"
      church_permission:
        | "view_financial"
        | "edit_financial"
        | "approve_expenses"
        | "manage_members"
        | "view_reports"
        | "edit_church_info"
      desafio_equipe_nome: "EQUIPE_A" | "EQUIPE_B"
      desafio_pergunta_tipo: "DESBLOQUEIO" | "CHARADA"
      desafio_status: "CONFIGURANDO" | "PRONTO" | "EM_ANDAMENTO" | "FINALIZADO"
      desafio_tipo_publico: "PROFESSORES" | "ALUNOS"
      ebd_role: "professor" | "superintendente"
      royalties_pagamento_status: "pendente" | "pago" | "cancelado"
      royalties_periodo_pagamento: "1_mes" | "3_meses" | "6_meses" | "1_ano"
      tutorial_perfil:
        | "VENDEDORES"
        | "GERENTES"
        | "FINANCEIRO"
        | "PROFESSORES"
        | "ALUNOS"
        | "SUPERINTENDENTES"
        | "ADMINISTRADOR_GERAL"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "client",
        "tesoureiro",
        "secretario",
        "gerente_ebd",
        "financeiro",
        "representante",
        "autor",
        "gerente_royalties",
        "gerente_sorteio",
        "superadmin",
        "transferir_clientes",
      ],
      church_permission: [
        "view_financial",
        "edit_financial",
        "approve_expenses",
        "manage_members",
        "view_reports",
        "edit_church_info",
      ],
      desafio_equipe_nome: ["EQUIPE_A", "EQUIPE_B"],
      desafio_pergunta_tipo: ["DESBLOQUEIO", "CHARADA"],
      desafio_status: ["CONFIGURANDO", "PRONTO", "EM_ANDAMENTO", "FINALIZADO"],
      desafio_tipo_publico: ["PROFESSORES", "ALUNOS"],
      ebd_role: ["professor", "superintendente"],
      royalties_pagamento_status: ["pendente", "pago", "cancelado"],
      royalties_periodo_pagamento: ["1_mes", "3_meses", "6_meses", "1_ano"],
      tutorial_perfil: [
        "VENDEDORES",
        "GERENTES",
        "FINANCEIRO",
        "PROFESSORES",
        "ALUNOS",
        "SUPERINTENDENTES",
        "ADMINISTRADOR_GERAL",
      ],
    },
  },
} as const
