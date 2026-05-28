
-- community_items
CREATE TABLE public.community_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  badge TEXT,
  cta1_label TEXT,
  cta1_url TEXT,
  cta2_label TEXT,
  cta2_url TEXT,
  highlights TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.community_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Community is publicly readable"
  ON public.community_items FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins insert community"
  ON public.community_items FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins update community"
  ON public.community_items FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins delete community"
  ON public.community_items FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER community_items_updated_at
  BEFORE UPDATE ON public.community_items
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- site_settings (key/value)
CREATE TABLE public.site_settings (
  key TEXT NOT NULL PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Settings publicly readable"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins insert settings"
  ON public.site_settings FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins update settings"
  ON public.site_settings FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins delete settings"
  ON public.site_settings FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- Seed
INSERT INTO public.site_settings (key, value) VALUES
  ('logo_url', ''),
  ('discord_url', 'https://discord.gg/basestudio'),
  ('contact_bg_url', ''),
  ('contact_email', 'contato@basestudio.xyz'),
  ('social_instagram', 'https://instagram.com/'),
  ('social_twitter', 'https://x.com/'),
  ('social_tiktok', 'https://tiktok.com/'),
  ('social_discord', 'https://discord.gg/basestudio')
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.community_items (title, description, image_url, badge, cta1_label, cta1_url, cta2_label, cta2_url, highlights, display_order)
VALUES (
  'Collectors Pack',
  'Lançamento do meu pack de edição. Mais de 40GB de arquivos para elevar o nível da sua edição e transformar sua identidade visual. Acesso vitalício e atualizações futuras grátis.',
  '',
  '+40GB FILES',
  'Adquirir agora',
  'https://basestudio.xyz/pack',
  'Entrar no Discord',
  'https://discord.gg/basestudio',
  ARRAY['Acesso vitalício','Atualizações grátis','Comunidade exclusiva'],
  0
);
