-- Mantém os campos legados e migra anexos existentes para uma lista extensível.
alter table public.pautas add column if not exists anexos jsonb not null default '[]'::jsonb;
update public.pautas
set anexos = jsonb_build_array(jsonb_build_object(
  'driveId', anexo_drive_id, 'url', anexo_url, 'nome', anexo_nome
))
where anexo_drive_id is not null and anexos = '[]'::jsonb;
