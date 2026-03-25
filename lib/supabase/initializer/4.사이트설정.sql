-- ============================================
-- 4. 사이트 설정 (후기, 파트너사)
-- ============================================

-- 고객 후기
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  content_en TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active testimonials"
  ON testimonials FOR SELECT
  USING (is_active = true);

CREATE POLICY "Service role can do everything on testimonials"
  ON testimonials FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- 파트너사
CREATE TABLE IF NOT EXISTS partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT NOT NULL DEFAULT '',
  website_url TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE partners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active partners"
  ON partners FOR SELECT
  USING (is_active = true);

CREATE POLICY "Service role can do everything on partners"
  ON partners FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- ============================================
-- 샘플 데이터: 후기 4개 + 파트너 5개
-- ============================================

INSERT INTO testimonials (name, company, role, content, content_en, avatar_url, display_order) VALUES
(
  '정현우',
  '현대자동차',
  'AI혁신팀 팀장',
  '아키엠의 기업교육 덕분에 비개발 직군 직원들도 AI를 이해하고 업무에 활용하게 되었습니다. 특히 프롬프트 엔지니어링 교육이 실무에 바로 적용 가능해서 매우 만족스러웠습니다.',
  'Thanks to ARKIM''s corporate training, even our non-technical staff now understand and utilize AI in their work. The prompt engineering course was especially satisfying as it could be applied immediately.',
  '/images/testimonials/jung.jpg',
  1
),
(
  '김서영',
  '카카오',
  '데이터사이언스팀 리드',
  'LLM 응용 개발 과정의 퀄리티가 정말 높았습니다. 실제 프로덕션 환경에서의 노하우를 공유해주셔서, 교육 직후 바로 RAG 시스템을 구축할 수 있었습니다.',
  'The LLM application development course was exceptionally high quality. The instructors shared real production environment know-how, allowing us to build a RAG system right after training.',
  '/images/testimonials/kim.jpg',
  2
),
(
  '박진수',
  '스타트업 파운더',
  'CEO',
  '개인 교육으로 생성형 AI 마스터클래스를 수강했는데, 스타트업 운영에 AI를 어떻게 활용할 수 있는지 구체적으로 배울 수 있었습니다. 비용 대비 효과가 뛰어납니다.',
  'I took the Generative AI Masterclass individually, and it taught me specifically how to leverage AI in running a startup. Excellent value for the investment.',
  '/images/testimonials/park.jpg',
  3
),
(
  '이수진',
  'KB국민은행',
  '디지털전략부 부장',
  'AI 트랜스포메이션 프로그램을 통해 전사적 AI 역량을 체계적으로 끌어올릴 수 있었습니다. 경영진 워크숍부터 실무 교육까지 일관된 방향성으로 진행되어 효과적이었습니다.',
  'The AI Transformation Program systematically elevated our company-wide AI capabilities. It was effective because everything from executive workshops to hands-on training maintained a consistent direction.',
  '/images/testimonials/lee.jpg',
  4
);

INSERT INTO partners (name, logo_url, website_url, display_order) VALUES
('삼성전자', '/images/partners/samsung.svg', 'https://www.samsung.com', 1),
('현대자동차', '/images/partners/hyundai.svg', 'https://www.hyundai.com', 2),
('KB국민은행', '/images/partners/kb.svg', 'https://www.kbstar.com', 3),
('SK텔레콤', '/images/partners/skt.svg', 'https://www.sktelecom.com', 4),
('카카오', '/images/partners/kakao.svg', 'https://www.kakaocorp.com', 5);
