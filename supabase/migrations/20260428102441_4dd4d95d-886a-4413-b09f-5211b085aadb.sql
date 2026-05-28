
DROP POLICY "Videos bucket public read" ON storage.objects;
-- Acesso aos arquivos continua via URL pública (Supabase Storage CDN público).
-- Não criamos policy SELECT para evitar listagem.
