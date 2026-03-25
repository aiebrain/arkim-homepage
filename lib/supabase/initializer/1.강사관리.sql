-- ============================================
-- 1. 강사 관리 테이블
-- ============================================

CREATE TABLE IF NOT EXISTS instructors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  title TEXT NOT NULL,
  title_en TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  bio_en TEXT NOT NULL DEFAULT '',
  profile_image_url TEXT NOT NULL DEFAULT '',
  specialties TEXT[] NOT NULL DEFAULT '{}',
  career_highlights JSONB NOT NULL DEFAULT '[]',
  certifications TEXT[] NOT NULL DEFAULT '{}',
  social_links JSONB NOT NULL DEFAULT '{}',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS 활성화
ALTER TABLE instructors ENABLE ROW LEVEL SECURITY;

-- 누구나 활성 강사 조회 가능
CREATE POLICY "Anyone can view active instructors"
  ON instructors FOR SELECT
  USING (is_active = true);

-- service_role은 모든 작업 가능
CREATE POLICY "Service role can do everything on instructors"
  ON instructors FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- ============================================
-- 실제 강사 데이터: 3명의 AI 교육 전문 강사
-- ============================================

INSERT INTO instructors (slug, name, name_en, title, title_en, bio, bio_en, profile_image_url, specialties, career_highlights, certifications, social_links, display_order) VALUES
(
  'sangsangryuk-daejang',
  '상상력대장',
  'Sangsangryuk Daejang',
  'ChatGPT 전문 강사',
  'ChatGPT Specialist Instructor',
  'ChatGPT 활용 교육 전문가로, "ChatGPT의 활용도는 사용자의 상상력에 달려있다"는 철학으로 교육합니다. aimoney 커뮤니티, SBA 서울경제진흥원, 고려대학교 AI ChatGPT 학회, 서울/경기 콘텐츠진흥원 등 다양한 기관에서 출강하며 폭넓은 교육 경험을 보유하고 있습니다. 탈잉Biz에서도 AI/ChatGPT 강사로 활동 중입니다.',
  'A ChatGPT education specialist whose philosophy is that "the potential of ChatGPT depends on the user''s imagination." Has extensive teaching experience at various institutions including aimoney community, SBA Seoul Business Agency, Korea University AI ChatGPT Society, and Seoul/Gyeonggi Content Agency. Also active as an AI/ChatGPT instructor on Taling Biz.',
  '',
  ARRAY['ChatGPT', 'AI 활용 교육', '프롬프트 엔지니어링', '생성형 AI', '크리에이티브 AI 활용'],
  '[{"year": "2024", "description": "탈잉Biz AI/ChatGPT 강사 활동 (출강 3건, 강의분야 5개)", "description_en": "Active as AI/ChatGPT instructor on Taling Biz (3 sessions, 5 subject areas)"}, {"year": "2024", "description": "aimoney 커뮤니티 ChatGPT 교육 출강", "description_en": "ChatGPT training at aimoney community"}, {"year": "2024", "description": "SBA 서울경제진흥원 출강", "description_en": "Training at SBA Seoul Business Agency"}, {"year": "2024", "description": "고려대학교 AI ChatGPT 학회 출강", "description_en": "Training at Korea University AI ChatGPT Society"}, {"year": "2024", "description": "서울/경기 콘텐츠진흥원 출강", "description_en": "Training at Seoul/Gyeonggi Content Agency"}]'::jsonb,
  ARRAY[]::text[],
  '{"youtube": "https://www.youtube.com/@상상력대장"}'::jsonb,
  1
),
(
  'inner-lead',
  '이너리드',
  'Inner Lead',
  'ChatGPT 활용 교육 전문가',
  'ChatGPT Utilization Education Expert',
  'GPT Store에서 "10분만에 끝장내는 네이버 블로그 작성 최적화봇"을 제작(1,070회 사용)한 ChatGPT 활용 전문가입니다. 한국국제보건의료재단, 국방부전직교육지원센터, 수원시청소년재단, 여주시효양도서관 등 공공기관 대상 ChatGPT 활용 교육을 전문으로 하며, 다양한 대상에 맞춘 맞춤형 AI 교육을 제공합니다.',
  'A ChatGPT specialist who created the "Naver Blog Writing Optimization Bot" on GPT Store (1,070+ uses). Specializes in ChatGPT training for public institutions including Korea Foundation for International Healthcare, Ministry of National Defense Career Transition Center, Suwon Youth Foundation, and Yeoju Hyoyang Library.',
  '',
  ARRAY['ChatGPT', 'AI 활용 교육', '공공기관 교육', '디지털 리터러시', '네이버 블로그 SEO', 'GPT 커스텀봇 개발'],
  '[{"year": "2024", "description": "GPT Store \"10분만에 끝장내는 네이버 블로그 작성 최적화봇\" 제작 (1,070회 사용)", "description_en": "Created \"Naver Blog Writing Optimization Bot\" on GPT Store (1,070+ uses)"}, {"year": "2024", "description": "한국국제보건의료재단 챗GPT 활용 교육", "description_en": "ChatGPT training at Korea Foundation for International Healthcare"}, {"year": "2024", "description": "국방부전직교육지원센터 챗GPT 활용 교육", "description_en": "ChatGPT training at MND Career Transition Center"}, {"year": "2024", "description": "수원시청소년재단 챗GPT 활용 교육", "description_en": "ChatGPT training at Suwon Youth Foundation"}, {"year": "2024", "description": "여주시효양도서관 챗GPT 활용 교육", "description_en": "ChatGPT training at Yeoju Hyoyang Library"}]'::jsonb,
  ARRAY[]::text[],
  '{"youtube": "https://www.youtube.com/@innerlead"}'::jsonb,
  2
),
(
  'ebrain',
  '이브레인',
  'eBrain',
  'AI 자동화 & 이커머스 전문가',
  'AI Automation & E-commerce Expert',
  '광운대학교 전자통신공학과 석사 출신으로, 온라인 이커머스 5년 운영 경험을 보유한 AI 교육 전문가입니다. ''AI로 완성하는 이커머스 성공 공식'', ''GPT로 완성하는 이커머스 자동화 실전 가이드'' 2권을 출판하였으며, 구매대행/스마트스토어 창업 교육 및 컨설팅, 고용24 AI 활용법 강의, 배송물류업체 JGL과의 협업 등 다양한 활동을 하고 있습니다.',
  'An AI education expert with a Master''s degree in Electronic and Communication Engineering from Kwangwoon University and 5 years of online e-commerce operations experience. Published two books: "Success Formula for E-commerce with AI" and "Practical E-commerce Automation Guide with GPT." Active in purchase agency/smart store startup training, Employment24 AI lectures, and collaboration with logistics company JGL.',
  '',
  ARRAY['ChatGPT', 'AI 자동화', '이커머스 AI', '업무 효율화', 'Python', '데이터 파이프라인'],
  '[{"year": "2025", "description": "''AI로 완성하는 이커머스 성공 공식'' 출판 (부크크)", "description_en": "Published \"Success Formula for E-commerce with AI\" (Bookk)"}, {"year": "2025", "description": "''GPT로 완성하는 이커머스 자동화 실전 가이드'' 출판 (부크크)", "description_en": "Published \"Practical E-commerce Automation Guide with GPT\" (Bookk)"}, {"year": "2025", "description": "고용24 AI 활용법 강의", "description_en": "AI utilization lectures at Employment24"}, {"year": "2020-2025", "description": "온라인 이커머스 5년 운영 (구매대행/스마트스토어)", "description_en": "5 years of online e-commerce operations (purchase agency/smart store)"}, {"year": "2024", "description": "배송물류업체 JGL 협업", "description_en": "Collaboration with logistics company JGL"}, {"year": "2025", "description": "구매대행/스마트스토어 창업 교육 및 컨설팅", "description_en": "Purchase agency/smart store startup training and consulting"}]'::jsonb,
  ARRAY['광운대학교 전자통신공학과 석사'],
  '{"github": "https://github.com/aiebrain", "instagram": "https://www.instagram.com/aiebrain"}'::jsonb,
  3
);
