import type { Localized } from "@/i18n";

type StrengthItem = {
  lead: string;
  /** One line per point; supports `**bold**` and an in-page evidence link. */
  subs: readonly { text: string; href?: string }[];
  /** Tool names shown as chips under the item. */
  chips?: readonly string[];
  /** Areas my published skills cover, instead of hard-to-read skill names. */
  skillAreas?: readonly string[];
};

type StrengthCard = {
  /** Shown as a pill under the section title, in card order. */
  keyword: string;
  /** `**bold**` segments mark the key phrase, shown in blue. */
  title: string;
  items: readonly StrengthItem[];
};

/** Tools used in class, ordered design → build → deploy → analyze. */
const TOOLS = [
  "Figma",
  "Claude Code",
  "Cursor",
  "Codex",
  "Vercel",
  "Supabase",
  "GA4",
  "BigQuery",
] as const;

export const STRENGTH_CARDS: Localized<readonly StrengthCard[]> = {
  ko: [
    {
      keyword: "Personalized Learning Specialist",
      title: "학습자의 **Human\u00a0AX**를 확실히 이끄는 교육 설계와 지도 노하우",
      items: [
        {
          lead: "AI · 빅데이터 · 클라우드 최신 도구의 즉시\u00a0도입",
          subs: [
            {
              text: "진행 중인 교육과정에 트렌드를 곧바로 반영하는 **뉴스 레벨의 최신\u00a0교육**",
            },
          ],
          chips: TOOLS,
        },
        {
          lead: "도구 사용법을 넘어 일하는\u00a0방식의 전환까지",
          subs: [
            {
              text: "직접 만들어 공개한 **Agent\u00a0Skills**를 실습에\u00a0활용",
              href: "#skills",
            },
          ],
          skillAreas: [
            "범용 생산성 스킬",
            "SW 개발 특화 스킬",
            "제품 기획 특화 스킬",
            "교육 특화 스킬",
          ],
        },
        {
          lead: "입직자와 현직자를 아우르는 실습 중심 교육설계 및 맞춤형\u00a0지도역량",
          subs: [
            {
              text: "입직자: 2024 & 2025년 KDT 장기과정 **2기수 연속 100%\u00a0수료**",
              href: "#kdt-graduation",
            },
            {
              text: "현직자: 기획 · AI · 클라우드 · 백엔드 실무 교육, KT 과정 **만족도 강사\u00a05.0\u00a0·\u00a0강의\u00a04.83**",
              href: "#satisfaction-evidence",
            },
          ],
        },
      ],
    },
    {
      keyword: "AI & IT Engineering Excellence",
      title: "클라우드 기반 대규모\u00a0플랫폼 서비스에서의 **무장애\u00a0엔지니어링**",
      items: [
        {
          lead: "확장 가능한 시스템 설계 · 구현 실무 경험",
          subs: [
            {
              text: "**Peak\u00a0Traffic 300만+** 코인거래소 실시간 알림 시스템\u00a0개발",
              href: "#project-axia",
            },
            {
              text: "**DAU\u00a0300만+** 플랫폼 광고 시스템 무장애 운영\u00a0&\u00a0고도화",
              href: "#project-kakao",
            },
          ],
        },
        {
          lead: "클라우드 배포 · 운영 주도, 안정성과 효율성 극대화",
          subs: [
            {
              text: "(주)키즈노트 광고시스템 리뉴얼 런칭 후 **2년간 개발 장애율\u00a00%**",
              href: "#project-kakao",
            },
          ],
        },
        {
          lead: "데이터 파이프라인 최적화 · 분산 아키텍처 설계",
          subs: [
            {
              text: "**RabbitMQ\u00a0·\u00a0Celery**: MSA 시스템 설계 · 구축과 비동기 작업\u00a0처리",
            },
            {
              text: "**ELK**: 플랫폼 통합 로그 데이터\u00a0분석",
            },
          ],
        },
        {
          lead: "현업의 엔지니어링을 그대로 옮긴 재직자\u00a0기술교육",
          subs: [
            {
              text: "**하나금융그룹**: MSA 설계와 Kubernetes(EKS) 운영\u00a0자동화, 리눅스\u00a0심화",
              href: "#project-hana",
            },
            {
              text: "**KT**: Kafka 데이터 스트리밍과 Redis 클러스터\u00a0구축",
              href: "#teaching",
            },
          ],
        },
      ],
    },
    {
      keyword: "Tech & Business Trend Insight",
      title: "글로벌 기술\u00a0&\u00a0산업 인사이트 기반 **진로\u00a0멘토링** 및\u00a0**전략\u00a0컨설팅**",
      items: [
        {
          lead: "스타트업 조직 기술역량 및 전략 컨설팅",
          subs: [
            {
              text: "중소벤처기업부 **「모두의 창업」 본선(2라운드) 진출팀** 기술멘토 — 조직 기술역량 진단, AI\u00a0Native 업무 체계와 제품 전략 수립\u00a0지원",
            },
          ],
        },
        {
          lead: "국내 SW 고성장 기업 글로벌 시장\u00a0개척\u00a0컨설팅",
          subs: [
            {
              text: "**한국생산성본부 컨설턴트**로 「SW 고성장클럽 200」 글로벌 진출 지원사업 주관, 퍼듀대학교 · Plug\u00a0&\u00a0Play 협력\u00a0지원",
              href: "#project-kpc",
            },
          ],
        },
        {
          lead: "해외 사업과 연구로 쌓은 글로벌 기술\u00a0&\u00a0산업\u00a0인사이트",
          subs: [
            {
              text: "미국 · 중동 · 중국 시장 진출과 기술교류, 중국\u00a0대학 AI 교육 정책 연구 참여, KOICA 초청교육 **AI 산업 · 기술 트렌드** 강의",
              href: "#projects",
            },
          ],
        },
        {
          lead: "K-12 ~ 대학생 ~ 현직 기술 전문가까지 전 수준 멘토링",
          subs: [
            {
              text: "미국 인디애나주 초중고 교육, **퍼듀대학교 경영학과 객원\u00a0강의**(모듈형 로봇 기반 사업화 디자인\u00a0씽킹), 입직자 취업준비 · 진로 멘토링, 현직자 기술교육 전\u00a0영역",
              href: "#project-overseas",
            },
          ],
        },
      ],
    },
  ],
  en: [
    {
      keyword: "Personalized Learning Specialist",
      title: "Course design and coaching that carry learners through their own **Human\u00a0AX**",
      items: [
        {
          lead: "Immediate adoption of the latest AI, big-data, and cloud tools",
          subs: [
            {
              text: "Current trends go straight into courses in progress for **news\u2011cycle\u2011level\u00a0relevance**",
            },
          ],
          chips: TOOLS,
        },
        {
          lead: "Beyond tool tips — changing how people work with\u00a0AI",
          subs: [
            {
              text: "Practice with **Agent\u00a0Skills** I built and published",
              href: "#skills",
            },
          ],
          skillAreas: [
            "General productivity skills",
            "Software development skills",
            "Product planning skills",
            "Teaching & learning skills",
          ],
        },
        {
          lead: "Hands\u2011on course design and tailored coaching for new and experienced professionals alike",
          subs: [
            {
              text: "Entry level: 2024 & 2025 KDT long\u2011track program — **100% graduation, two cohorts in\u00a0a\u00a0row**",
              href: "#kdt-graduation",
            },
            {
              text: "Working professionals: hands\u2011on training in product planning, AI, cloud, and backend, rated **5.0 for instructor and 4.83 for course** at\u00a0KT",
              href: "#satisfaction-evidence",
            },
          ],
        },
      ],
    },
    {
      keyword: "AI & IT Engineering Excellence",
      title: "**Zero-incident engineering** on large\u2011scale, cloud\u2011based platform services",
      items: [
        {
          lead: "Hands-on design and implementation of scalable systems",
          subs: [
            {
              text: "**3M+ peak\u00a0traffic**: built a crypto\u2011exchange real\u2011time notification\u00a0system",
              href: "#project-axia",
            },
            {
              text: "**3M+\u00a0DAU**: ran and enhanced a platform advertising system with zero\u00a0incidents",
              href: "#project-kakao",
            },
          ],
        },
        {
          lead: "Led cloud deployment and operations — maximizing both stability and efficiency",
          subs: [
            {
              text: "After the Kidsnote ad-system relaunch — **zero engineering-side incidents for two\u00a0years**",
              href: "#project-kakao",
            },
          ],
        },
        {
          lead: "Optimization of data pipelines and design of distributed architectures",
          subs: [
            {
              text: "**RabbitMQ and Celery**: MSA system design and build\u2011out with asynchronous job\u00a0processing",
            },
            {
              text: "**ELK**: analysis of integrated, platform\u2011wide log\u00a0data",
            },
          ],
        },
        {
          lead: "Technical training that brings production engineering to working\u00a0engineers",
          subs: [
            {
              text: "**Hana Financial Group**: MSA design, Kubernetes (EKS) operations automation, and advanced\u00a0Linux",
              href: "#project-hana",
            },
            {
              text: "**KT**: Kafka data streaming and Redis cluster\u00a0build\u2011out",
              href: "#teaching",
            },
          ],
        },
      ],
    },
    {
      keyword: "Tech & Business Trend Insight",
      title: "**Career mentoring** and **strategy consulting** grounded in global tech & industry insight",
      items: [
        {
          lead: "Consulting on startup technical capability and strategy",
          subs: [
            {
              text: "Technical mentor to a **team that reached the finals (Round\u00a02) of “Startup for All”**, a Ministry of SMEs and Startups program — assessing technical capability and supporting AI\u2011native workflows and product\u00a0strategy",
            },
          ],
        },
        {
          lead: "Global market-expansion consulting for high-growth Korean software companies",
          subs: [
            {
              text: "As a **consultant at the Korea Productivity Center**, led the “SW High-Growth Club 200” global-expansion program, with partnership support from Purdue University and Plug\u00a0&\u00a0Play",
              href: "#project-kpc",
            },
          ],
        },
        {
          lead: "Global tech & industry insight from business and research abroad",
          subs: [
            {
              text: "Market entry and technical exchange in the US, Middle East, and China · research on AI education policy at Chinese universities · **AI industry and technology trends** for a KOICA program",
              href: "#projects",
            },
          ],
        },
        {
          lead: "Mentoring at every level — from K-12 and university students to seasoned professionals",
          subs: [
            {
              text: "K-12 schools in Indiana, USA · **guest lecture at Purdue University’s business school** (design thinking for commercialization with modular robots) · job-readiness and career mentoring for entry-level engineers · technical training for working\u00a0professionals",
              href: "#project-overseas",
            },
          ],
        },
      ],
    },
  ],
};
