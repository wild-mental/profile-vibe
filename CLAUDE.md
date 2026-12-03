# profile-vibe — 작업 규칙

## 프로필 사실 정본 규칙

**이 사이트가 유일한 정본이다**(2026-12-03 사용자 결정, `docs/grip/GRIP_REGISTER.md` T1을 대체). 이력 사실(기간·직함·기관명·수치)은 웹 데이터(`app/src/data`, `app/src/i18n`)를 따른다.

1. 예전 문서(`source-docs/`, 루트의 `02`~`05` HTML 시안, 노션 이력서)는 참고용 기록이다. 값이 달라도 사이트를 되돌리지 않고, 예전 문서를 맞춰 고치지도 않는다.
2. 새 이력이나 변동은 사용자가 확인한 값으로 웹에 바로 반영한다. LinkedIn과 다르면 LinkedIn을 웹에 맞춘다.
3. 사실을 바꿀 때는 `ko`·`en` 값을 같은 커밋에서 함께 바꾼다.
4. `partner-profiles/`의 새 산출물도 웹 값을 따른다.

**사용자 확인 정정** — 아래 값은 예전 문서보다 우선한다.

| 항목 | 정정값 | 근거 |
|------|--------|------|
| aSSIST 학위 | AI 빅데이터 MS & **Executive MBA** · aSSIST · SDG Management School (스위스 제네바) | T8 |
| 키즈노트 광고 서비스 담당 | 재직은 2021.09 ~ 2024.01, **단독 책임은 2021.09 ~ 2023.07**. 2023.07 이후에는 조직 개편으로 업무를 인계·분담 | 사용자 확인 2026-12-03 |
| 트래픽 수치 | **Peak Traffic 300만+**(분당 300만 건 알림)는 **코인거래소** 실시간 알림 시스템, **DAU 300만+** 는 **플랫폼 광고 시스템**(키즈노트)의 수치. 서로 바꿔 쓰지 않는다 | 사용자 확인 2026-12-03 |
| 키즈노트 광고 서비스 커밋 수 | **1,607회 · 350일** (2021-11-28 ~ 2023-11-09). 로컬 저장소의 모든 브랜치에서 본인 커밋만, 병합과 리베이스 중복을 빼고 집계. 이미지 `assets/kidsnote-ad-service-commits(_en).png`는 실제 일별 커밋 수로 그린 시각화이며 GitHub 화면이 아니다. GitHub 잔디 수치와 섞어 쓰지 않고, 저장소 이름은 싣지 않는다 | 사용자 결정 2026-12-03 |
| 메시징 · 데이터 스택 | **실무**에서 쓴 것은 **RabbitMQ · Celery · ELK**(ELK는 플랫폼 통합 로그 데이터 분석). **Kafka는 교육**(KT 재직자 과정 등)에서 다룬 것이므로 실무 경력처럼 쓰지 않는다 | 사용자 확인 2026-12-03 |
| 한국생산성본부 직함 | **컨설턴트** (원본 문서의 "연구원"을 대체, 기간 2020.02 ~ 2020.09는 그대로) | 사용자 확인 2026-12-03 |
| 퍼듀대학교 교육 이력 | 경영학과 **객원 강사로 2시간 수업** 진행 (모듈형 로봇 기반 사업화 디자인 씽킹). 한국생산성본부 사업의 협력기관이기도 함. `partner-profiles/EMERITUS`의 "교육 이력 아님" 기록을 대체하되, 정규 교원 이력처럼 쓰지 않는다 | 사용자 확인 2026-12-03 |
| 기업 실무자 강의 대상 목록 | 하나금융그룹 · KT · KOICA · 모두의연구소 / SDI Innovations(US) · Almotahida Education Group(UAE). **LG헬로비전은 입직자 교육**이라 이 목록에 넣지 않는다(강의 경력 표에는 유지) | 사용자 확인 2026-12-03 |

## 헤드라인 규칙

(결정 근거: `docs/grip/GRIP_REGISTER.md` T2)

