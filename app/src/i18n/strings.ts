import type { Localized } from "./types";

/**
 * Central UI copy. Every translatable string used across the
 * resume site lives here, grouped by section, so that translators
 * (and reviewers) can scan the document in one place.
 *
 * Convention: keep Korean wording sharp/concise; English wording is
 * polished, business-grade, and reads naturally to a global audience.
 */
export const STRINGS = {
  brand: {
    name: {
      ko: "박병준 · AI & IT 컨설턴트",
      en: "Byungjun Park · AI & IT Consultant",
    } satisfies Localized,
    nameFooter: {
      ko: "박병준 · AI Technical Instructor & IT Strategy Consultant",
      en: "Byungjun Park · AI Technical Instructor & IT Strategy Consultant",
    } satisfies Localized,
    tagline: {
      ko: "AI · 빅데이터 · 클라우드 생태계의 최신 기술을 뉴스 속도로 교육과 엔지니어링에 적용합니다.",
      en: "Bringing the latest from the AI, big-data, and cloud ecosystem into classrooms and production at the speed of news.",
    } satisfies Localized,
    documentTitle: {
      ko: "박병준 | AI 기술 강사 · IT 전략 컨설턴트",
      en: "Byungjun Park | AI Technical Instructor & IT Strategy Consultant",
    } satisfies Localized,
  },

  nav: {
    about: { ko: "소개", en: "About" } satisfies Localized,
    strengths: { ko: "핵심 역량", en: "Strengths" } satisfies Localized,
    kdt: { ko: "성과 증명", en: "Proven Results" } satisfies Localized,
    teaching: { ko: "강의 경력", en: "Teaching" } satisfies Localized,
    missionCritical: {
      ko: "Mission Critical",
      en: "Mission Critical",
    } satisfies Localized,
    career: { ko: "현업 경력", en: "Career" } satisfies Localized,
    publishing: { ko: "발행", en: "Publishing" } satisfies Localized,
    projects: { ko: "프로젝트", en: "Projects" } satisfies Localized,
    contact: { ko: "Contact", en: "Contact" } satisfies Localized,
    linkedin: { ko: "LinkedIn", en: "LinkedIn" } satisfies Localized,
    menuLabel: { ko: "메뉴 열기", en: "Open menu" } satisfies Localized,
    languageLabel: {
      ko: "언어 전환",
      en: "Switch language",
    } satisfies Localized,
  },

  hero: {
    eyebrow: {
      ko: "AI\u00a0Technical\u00a0Instructor &\u00a0IT\u00a0Strategy\u00a0Consultant",
      en: "AI\u00a0Technical\u00a0Instructor &\u00a0IT\u00a0Strategy\u00a0Consultant",
    } satisfies Localized,
    nameKr: { ko: "박병준", en: "Byungjun Park" } satisfies Localized,
    nameEn: { ko: "Byungjun Park", en: "박병준" } satisfies Localized,
    profilePhotoAlt: {
      ko: "박병준 프로필 사진",
      en: "Portrait of Byungjun Park",
    } satisfies Localized,
    taglineLead: {
      ko: "AI · 빅데이터 · 클라우드 생태계의 최신 트렌드를 ",
      en: "I apply the latest from the AI, big-data, and cloud ecosystem ",
    } satisfies Localized,
    taglineLeadStrong: {
      ko: "뉴스 속도로",
      en: "at the speed of news",
    } satisfies Localized,
    taglineLeadTail: {
      ko: " 교육과 엔지니어링에 적용합니다.",
      en: " — both as an educator and as an engineer.",
    } satisfies Localized,
    taglineSubPrefix: {
      ko: "KDT 장기과정 ",
      en: "Korea's national K-Digital Training (KDT), a year-long bootcamp",
    } satisfies Localized,
    taglineSubStrong: {
      ko: "2기수\u00a0연속 100%\u00a0수료, 만족도\u00a0100%\u00a0추천",
      en: "— two\u00a0cohorts in\u00a0a\u00a0row · 100%\u00a0graduation · 100%\u00a0recommend\u00a0rate",
    } satisfies Localized,
    kakaoLabel: {
      ko: "카카오톡 오픈프로필 열기",
      en: "Open KakaoTalk profile",
    } satisfies Localized,
  },

  about: {
    eyebrow: { ko: "About", en: "About" } satisfies Localized,
    title: {
      ko: "교육 & 자격 사항",
      en: "Education & Certifications",
    } satisfies Localized,
    subtitle: {
      ko: "학문적 배경과 클라우드 · 데이터 분야 공인 자격으로 다져진 기술 인프라.",
      en: "A technical foundation built on cross-disciplinary studies and industry-recognized cloud and data credentials.",
    } satisfies Localized,
    educationCardTitle: { ko: "교육 사항", en: "Education" } satisfies Localized,
    certCardTitle: {
      ko: "자격 사항",
      en: "Certifications",
    } satisfies Localized,
    expandHint: { ko: "펼쳐보기", en: "Show" } satisfies Localized,
    collapseHint: { ko: "접기", en: "Hide" } satisfies Localized,
  },

  strengths: {
    eyebrow: { ko: "Core Strengths", en: "Core Strengths" } satisfies Localized,
    title: {
      ko: "차별화된 3가지 핵심 역량",
      en: "Three Defining Strengths",
    } satisfies Localized,
    reliabilityTitle: {
      ko: "키즈노트 광고 서비스 개발 · 운영",
      en: "Kidsnote Ad Service — Development & Operations",
    } satisfies Localized,
    reliabilityMessage: {
      ko: "2년간 **1,607회의\u00a0커밋**으로 서비스를 가열차게 고도화하는 동안에도 **서비스\u00a0장애는\u00a00건**이었습니다.",
      en: "Two years of relentless improvement, **1,607\u00a0commits** — and **zero service\u00a0incidents**.",
    } satisfies Localized,
    commitsLabel: {
      ko: "커밋 기록 (2021.11 ~ 2023.11)",
      en: "Commit history (Nov. 2021 — Nov. 2023)",
    } satisfies Localized,
    commitsSummary: {
      ko: "350일에 걸친 1,607회의\u00a0커밋",
      en: "1,607 commits across 350\u00a0days",
    } satisfies Localized,
    linkedInCardTitle: {
      ko: "LinkedIn 동료 추천사 (2024)",
      en: "LinkedIn peer recommendation (2024)",
    } satisfies Localized,
    linkedInImageCaption: {
      ko: "카카오 키즈노트 동료 LinkedIn 추천사",
      en: "LinkedIn recommendation · Kakao Kidsnote teammate",
    } satisfies Localized,
    linkedInQuote: {
      ko: "“그가 감독하는 동안 발생한 서비스 장애는 0건이었습니다.”",
      en: "“Under his stewardship, the team recorded zero service incidents.”",
    } satisfies Localized,
    commitsImageCaption: {
      ko: "키즈노트 광고 서비스 커밋 기록 시각화 (2021.11 ~ 2023.11, 1,607회 · 350일)",
      en: "Commit history of the Kidsnote ad service, visualized (Nov. 2021 — Nov. 2023, 1,607 commits on 350 days)",
    } satisfies Localized,
  },

  reviews: {
    title: {
      ko: "재직자 교육 만족도와 후기",
      en: "Training for Working Professionals — Scores & Reviews",
    } satisfies Localized,
    clientsLabel: {
      ko: "주요 강의 대상",
      en: "Organizations taught",
    } satisfies Localized,
    clients: {
      ko: "하나금융그룹 · KT · KOICA · 모두의연구소",
      en: "Hana Financial Group · KT · KOICA · Modulabs",
    } satisfies Localized,
    clientsGlobal: {
      ko: "SDI\u00a0Innovations\u2060(US) · Almotahida\u00a0Education\u00a0Group\u2060(UAE)",
      en: "SDI\u00a0Innovations\u2060(US) · Almotahida\u00a0Education\u00a0Group\u2060(UAE)",
    } satisfies Localized,
    note: {
      ko: "모두의연구소 만족도와 추천 의향은 강사가 직접 진행한 수강생 설문 결과이며, 후기는 원문에서 발췌했습니다.",
      en: "Modulabs scores come from a learner survey I ran myself. Reviews are excerpts translated from Korean.",
    } satisfies Localized,
  },

  kdt: {
    eyebrow: { ko: "Track Record", en: "Track Record" } satisfies Localized,
    title: {
      ko: "성과 증명",
      en: "Proven Results",
    } satisfies Localized,
    subtitle: {
      ko: "재직자 교육 만족도 · 동료 추천 · KDT 장기과정 실적으로 증명하는 결과.",
      en: "Results proven through learner satisfaction, peer recommendations, and the KDT long-track program record.",
    } satisfies Localized,
    kdtResultsTitle: {
      ko: "KDT 장기과정 교육실적",
      en: "KDT long-track program results",
    } satisfies Localized,
    kdtResultsSubtitle: {
      ko: "2024 & 2025년 삼육대학교 KDT 1,000시간 장기과정 — 2기수 연속 100% 수료, 총 48명.",
      en: "2024 & 2025 Sahmyook University KDT 1,000-hour program — 100% graduation across two consecutive cohorts, 48 graduates total.",
    } satisfies Localized,
    cohortsToggle: {
      ko: "기수별 만족도 조사 · 수강 후기 보기",
      en: "View per-cohort satisfaction & reviews",
    } satisfies Localized,

    stats: {
      gradRate: { ko: "2기수 연속 수료율", en: "Graduation rate (2 cohorts)" } satisfies Localized,
      gradRateSub: {
        ko: "2024년 · 2025년 삼육대학교 KDT",
        en: "2024 · 2025 Sahmyook University KDT",
      } satisfies Localized,
      totalLabel: {
        ko: "총 수료생 (29명 + 19명)",
        en: "Total graduates (29 + 19)",
      } satisfies Localized,
      totalSub: {
        ko: "전원 1,000시간 장기과정 수료",
        en: "Every graduate completed the full 1,000-hour program",
      } satisfies Localized,
      recommendLabel: {
        ko: "교육과정 만족도 추천",
        en: "Recommendation rate",
      } satisfies Localized,
      recommendSub: {
        ko: "만족도 조사 제출 인원 전원 추천",
        en: "100% of survey respondents recommended the course",
      } satisfies Localized,
    },

    satisfactionTab: {
      ko: "만족도 조사",
      en: "Satisfaction survey",
    } satisfies Localized,
    reviewsTab: { ko: "수강 후기", en: "Learner reviews" } satisfies Localized,
  },

  teaching: {
    eyebrow: { ko: "Teaching", en: "Teaching" } satisfies Localized,
    title: { ko: "강의 및 교육 경력", en: "Teaching History" } satisfies Localized,
    subtitle: {
      ko: "2018년부터 누적된 강의 트랙 — 대기업 재직자 교육부터 KDT 장기과정, 국제기구 협력교육까지.",
      en: "A continuous teaching track since 2018 — from corporate enterprise training to long-track KDT programs and international development cooperation.",
    } satisfies Localized,
    headerProgram: { ko: "강의 및 교육 활동", en: "Program" } satisfies Localized,
    headerPeriod: { ko: "기간", en: "Period" } satisfies Localized,
    headerOrg: { ko: "운영기관", en: "Operator" } satisfies Localized,
  },

  career: {
    eyebrow: { ko: "Career", en: "Career" } satisfies Localized,
    title: { ko: "현업 경력", en: "Work Experience" } satisfies Localized,
    subtitle: {
      ko: "국책기관 · 글로벌 사업개발 · 백엔드 엔지니어링 · 기술교육 — 다각도의 IT 산업 이력.",
      en: "A multidisciplinary IT career spanning public-sector institutions, global business development, backend engineering, and technical education.",
    } satisfies Localized,
    headerCompany: { ko: "회사명", en: "Company" } satisfies Localized,
    headerPeriod: { ko: "기간", en: "Period" } satisfies Localized,
    headerRole: { ko: "직위 / 직책", en: "Title / Role" } satisfies Localized,
    headerJob: { ko: "직무", en: "Responsibility" } satisfies Localized,
    present: { ko: "현재", en: "Present" } satisfies Localized,
  },

  missionCritical: {
    eyebrow: {
      ko: "Mission Critical × AX",
      en: "Mission Critical × AX",
    } satisfies Localized,
    title: {
      ko: "Mission Critical 도메인에 대한 AX & PM 역량 교육 수행",
      en: "AX & PM Training for Mission-Critical Domains",
    } satisfies Localized,
    subtitle: {
      ko: "금융 및 대규모 플랫폼에서 요구되는 수준높은 규제 · 보안 · 신뢰성을 만족시키는 엔지니어링 실무 경험을 바탕으로 Mission\u00a0Critical 도메인을 위한 소프트웨어 개발, AI\u00a0전환\u2060(AX) 기획과 PM\u00a0역량을 교육합니다.",
      en: "Training in software development, AI transformation (AX) planning, and product management for mission-critical domains — grounded in hands-on engineering that meets the high compliance, security, and reliability standards of finance and large-scale platforms.",
    } satisfies Localized,

    // Card 1 — domain experience
    card1Title: {
      ko: "금융 · 가상자산 도메인의 실무 이해",
      en: "Working knowledge of finance and digital assets",
    } satisfies Localized,
    card1Item1Lead: {
      ko: "하나금융그룹 현직자 대상 클라우드 아키텍처 교육",
      en: "Cloud-architecture training for Hana Financial Group practitioners",
    } satisfies Localized,
    card1Item1Sub: {
      ko: "MSA · EKS 기반 서비스 설계와 운영 — 폐쇄망 · 망분리 환경과 금융 데이터 보안 기준에 대한 이해를 바탕으로 진행",
      en: "Service design and operations on MSA · EKS — informed by closed networks, network separation, and financial-data security guidelines",
    } satisfies Localized,
    card1Item2Lead: {
      ko: "가상자산 거래소의 대용량 트래픽 · 보안 인증 대응",
      en: "High-volume traffic and security certification at a digital-asset exchange",
    } satisfies Localized,
    card1Item2Sub: {
      ko: "**분당 300만 건** 알림 분산 처리 아키텍처 설계 · **ISMS-P** 인증 개발 프로토콜 리드",
      en: "Designed a distributed alerting architecture handling **3M messages/min** · led the development protocol for **ISMS-P** certification",
    } satisfies Localized,

    // Card 2 — data-driven PM
    card2Title: {
      ko: "지표와 규제를 함께 다루는 데이터 기반 PM",
      en: "Data-driven PM that balances metrics and regulation",
    } satisfies Localized,
    card2Item1Lead: {
      ko: "데이터 기반 프로덕트 고도화",
      en: "Data-driven product growth",
    } satisfies Localized,
    card2Item1Sub: {
      ko: "키즈노트 사용자 행동 데이터 분석과 ML 타게팅 로직 기획 · 적용으로 **매출 2배\u00a0성장**에\u00a0기여",
      en: "Analyzed user-behavior data and shipped ML targeting logic at Kidsnote — contributing to **2× revenue growth**",
    } satisfies Localized,
    card2Item2Lead: {
      ko: "지표와 규제를 함께 고려하는 의사결정",
      en: "Decisions that weigh data and regulation together",
    } satisfies Localized,
    card2Item2Sub: {
      ko: "데이터 근거와 컴플라이언스 제약을 함께 놓고 판단하는 기획 방법을 교육",
      en: "Teaching a planning approach that considers data evidence and compliance constraints side by side",
    } satisfies Localized,
    curriculumShow: {
      ko: "핀테크 AI PM 커리큘럼 보기",
      en: "View the Fintech AI PM curriculum",
    } satisfies Localized,
    curriculumHide: {
      ko: "핀테크 AI PM 커리큘럼 접기",
      en: "Hide the Fintech AI PM curriculum",
    } satisfies Localized,

    // Card 3 — AX planning method
    card3Title: {
      ko: "전략 프레임워크를 AI에 접목한 AX 기획 방법",
      en: "AX planning that brings strategy frameworks to AI",
    } satisfies Localized,
    card3Item1Lead: {
      ko: "프레임워크 기반 AX 기획",
      en: "Framework-based AX planning",
    } satisfies Localized,
    card3Item1Sub: {
      ko: "JTBD · Porter's Five Forces · Value Chain을 **LLM 프롬프트와 Multi-Agent 워크플로우**에 접목",
      en: "Applying JTBD, Porter's Five Forces, and Value Chain through **LLM prompts and multi-agent workflows**",
    } satisfies Localized,
    card3Item2Lead: {
      ko: "페인포인트 정의 → AI 에이전트 설계 → PRD",
      en: "From pain points to AI-agent design to PRD",
    } satisfies Localized,
    card3Item2Sub: {
      ko: "고객 문제 정의부터 에이전트 활용 비용과 자동화 범위까지 담은 PRD 작성",
      en: "Writing PRDs that cover the customer problem, the cost of using agents, and the scope of automation",
    } satisfies Localized,

    // Curriculum preview
    curriculumTitle: {
      ko: "핀테크 AI PM 과정 (UD IMPACT · SBA SeSAC 영등포캠퍼스 · 369시간) — 핵심 노하우 영역과 교육 키워드",
      en: "Fintech AI PM Program (UD IMPACT · SBA SeSAC Yeongdeungpo · 369 hrs) — teaching-module preview",
    } satisfies Localized,
    curriculumHeaderModule: { ko: "모듈", en: "Module" } satisfies Localized,
    curriculumHeaderTopic: { ko: "주제", en: "Topic" } satisfies Localized,
    curriculum: {
      ko: [
        { module: "핀테크 AI 트렌드", topic: "초개인화 자산관리 & 대화형 UI, 초지능화 및 초자율화 기반 운영 효율화, 핀테크 B2B 인프라 사업 확장" },
        { module: "금융 도메인 특성 이해", topic: "금융 규제 준수, 보안 및 신뢰성 유지, 망분리 및 성능 최적화, ISMS-P 인증 획득" },
        { module: "핀테크 시장 구조 분석", topic: "시장 구조 분석, 고객 분석, JTBD, Porter's Five Forces, Value Chain 기반 기획" },
        { module: "데이터 기반 의사결정", topic: "AI 활용 시장 기회 탐색, 메트릭 설계, 데이터 기반 의사결정, ML 타게팅 기획" },
        { module: "AX 기획 방법론", topic: "AI 기반 기존 워크플로우의 자동화 및 지능화, Multi-Agent 워크플로우 기반의 수준높은 AI 활용" },
        { module: "AI 활용 MVP 제작", topic: "AI 에이전트 활용 PRD 구체화 & 바이브코딩 기반 프로토타입 및 MVP 제작을 통한 기획 검증" },
      ],
      en: [
        { module: "Fintech AI trends", topic: "Personalized asset management & conversational UI, AI-powered operational efficiency, Fintech B2B infrastructure expansion" },
        { module: "Understanding the finance domain", topic: "Compliance, security, and reliability maintenance, network separation and performance optimization, ISMS-P certification" },
        { module: "Fintech market structure analysis", topic: "Market structure analysis, customer analysis, JTBD, Porter's Five Forces, Value Chain-based planning" },
        { module: "Data-driven decision-making", topic: "AI-driven market opportunity discovery, metric design, data-driven decision-making, ML targeting planning" },
        { module: "AX methodology", topic: "Intelligent automation of existing workflows; advanced AI use through multi-agent workflows" },
        { module: "AI-driven MVP creation", topic: "Fleshing out PRDs with AI agents, then validating plans through vibe-coding prototypes and MVPs" },
      ],
    } satisfies Localized<readonly { module: string; topic: string }[]>,
  },

  projectsIntro: {
    eyebrow: { ko: "Mission Log", en: "Mission Log" } satisfies Localized,
    title: { ko: "주요 프로젝트 이력", en: "Selected Projects" } satisfies Localized,
    subtitle: {
      ko: "기업 · 국제기구 · 연구기관과의 협업 — 콘텐츠 설계부터 엔지니어링 솔루션 출시까지.",
      en: "Engagements with enterprises, international agencies, and research institutes — from curriculum design to shipping engineering solutions.",
    } satisfies Localized,
  },

  evidence: {
    zoomHint: { ko: "원본 보기", en: "View original" } satisfies Localized,
    closeLabel: { ko: "닫기", en: "Close" } satisfies Localized,
    expandAriaSuffix: {
      ko: " 이미지 확대 보기",
      en: " — open image at full size",
    } satisfies Localized,
  },

  publishing: {
    eyebrow: { ko: "Publishing", en: "Publishing" } satisfies Localized,
    title: {
      ko: "AI 역량 콘텐츠 · 스킬셋 발행",
      en: "Newsletter & Open-Source Skills",
    } satisfies Localized,
    subtitle: {
      ko: "교육 현장에서 다듬은 AI 활용 노하우를 뉴스레터와 오픈소스 에이전트 스킬로 공개합니다.",
      en: "Classroom-tested AI know-how, published as a newsletter and as open-source agent skills.",
    } satisfies Localized,
    newsletterTitle: {
      ko: "LinkedIn 뉴스레터 · AI\u00a0Skills\u00a0for\u00a0Everyone",
      en: "LinkedIn Newsletter · AI\u00a0Skills\u00a0for\u00a0Everyone",
    } satisfies Localized,
    newsletterLead: {
      ko: "모든 사람이 탁월한 AI 사용 역량에 도달할 수 있도록 안내하는 연재 — 2026.07 창간.",
      en: "A series that guides everyone toward excellent AI proficiency — launched Jul. 2026.",
    } satisfies Localized,
    bannerAlt: {
      ko: "AI Skills for Everyone 뉴스레터 배너 — AI Excellence & Ownership for Everyone",
      en: "AI Skills for Everyone newsletter banner — AI Excellence & Ownership for Everyone",
    } satisfies Localized,
    subscribeButton: {
      ko: "LinkedIn에서 구독하기",
      en: "Subscribe on LinkedIn",
    } satisfies Localized,
    skillsTitle: {
      ko: "에이전틱 엔지니어링 / 문제해결 종합 스킬셋 정립 및 발행",
      en: "Agentic Engineering & Problem-Solving Skill Set — Defined and Published",
    } satisfies Localized,
    skillsSub: {
      ko: "Cursor · Claude Code · Codex 지원 · 10+\u00a0핵심\u00a0스킬\u00a0공개\u00a0(GitHub)",
      en: "Works with Cursor, Claude Code, and Codex · 10+ core skills open-sourced on GitHub",
    } satisfies Localized,
    moreSkills: {
      ko: "그 외 공개 스킬은 GitHub에서 보기",
      en: "See the rest of the published skills on GitHub",
    } satisfies Localized,
  },

  contactCta: {
    title: {
      ko: "강의 · 컨설팅 의뢰는 언제든 환영합니다.",
      en: "Always open to teaching engagements and consulting inquiries.",
    } satisfies Localized,
    subtitle: {
      ko: "기업 IT 실무자 교육, 장기과정 강의, 클라우드 아키텍처 설계 컨설팅까지 — 현장의 변화 속도에 맞춰 함께 일합니다.",
      en: "Enterprise IT training, long-track teaching, cloud-architecture consulting — I work at the pace your team and field demand.",
    } satisfies Localized,
    linkedInButton: {
      ko: "LinkedIn 프로필",
      en: "LinkedIn profile",
    } satisfies Localized,
    kakaoButton: {
      ko: "Kakao 채팅문의",
      en: "Kakao chat",
    } satisfies Localized,
  },

  footer: {
    profileTitle: { ko: "Profile", en: "Profile" } satisfies Localized,
    profileAbout: { ko: "소개", en: "About" } satisfies Localized,
    profileStrengths: { ko: "핵심 역량", en: "Core Strengths" } satisfies Localized,
    profileKdt: { ko: "성과 증명", en: "Proven Results" } satisfies Localized,
    trackRecordTitle: { ko: "Track Record", en: "Track Record" } satisfies Localized,
    trackTeaching: { ko: "강의 경력", en: "Teaching" } satisfies Localized,
    trackCareer: { ko: "현업 경력", en: "Work Experience" } satisfies Localized,
    trackProjects: { ko: "주요 프로젝트", en: "Selected Projects" } satisfies Localized,
    contactTitle: { ko: "Contact", en: "Contact" } satisfies Localized,
    copyright: {
      ko: "All Rights Reserved.",
      en: "All Rights Reserved.",
    } satisfies Localized,
    kakaoLabel: {
      ko: "카카오톡 오픈프로필 열기",
      en: "Open KakaoTalk profile",
    } satisfies Localized,
  },
} as const;
