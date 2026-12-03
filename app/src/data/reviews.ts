import type { Localized } from "@/i18n";

/**
 * Learner feedback from courses I taught. Aggregate scores and anonymous
 * excerpts only: never add names, emails, teams or job titles.
 *
 * - KT: instructor and course satisfaction, always shown side by side.
 * - Modulabs: my own end-of-course survey, cohorts 2 and 5 combined.
 * - Work24: text reviews only, and only those confirmed to be about my cohorts.
 *
 * Korean quotes are verbatim excerpts; English ones are translations.
 */
export const REVIEW_SCORES: Localized<
  readonly {
    /** `name` tells the figures apart when one tile holds more than one. */
    values: readonly { value: string; unit: string; name?: string }[];
    label: string;
    source: string;
  }[]
> = {
  ko: [
    {
      values: [
        { value: "5.0", unit: "/ 5", name: "강사" },
        { value: "4.83", unit: "/ 5", name: "강의" },
      ],
      label: "강사 & 강의\u00a0만족도",
      source: "KT 재직자 과정",
    },
    {
      values: [{ value: "96", unit: "%" }],
      label: "2기수 통합 과정 만족도 (‘만족’\u00a0이상)",
      source: "모두의연구소 AI 서비스 기획/개발 과정",
    },
    {
      values: [{ value: "8.5", unit: "/ 10" }],
      label: "2기수 통합 동료 · 지인 추천\u00a0의향",
      source: "모두의연구소 AI 서비스 기획/개발 과정",
    },
  ],
  en: [
    {
      values: [
        { value: "5.0", unit: "/ 5", name: "Instructor" },
        { value: "4.83", unit: "/ 5", name: "Course" },
      ],
      label: "Instructor & course\u00a0satisfaction",
      source: "KT in-service training",
    },
    {
      values: [{ value: "96", unit: "%" }],
      label: "“Satisfied” or better, two cohorts\u00a0combined",
      source: "Modulabs AI Service Planning & Development",
    },
    {
      values: [{ value: "8.5", unit: "/ 10" }],
      label: "Willingness to recommend, two cohorts\u00a0combined",
      source: "Modulabs AI Service Planning & Development",
    },
  ],
};

export const FEATURED_REVIEW: Localized<{ text: string; source: string }> = {
  ko: {
    text: "내가 만난 선생님중 최고의 선생님. 아낌없이\u00a0알려주신\u00a0강의\u00a0덕분에 정말 많이 성장할수\u00a0있었다.",
    source: "고용24 수강후기 · 모두의연구소 과정",
  },
  en: {
    text: "The best teacher I have ever met. Thanks\u00a0to\u00a0lectures that held nothing back, I was able to grow so\u00a0much.",
    source: "Work24 course review · Modulabs program",
  },
};

export const REVIEW_THEMES: Localized<
  readonly {
    icon: string;
    title: string;
    reviews: readonly { text: string; source: string }[];
  }[]
> = {
  ko: [
    {
      icon: "bi-arrow-repeat",
      title: "일하는 방식의 변화",
      reviews: [
        {
          text: "AI에 대한 막연한 두려움을, 직접 활용해 무언가를 만들어내는 자신감으로 바꿔주는\u00a0과정",
          source: "모두의연구소 5기",
        },
        {
          text: "지금 업무에도 잘 적용해서 사용하고\u00a0있습니다.",
          source: "모두의연구소 5기",
        },
      ],
    },
    {
      icon: "bi-layers",
      title: "깊이와 노하우",
      reviews: [
        {
          text: "독자적인 노하우를 담은 작업 레시피와 기술적 사상을 소개해 주셔서 하루하루 강의듣는게 너무 소중하고 가치있는\u00a0시간들이었습니다.",
          source: "모두의연구소 5기",
        },
        {
          text: "전체적인 실제 작업이 어떻게 흘러가는지 이해할 수 있는 강의는 이 강의가\u00a0유일하다.",
          source: "모두의연구소 2기",
        },
      ],
    },
    {
      icon: "bi-tools",
      title: "실습과 전달력",
      reviews: [
        {
          text: "실제 카프카 클러스터를 구성해보면서 동작 원리에 대한 이해가 많이\u00a0되었습니다",
          source: "KT 재직자 과정",
        },
        {
          text: "지금까지 수강한 강의중 가장\u00a0좋았습니다",
          source: "KT 재직자 과정",
        },
      ],
    },
  ],
  en: [
    {
      icon: "bi-arrow-repeat",
      title: "A new way of working",
      reviews: [
        {
          text: "A course that turns a vague fear of AI into the confidence to use it and make something\u00a0yourself",
          source: "Modulabs, cohort 5",
        },
        {
          text: "I am applying it well in my current\u00a0work.",
          source: "Modulabs, cohort 5",
        },
      ],
    },
    {
      icon: "bi-layers",
      title: "Depth and know-how",
      reviews: [
        {
          text: "You shared working recipes full of your own know\u2011how and technical thinking, so every day of class was precious and\u00a0valuable.",
          source: "Modulabs, cohort 5",
        },
        {
          text: "This is the only course that let me understand how the real work flows from end to\u00a0end.",
          source: "Modulabs, cohort 2",
        },
      ],
    },
    {
      icon: "bi-tools",
      title: "Hands-on and clear",
      reviews: [
        {
          text: "Building an actual Kafka cluster really helped me understand how it\u00a0works",
          source: "KT in-service training",
        },
        {
          text: "The best course I have taken so\u00a0far",
          source: "KT in-service training",
        },
      ],
    },
  ],
};
