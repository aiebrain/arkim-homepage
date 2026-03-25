-- ============================================
-- 2. 교육과정 관리 테이블
-- ============================================

-- 교육과정 카테고리
CREATE TABLE IF NOT EXISTS course_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE course_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view course categories"
  ON course_categories FOR SELECT
  USING (true);

CREATE POLICY "Service role can do everything on course_categories"
  ON course_categories FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- 교육과정
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  category_id UUID NOT NULL REFERENCES course_categories(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  title_en TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  subtitle_en TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT NOT NULL DEFAULT '',
  duration TEXT NOT NULL DEFAULT '',
  target_audience TEXT NOT NULL DEFAULT '',
  target_audience_en TEXT NOT NULL DEFAULT '',
  curriculum JSONB NOT NULL DEFAULT '[]',
  instructor_ids TEXT[] NOT NULL DEFAULT '{}',
  price_info TEXT NOT NULL DEFAULT '',
  price_info_en TEXT NOT NULL DEFAULT '',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active courses"
  ON courses FOR SELECT
  USING (is_active = true);

CREATE POLICY "Service role can do everything on courses"
  ON courses FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');

-- ============================================
-- 샘플 데이터: 카테고리 3개 + 과정 6개
-- ============================================

INSERT INTO course_categories (id, name, name_en, description, display_order) VALUES
('a1000000-0000-0000-0000-000000000001', '기업교육', 'Corporate Training', '기업 맞춤형 AI 교육 프로그램', 1),
('a1000000-0000-0000-0000-000000000002', '개인교육', 'Individual Training', '개인 역량 개발을 위한 AI 교육', 2),
('a1000000-0000-0000-0000-000000000003', '컨설팅', 'Consulting', 'AI 도입 및 전략 컨설팅', 3);

INSERT INTO courses (slug, category_id, title, title_en, subtitle, subtitle_en, description, description_en, thumbnail_url, duration, target_audience, target_audience_en, curriculum, price_info, price_info_en, is_featured, display_order) VALUES
(
  'enterprise-ai-fundamentals',
  'a1000000-0000-0000-0000-000000000001',
  '기업 AI 기초 교육',
  'Enterprise AI Fundamentals',
  '비개발 직군을 위한 AI 리터러시 교육',
  'AI Literacy Training for Non-Technical Staff',
  '인공지능의 기본 개념부터 실무 활용 사례까지, 비개발 직군 임직원들이 AI를 이해하고 업무에 활용할 수 있도록 돕는 입문 교육과정입니다.',
  'An introductory course designed to help non-technical employees understand AI concepts and apply them to their work, from basic AI fundamentals to practical use cases.',
  '/images/courses/ai-fundamentals.jpg',
  '2일 (16시간)',
  '비개발 직군 임직원, 관리자, 경영진',
  'Non-technical employees, managers, and executives',
  '[{"title": "AI 기초 이해", "title_en": "Understanding AI Basics", "items": ["인공지능의 정의와 역사", "머신러닝과 딥러닝 개요", "AI가 바꾸는 산업 지형도"], "items_en": ["Definition and history of AI", "Overview of ML and deep learning", "How AI is transforming industries"]}, {"title": "생성형 AI 활용", "title_en": "Utilizing Generative AI", "items": ["ChatGPT/Claude 실무 활용법", "프롬프트 엔지니어링 기초", "업무 자동화 실습"], "items_en": ["Practical use of ChatGPT/Claude", "Prompt engineering basics", "Workflow automation practice"]}, {"title": "AI 전략과 윤리", "title_en": "AI Strategy and Ethics", "items": ["우리 회사에 AI 도입하기", "AI 윤리와 규제 이해", "AI 프로젝트 로드맵 수립"], "items_en": ["Adopting AI in your company", "Understanding AI ethics and regulations", "Building an AI project roadmap"]}]'::jsonb,
  '협의 (기업 규모에 따라 상이)',
  'Contact us (varies by company size)',
  true,
  1
),
(
  'llm-application-development',
  'a1000000-0000-0000-0000-000000000001',
  'LLM 응용 개발 실무',
  'LLM Application Development',
  '대규모 언어 모델 기반 서비스 개발 교육',
  'Building Services with Large Language Models',
  '개발팀을 위한 LLM 기반 애플리케이션 개발 실무 교육입니다. RAG, 파인튜닝, AI 에이전트 구축까지 실습 중심으로 진행됩니다.',
  'A hands-on course for development teams on building LLM-based applications. Covers RAG, fine-tuning, and AI agent development through practical exercises.',
  '/images/courses/llm-dev.jpg',
  '3일 (24시간)',
  '개발자, 테크리드, AI 엔지니어',
  'Developers, tech leads, AI engineers',
  '[{"title": "LLM 아키텍처 이해", "title_en": "Understanding LLM Architecture", "items": ["Transformer 아키텍처 심화", "주요 LLM 모델 비교 분석", "토큰화와 임베딩 이해"], "items_en": ["Deep dive into Transformer architecture", "Comparative analysis of major LLM models", "Understanding tokenization and embeddings"]}, {"title": "RAG 시스템 구축", "title_en": "Building RAG Systems", "items": ["벡터 데이터베이스 활용", "문서 청킹 전략", "RAG 파이프라인 구현 실습"], "items_en": ["Working with vector databases", "Document chunking strategies", "RAG pipeline implementation practice"]}, {"title": "AI 에이전트 개발", "title_en": "AI Agent Development", "items": ["Function Calling 활용", "멀티 에이전트 시스템", "프로덕션 배포와 모니터링"], "items_en": ["Using Function Calling", "Multi-agent systems", "Production deployment and monitoring"]}]'::jsonb,
  '협의 (팀 규모에 따라 상이)',
  'Contact us (varies by team size)',
  true,
  2
),
(
  'data-analysis-python',
  'a1000000-0000-0000-0000-000000000002',
  'Python 데이터 분석 입문',
  'Python Data Analysis Fundamentals',
  'Python으로 시작하는 데이터 분석 첫걸음',
  'Your First Step into Data Analysis with Python',
  '프로그래밍 경험이 없는 분도 수강 가능한 Python 데이터 분석 입문 과정입니다. Pandas, 시각화, 기초 통계까지 실습 중심으로 학습합니다.',
  'A beginner-friendly Python data analysis course requiring no prior programming experience. Learn Pandas, visualization, and basic statistics through hands-on practice.',
  '/images/courses/python-data.jpg',
  '8주 (주 1회, 회당 3시간)',
  '데이터 분석에 관심 있는 직장인, 대학생',
  'Working professionals and students interested in data analysis',
  '[{"title": "Python 기초", "title_en": "Python Basics", "items": ["Python 설치와 환경 설정", "변수, 자료형, 조건문, 반복문", "함수와 모듈"], "items_en": ["Python installation and setup", "Variables, data types, conditionals, loops", "Functions and modules"]}, {"title": "데이터 분석 실습", "title_en": "Data Analysis Practice", "items": ["Pandas 데이터프레임 다루기", "데이터 전처리와 정제", "Matplotlib/Seaborn 시각화"], "items_en": ["Working with Pandas DataFrames", "Data preprocessing and cleaning", "Matplotlib/Seaborn visualization"]}, {"title": "실전 프로젝트", "title_en": "Real-World Project", "items": ["실제 데이터셋 분석 프로젝트", "분석 보고서 작성", "포트폴리오 완성"], "items_en": ["Analysis project with real datasets", "Writing analysis reports", "Portfolio completion"]}]'::jsonb,
  '월 39만원 (8주)',
  'KRW 390,000/month (8 weeks)',
  true,
  3
),
(
  'generative-ai-masterclass',
  'a1000000-0000-0000-0000-000000000002',
  '생성형 AI 마스터클래스',
  'Generative AI Masterclass',
  'ChatGPT부터 이미지 생성까지 완전 정복',
  'Master Everything from ChatGPT to Image Generation',
  '생성형 AI의 모든 것을 배우는 마스터클래스입니다. 텍스트, 이미지, 코드 생성 AI를 실무에 적용하는 방법을 체계적으로 학습합니다.',
  'A comprehensive masterclass covering all aspects of generative AI. Learn systematic approaches to applying text, image, and code generation AI in practice.',
  '/images/courses/gen-ai.jpg',
  '6주 (주 1회, 회당 3시간)',
  '생성형 AI를 업무에 활용하고 싶은 누구나',
  'Anyone who wants to apply generative AI in their work',
  '[{"title": "텍스트 생성 AI", "title_en": "Text Generation AI", "items": ["ChatGPT/Claude 고급 활용", "프롬프트 엔지니어링 심화", "업무별 맞춤 프롬프트 설계"], "items_en": ["Advanced ChatGPT/Claude usage", "Advanced prompt engineering", "Custom prompt design by task"]}, {"title": "이미지/비디오 AI", "title_en": "Image/Video AI", "items": ["Midjourney/DALL-E 활용", "AI 이미지 편집 기법", "비디오 생성 AI 입문"], "items_en": ["Using Midjourney/DALL-E", "AI image editing techniques", "Introduction to video generation AI"]}, {"title": "AI 워크플로우 구축", "title_en": "Building AI Workflows", "items": ["AI 도구 조합 전략", "자동화 워크플로우 설계", "실무 프로젝트 발표"], "items_en": ["AI tool combination strategies", "Automation workflow design", "Practical project presentation"]}]'::jsonb,
  '월 49만원 (6주)',
  'KRW 490,000/month (6 weeks)',
  true,
  4
),
(
  'ai-strategy-consulting',
  'a1000000-0000-0000-0000-000000000003',
  'AI 도입 전략 컨설팅',
  'AI Adoption Strategy Consulting',
  '기업 맞춤형 AI 전략 수립 서비스',
  'Customized AI Strategy Development Service',
  '기업의 현재 상황을 진단하고, 최적의 AI 도입 전략을 수립하는 맞춤형 컨설팅 서비스입니다. 전략 수립부터 실행 로드맵까지 종합적으로 지원합니다.',
  'A customized consulting service that diagnoses your company''s current state and develops an optimal AI adoption strategy. Comprehensive support from strategy development to execution roadmap.',
  '/images/courses/ai-consulting.jpg',
  '4~8주 (기업 규모에 따라 상이)',
  'AI 도입을 검토 중인 기업 경영진 및 CTO',
  'Corporate executives and CTOs considering AI adoption',
  '[{"title": "현황 진단", "title_en": "Current State Assessment", "items": ["비즈니스 프로세스 분석", "데이터 인프라 진단", "AI 도입 성숙도 평가"], "items_en": ["Business process analysis", "Data infrastructure assessment", "AI adoption maturity evaluation"]}, {"title": "전략 수립", "title_en": "Strategy Development", "items": ["AI 도입 우선순위 도출", "기술 스택 선정", "ROI 분석 및 예산 계획"], "items_en": ["AI adoption priority identification", "Technology stack selection", "ROI analysis and budget planning"]}, {"title": "실행 지원", "title_en": "Execution Support", "items": ["파일럿 프로젝트 설계", "팀 구성 및 역량 강화 계획", "변화 관리 전략"], "items_en": ["Pilot project design", "Team building and capability plan", "Change management strategy"]}]'::jsonb,
  '프로젝트별 별도 협의',
  'Quoted per project',
  false,
  5
),
(
  'ai-transformation-program',
  'a1000000-0000-0000-0000-000000000003',
  'AI 트랜스포메이션 프로그램',
  'AI Transformation Program',
  '조직 전체의 AI 역량을 체계적으로 끌어올리는 프로그램',
  'A Systematic Program to Elevate AI Capabilities Across Your Organization',
  '전사적 AI 트랜스포메이션을 위한 종합 프로그램입니다. 경영진 워크숍, 직무별 교육, 파일럿 프로젝트를 포함한 패키지 서비스입니다.',
  'A comprehensive program for enterprise-wide AI transformation. A package service including executive workshops, role-based training, and pilot projects.',
  '/images/courses/ai-transform.jpg',
  '3~6개월',
  '전사적 AI 도입을 추진하는 중견/대기업',
  'Mid-to-large enterprises pursuing company-wide AI adoption',
  '[{"title": "경영진 워크숍", "title_en": "Executive Workshop", "items": ["AI 트렌드와 비즈니스 임팩트", "성공/실패 사례 분석", "AI 비전 수립 워크숍"], "items_en": ["AI trends and business impact", "Success/failure case analysis", "AI vision development workshop"]}, {"title": "직무별 교육", "title_en": "Role-Based Training", "items": ["개발팀: AI/ML 기술 교육", "기획팀: AI 기획 및 PM 교육", "마케팅팀: AI 마케팅 활용"], "items_en": ["Dev team: AI/ML technical training", "Planning team: AI planning and PM training", "Marketing team: AI marketing utilization"]}, {"title": "파일럿 프로젝트", "title_en": "Pilot Project", "items": ["실제 비즈니스 문제 선정", "AI 솔루션 프로토타이핑", "성과 측정 및 확장 계획"], "items_en": ["Real business problem selection", "AI solution prototyping", "Performance measurement and scaling plan"]}]'::jsonb,
  '프로젝트 규모별 별도 협의',
  'Quoted per project scope',
  false,
  6
);
