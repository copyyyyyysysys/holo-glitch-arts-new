
-- Replace community items with the two real communities
DELETE FROM public.community_items;

INSERT INTO public.community_items
(title, description, badge, cta1_label, cta1_url, cta2_label, cta2_url, highlights, display_order, is_active)
VALUES
(
  'Entre para as Comunidades',
  'Aqui é onde eu ensino edição, compartilho conteúdo exclusivo e você também pode ver feedbacks reais antes de fechar um projeto comigo.',
  'COMUNIDADE',
  'ENTRAR NA COMUNIDADE',
  'https://discord.gg/editor',
  'COMUNIDADE DE ARTES',
  'https://discord.gg/artes',
  ARRAY['Aulas e dicas de edição','Feedbacks reais','Networking','Suporte direto'],
  0,
  true
);

-- Set the contact background to the uploaded GIF and Discord url default
INSERT INTO public.site_settings (key, value) VALUES ('contact_bg_url', '/contact-bg.gif')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

INSERT INTO public.site_settings (key, value) VALUES ('discord_url', 'https://discord.gg/editor')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();
