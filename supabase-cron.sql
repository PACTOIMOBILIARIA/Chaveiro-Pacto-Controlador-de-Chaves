-- Execute este arquivo depois de ativar Integrations > Cron no Supabase.
-- A tarefa roda a cada 10 minutos e apaga somente devolucoes com mais de 24 horas.

select cron.schedule(
  'chaveiro-pacto-limpar-devolvidas',
  '*/10 * * * *',
  $$select public.cleanup_returned_key_movements();$$
);

