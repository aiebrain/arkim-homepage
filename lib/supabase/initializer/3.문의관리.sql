-- ============================================
-- 3. 문의 관리 테이블
-- ============================================

CREATE TYPE inquiry_type AS ENUM ('corporate', 'individual', 'consulting', 'general');

CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type inquiry_type NOT NULL DEFAULT 'general',
  company_name TEXT,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  position TEXT,
  employee_count TEXT,
  preferred_date TEXT,
  course_interest TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  is_responded BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 익명 사용자는 문의를 생성만 가능
CREATE POLICY "Anyone can insert inquiries"
  ON inquiries FOR INSERT
  WITH CHECK (true);

-- service_role은 모든 작업 가능
CREATE POLICY "Service role can do everything on inquiries"
  ON inquiries FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');
