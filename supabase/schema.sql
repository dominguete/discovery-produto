-- Discovery Map — execute no SQL Editor do Supabase

CREATE TABLE sectors (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  priority TEXT DEFAULT 'media',
  status TEXT DEFAULT 'nao-iniciado',
  color TEXT DEFAULT '#6B7280',
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE questions (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  sector_id TEXT REFERENCES sectors(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE answers (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  question_id TEXT UNIQUE REFERENCES questions(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE clarity_points (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  sector_id TEXT REFERENCES sectors(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  resolved BOOLEAN DEFAULT FALSE,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE discoveries (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  sector_id TEXT REFERENCES sectors(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  tipo TEXT DEFAULT 'dado',
  impacto TEXT DEFAULT 'medio',
  source TEXT DEFAULT 'manual',
  answer_id TEXT REFERENCES answers(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE sectors ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE clarity_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE discoveries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_access" ON sectors FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_access" ON questions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_access" ON answers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_access" ON clarity_points FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_access" ON discoveries FOR ALL USING (true) WITH CHECK (true);
