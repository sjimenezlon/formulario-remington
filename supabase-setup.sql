-- Ejecutar este SQL en el SQL Editor de Supabase
CREATE TABLE IF NOT EXISTS submissions (
  id BIGSERIAL PRIMARY KEY,
  form_data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar acceso público para insertar y leer (ajustar según necesidad)
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert" ON submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public read" ON submissions
  FOR SELECT USING (true);
