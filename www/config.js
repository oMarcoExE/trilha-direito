/* Configuração pública da sincronização (Supabase).
   A URL e a chave "publishable" são públicas por desenho: quem protege os dados é a regra de
   segurança (RLS) criada em supabase/schema.sql. Nunca coloque aqui a chave "secret" ou "service_role".
   Os workflows do GitHub só sobrescrevem este arquivo se as variáveis SUPABASE_URL e
   SUPABASE_ANON_KEY existirem no repositório. */
window.TRILHA_CONFIG = {
  SUPABASE_URL: "https://dpbrisbdigkmmbowbnnf.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Wnvy1UMOpC1JP8TsiC-2Fg_vDJAzIDv"
};