- 공식 헤드라인: **AI Technical Instructor & IT Strategy Consultant** / 한글 **AI 기술 강사 · IT 전략 컨설턴트**. LinkedIn 헤드라인과 같은 문구를 유지한다.
- 히어로 eyebrow · 탭 제목(`brand.documentTitle`, `index.html`) · 푸터(`brand.nameFooter`)는 전체 문구를 쓴다.
- 상단 내비게이션(`brand.name`)은 `nowrap`이라 축약형만 쓴다: `박병준 · AI & IT 컨설턴트` / `Byungjun Park · AI & IT Consultant` (기존 문구 유지 — 2026-10-22 사용자 재결정).
- 링크 미리보기 카드는 `app/index.html`의 `og:` 태그와 `assets/og-pbjworking.jpg`(1200×630)로 만든다. 직함이나 핵심 역량을 바꾸면 함께 고치고, 이미지를 바꿀 때는 파일 이름도 바꾼다(메신저가 예전 이미지를 저장해 둔다).
- 히어로 대표 문구(`hero.tagline`)는 핵심 역량 카드 세 장과 맞춘다. 아래 줄(`hero.taglineProof`)에는 성과 섹션에 있는 수치만 쓴다. 역량 카드나 수치를 바꾸면 푸터 문구(`brand.tagline`)까지 함께 고친다.
- 히어로의 교육 사항·자격 사항(`HeroCredentials.tsx`, `#about`)은 카드 테두리 없이 항상 펼쳐 둔다. 숨김형 버튼으로 되돌리지 않는다(2026-12-03 사용자 결정).

## 반응형 · 줄바꿈 규칙

(2026-12-03 사용자 결정)

- 히어로: 태블릿(641~1024px)은 PC처럼 사진(200px)과 글을 나란히, 모바일(640px 이하)은 작은 사진(104px) 옆에 직함 · 이름을 두고 나머지는 왼쪽 정렬로 아래에 둔다. 연락처 4개는 2×2, 430px 이하에서는 한 줄에 하나씩.
- 사진은 원본을 직접 쓰지 않고 `Photo` 컴포넌트로 넣는다. `scripts/optimize-images.cjs`로 크기별 WebP를 만들고 `app/src/data/photos.ts`에 등록한다. 글자가 있는 캡처는 무손실 WebP로 바꾼다. 원본 파일은 `assets/`에 보관만 한다.
- 프로필 사진은 `profile-byungjun-park-{208,312,400,560,840}.webp` 중 화면에 맞는 것만 받는다. 사진을 바꾸면 다섯 크기를 모두 다시 만들고, 표시 크기를 바꾸면 `HeroSection.tsx`와 `index.html`의 `sizes`를 함께 고친다. 원본 PNG는 보관용이며 화면에서 쓰지 않는다.
- 한국어는 단어 중간에서 끊지 않는다(`base.css`의 `word-break: keep-all`). 제목은 `text-wrap: balance`, 본문은 `pretty`.
- `·` `—` `+` `→` `~`가 줄 맨 앞에 오지 않도록 `t()`가 자동으로 앞 단어에 붙인다(`i18n/glueSeparators.ts`). 데이터에는 평소처럼 띄어 쓰면 된다. 꼭 붙어야 하는 낱말은 `\u00a0`로 잇는다. 강의 · 경력 표의 괄호 설명은 `PhraseText`가 통째로 다음 줄로 넘긴다.
- 734px 이하에서 비교표(강의 · 경력 · 커리큘럼)는 행을 카드처럼 쌓는다.

## 신규 이력 반영 규칙

(결정 근거: `docs/grip/GRIP_REGISTER.md` T3)

- 새 강의·교육 이력은 **강의 표**(`data/teaching.ts`) 최상단에 넣는다. 관련 섹션(예: Mission Critical)에 커리큘럼을 실으면 그 제목에 출처(운영기관 · 발주처 · 시간)를 붙인다.
- **경력 표**(`data/career.ts`) 추가 여부는 건별로 사용자가 정한다. 현재 경력 표에 넣은 건: UD IMPACT(T3). 강의 표에만 두는 건: 모두의연구소(T5).
- 강의 표에는 운영기관(계약 주체)과 발주처만 적고, 캠퍼스 같은 장소는 쓰지 않는다. 예: 운영기관 `UD IMPACT`, 과정명 `SBA(서울경제진흥원) 핀테크 AI PM 과정`(2026-12-03 사용자 결정). 기관명은 바뀐 이름인 **서울경제진흥원**을 쓴다.
- 날짜를 모르는 하위 활동(특강 등)은 별도 행으로 만들지 않고 상위 과정 행 안에 적는다.

## 핵심 역량 섹션 규칙

(2026-12-03 사용자 결정)

- 데이터는 `app/src/data/strengths.ts`. 카드 순서대로 키워드가 제목 아래에 표시된다: Personalized Learning Specialist(Human AX 교육) / AI & IT Engineering Excellence(무장애 엔지니어링) / Tech & Business Trend Insight(진로 멘토링 · 전략 컨설팅).
- 1번 카드는 도구(칩)와 Agent Skills를 따로 적는다. 처음 보는 사람은 스킬 이름을 이해하기 어려우므로, 여기서는 이름 대신 커버리지(범용 생산성 / SW 개발 / 제품 기획 / 교육)로 적고 발행 섹션의 스킬 목록(`#skills`)으로 연결한다.
- 「모두의 창업」 기술멘토 이력은 프로그램명 · 역할 · 컨설팅 범위만 쓴다. 팀 이름, 사업 내용, 멘토링 결과는 기술멘토 서약에 따라 공개하지 않는다.

