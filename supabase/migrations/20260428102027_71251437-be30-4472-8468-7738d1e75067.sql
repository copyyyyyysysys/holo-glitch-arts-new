
-- ABOUT CONTENT
CREATE TABLE public.about_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  locale TEXT NOT NULL DEFAULT 'br',
  kicker TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  highlight TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  secondary TEXT NOT NULL DEFAULT '',
  video_url TEXT,
  thumbnail_url TEXT,
  tools TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.about_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "About is publicly readable"
  ON public.about_content FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated can insert about"
  ON public.about_content FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update about"
  ON public.about_content FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can delete about"
  ON public.about_content FOR DELETE
  TO authenticated
  USING (true);

-- PROFILE STATS
CREATE TABLE public.profile_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,
  label_en TEXT,
  value NUMERIC NOT NULL DEFAULT 0,
  suffix TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profile_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Stats are publicly readable"
  ON public.profile_stats FOR SELECT
  USING (true);

CREATE POLICY "Authenticated can insert stats"
  ON public.profile_stats FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated can update stats"
  ON public.profile_stats FOR UPDATE
  TO authenticated USING (true);

CREATE POLICY "Authenticated can delete stats"
  ON public.profile_stats FOR DELETE
  TO authenticated USING (true);

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TRIGGER about_set_updated
  BEFORE UPDATE ON public.about_content
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TRIGGER stats_set_updated
  BEFORE UPDATE ON public.profile_stats
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();
