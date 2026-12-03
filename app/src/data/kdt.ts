import type { Localized } from "@/i18n";
import type { EvidenceImage, ReviewBoardData } from "@/types";

/**
 * Sahmyook University KDT, 1,000 hours, both cohorts taught in full. Scores come
 * from the official course survey shown in {@link KDT_EVIDENCE}; every quote is a
 * verbatim excerpt from a different learner (English ones are translations).
 */
export const KDT_BOARD: Localized<ReviewBoardData> = {
  ko: {
    scores: [
      {
        values: [{ value: "100", unit: "%" }],
        label: "2기수 연속 수료율",
        source: "최초 등록자 전원 수료",
      },
      {
        values: [{ value: "100", unit: "%" }],
        label: "교육과정 추천",
        source: "만족도 조사 응답자 전원\u00a0추천",
      },
      {
        values: [
          { value: "4.8", unit: "/ 5", name: "2024" },
          { value: "4.7", unit: "/ 5", name: "2025" },
        ],
        label: "과정 평균 만족도",
        source: "고용24 공식 만족도 조사",
      },
      {
        values: [
          { value: "4.9", unit: "/ 5", name: "2024" },
          { value: "5.0", unit: "/ 5", name: "2025" },
        ],
        label: "교강사 만족도",
        source: "고용24 공식 만족도 조사",
      },
    ],
    featured: {
      text: "9개월\u00a0동안\u00a0함께하면서 2년동안 배운 것 같은 기분이 들 정도로, 컴팩트한\u00a0훈련과정이었습니다. 이\u00a0수업은 죽을\u00a0때까지 기억에 남을\u00a0것\u00a0같습니다",
      source: "2024년 수강생",
    },
    themes: [
      {
        icon: "bi-graph-up-arrow",
        title: "눈에 띄는 성장",
        reviews: [
          {
            text: "훈련과정 수료 후에는 코딩 실력과 협업 능력이 눈에 띄게\u00a0발전했습니다.",
            source: "2024년 수강생",
          },
          {
            text: "수강 수료 전과 후의 차이점이 명확한 훈련이었습니다. 정말 많은 기술 성장을\u00a0했습니다!",
            source: "2025년 수강생",
          },
        ],
      },
      {
        icon: "bi-briefcase",
        title: "현업 중심 커리큘럼",
        reviews: [
          {
            text: "해당 내용이 현업을 기준으로 어떻게 적용이 되는지, 왜 이 내용이 중요한지 등을 매우 타당한 이유와 근거로 알기 쉬운 방식으로 설명을\u00a0해주어",
            source: "2024년 수강생",
          },
          {
            text: "체계적인 커리큘럼과 전문적 지식, 대학교에서 접하지 못할 현업과 관련된 부분들 정말 많이\u00a0배웠습니다.",
            source: "2025년 수강생",
          },
        ],
      },
      {
        icon: "bi-person-heart",
        title: "세심한 지도",
        reviews: [
          {
            text: "실무 중심의 깊이 있는 지식뿐 아니라, 백엔드 개발자로서 가져야 할 문제 해결 능력과 직업적인 태도까지 세심하게 가르쳐\u00a0주셨습니다.",
            source: "2024년 수강생",
          },
          {
            text: "강사님의 강의 퀄리티가 매우 좋았으며, 프로젝트 위주 진행이\u00a0좋았다.",
            source: "2024년 수강생",
          },
        ],
      },
    ],
  },
  en: {
    scores: [
      {
        values: [{ value: "100", unit: "%" }],
        label: "Graduation, two cohorts in a\u00a0row",
        source: "All initial enrollees",
      },
      {
        values: [{ value: "100", unit: "%" }],
        label: "Would recommend",
        source: "Every survey\u00a0respondent",
      },
      {
        values: [
          { value: "4.8", unit: "/ 5", name: "2024" },
          { value: "4.7", unit: "/ 5", name: "2025" },
        ],
        label: "Average course satisfaction",
        source: "Official Work24 survey",
      },
      {
        values: [
          { value: "4.9", unit: "/ 5", name: "2024" },
          { value: "5.0", unit: "/ 5", name: "2025" },
        ],
        label: "Instructor satisfaction",
        source: "Official Work24 survey",
      },
    ],
    featured: {
      text: "It was so compact that nine months together felt like two years of learning. I will remember this class until the day I\u00a0die.",
      source: "2024 learner",
    },
    themes: [
      {
        icon: "bi-graph-up-arrow",
        title: "Visible growth",
        reviews: [
          {
            text: "After completing the program, my coding and collaboration skills improved\u00a0noticeably.",
            source: "2024 learner",
          },
          {
            text: "The difference between before and after was clear. I grew so much\u00a0technically!",
            source: "2025 learner",
          },
        ],
      },
      {
        icon: "bi-briefcase",
        title: "Industry-grounded curriculum",
        reviews: [
          {
            text: "Explained in an easy way, with sound reasons, how each topic applies in real work and why it\u00a0matters",
            source: "2024 learner",
          },
          {
            text: "A systematic curriculum and expert knowledge. I learned so much about real work that university does not\u00a0cover.",
            source: "2025 learner",
          },
        ],
      },
      {
        icon: "bi-person-heart",
        title: "Attentive teaching",
        reviews: [
          {
            text: "Taught with care not only deep, practical knowledge but also the problem-solving skills and professional attitude a backend developer\u00a0needs.",
            source: "2024 learner",
          },
          {
            text: "The quality of the lectures was excellent, and I liked the project-based\u00a0approach.",
            source: "2024 learner",
          },
        ],
      },
    ],
  },
};

const DIR =
  "/pages/assets/2024-2025년-kdt-장기과정-2기수-연속-100-수료";

const evidence = (file: string, caption: string): EvidenceImage => ({
  src: `${DIR}/${file}.webp`,
  thumb: `${DIR}/${file}-thumb.webp`,
  caption,
});

/** Original screenshots, shown as small thumbnails that open full size. */
export const KDT_EVIDENCE: Localized<readonly EvidenceImage[]> = {
  ko: [
    evidence("kdt-2024-satisfaction-survey", "2024년 만족도 조사"),
    evidence("kdt-2024-student-reviews", "2024년 수강 후기"),
    evidence("kdt-2025-satisfaction-survey", "2025년 만족도 조사"),
    evidence("kdt-2025-student-reviews", "2025년 수강 후기"),
  ],
  en: [
    evidence("kdt-2024-satisfaction-survey", "2024 survey"),
    evidence("kdt-2024-student-reviews", "2024 reviews"),
    evidence("kdt-2025-satisfaction-survey", "2025 survey"),
    evidence("kdt-2025-student-reviews", "2025 reviews"),
  ],
};