## 교육 후기 규칙 (재직자 · KDT)

(2026-12-03 사용자 결정)

- 이미지 대신 글자로 보여 준다. 데이터는 `app/src/data/reviews.ts`, 화면은 `LearnerReviews.tsx`(`#satisfaction-evidence`). 예전 만족도 이미지는 소속 팀 · 직급이 보여서 배포하지 않고 `source-docs/evidence/`에 둔다.
- 점수: KT는 **강사 5.0과 강의 4.83을 한 칸에 나란히**(통합 평균을 내지 않고, 5.0만 따로 내세우지도 않는다), 모두의연구소는 **2기수 통합**(만족 이상 96%, 추천 의향 8.5/10). 화면에는 이 점수들만 싣는다.
- 고용24는 후기 문장만 쓴다. 여러 강사의 기수가 섞여 있으므로 본인 기수로 확인된 것만 쓴다.
- 후기는 익명으로, 원문 그대로 발췌한다. 한 사람의 글을 두 사람의 후기처럼 나누어 싣지 않는다.

- KDT 장기과정(`KdtResults.tsx`, `data/kdt.ts`)도 같은 형식으로 항상 펼쳐 둔다. 점수는 공식 만족도 조사 값이고, 원본 캡처 4장은 작은 썸네일로 남겨 눌러서 크게 본다.

## Mission Critical 섹션 규칙

(2026-12-03 사용자 결정)

- 예전 "Fintech AX" 섹션은 UD IMPACT에 핀테크 AI PM 과정을 제안할 때 올린 것이다. 톤을 낮춰 "Mission Critical 도메인에 대한 AX & PM 역량 교육 수행"으로 바꾸고 현업 경력 바로 아래에 이어 붙였다(`MissionCriticalSection.tsx`, `#mission-critical`, 예전 `#fintech-ax` 링크도 동작).
- 현업 경력과 같은 배경(`tile-continued`)에 작은 제목을 쓴다. 핀테크 전용 역량 홍보로 되돌리지 않는다.
- 핀테크 AI PM 과정 커리큘럼은 숨겨 두고 두 번째 카드의 버튼을 누르면 표시한다.

## 발행(Publishing) 섹션 규칙

(결정 근거: `docs/grip/GRIP_REGISTER.md` T4)

- 위치: Mission Critical 다음, 프로젝트 바로 위 (`#publishing`). 내비 라벨 `발행` / `Publishing`.
- 데이터: `app/src/data/publishing.ts` — 뉴스레터 회차는 오래된 순(위→아래 오름차순)으로 두고 새 회차는 배열 끝에 추가하고 글 주소도 `NEWSLETTER_ARTICLES` 끝에 추가(날짜는 한국 시간 기준, LinkedIn 목록의 날짜는 하루 이르게 보일 수 있음), 구독 링크는 `NEWSLETTER_SUBSCRIBE_URL`.
- 뉴스레터 카드 배너(회차 타임라인 왼쪽, 834px 미만에서는 위로 쌓임): `assets/ai-skills-for-everyone-banner.jpg` (1840×855, 원본 PNG를 JPEG 82%로 압축). 배너는 구독 링크로 연결되고, 구독 버튼은 배너 바로 아래에 둔다.
- 스킬셋 제목: "에이전틱 엔지니어링 / 문제해결 종합 스킬셋 정립 및 발행". 원천 목록은 `wild-mental/AI-Skills-for-Everyone/02_wild-mental-skills`.
- **제외 스킬**: `aztks-review`, `grill-it`, `notion-*` 계열, `profile-sum`(T13 — 문서·커리어 카드 제거). 나머지는 종류별 4그룹(작업 기준·문제해결 / 프로덕트 기획·지표 / 개발 협업·운영 하네스 / 수업 소통·학습 지원)에 3개씩 총 12개를 2×2 카드로 넣고, 부제는 "10+ 핵심 스킬 공개"로 표기하며, 각 스킬은 공개 개별 저장소(`github.com/wild-mental/<repo>`)로 링크한다. 수업용 스킬은 5종 중 `ask-wild`·`review-wild`·`submit-wild`만 대표로 싣고 `wild-ax-class-skills` 안의 각 스킬 폴더로 링크한다.
- 섹션 배경 톤은 위아래 섹션과 번갈아(light ↔ parchment) 유지한다.
- 상단 내비 링크를 추가하면 EN 폭을 다시 재고, `styles/nav.css`의 드로어 전환 기준(현재 1099px)을 함께 조정한다.
