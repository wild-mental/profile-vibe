import { EvidenceImageButton } from "@/components/ui/EvidenceImageButton";
import { useLang, useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { renderInlineStrong } from "@/lib/renderInlineStrong";
import { KdtResults } from "./KdtResults";
import { LearnerReviews } from "./LearnerReviews";

/**
 * "교육 & 기술 성과 소개 / Teaching & Engineering Results" — consolidates three evidence blocks:
 *  1. scores and reviews from training for working professionals,
 *  2. one reliability message backed by commit history and a peer recommendation,
 *  3. the KDT long-track program record.
 */
export function AchievementsSection() {
  const t = useT();
  const { lang } = useLang();
  const k = STRINGS.kdt;
  const s = STRINGS.strengths;

  return (
    <section id="achievements" className="tile tile-light">
      <div className="tile-header">
        <span className="eyebrow">{t(k.eyebrow)}</span>
        <h2>{t(k.title)}</h2>
        <p>{t(k.subtitle)}</p>
      </div>

      <div className="tile-container-1100">
        <LearnerReviews />

        <div className="info-card reliability mt-6">
          <h3>
            <i className="bi bi-shield-check" />
            {t(s.reliabilityTitle)}
          </h3>
          <p className="reliability-message">
            {renderInlineStrong(t(s.reliabilityMessage))}
          </p>
          <div className="reliability-evidence">
            <figure>
              <EvidenceImageButton
                natural
                image={{
                  src:
                    lang === "en"
                      ? "/assets/kidsnote-ad-service-commits_en.webp"
                      : "/assets/kidsnote-ad-service-commits.webp",
                  caption: t(s.commitsImageCaption),
                }}
              />
              <figcaption>
                <strong>{t(s.commitsLabel)}</strong>
                {t(s.commitsSummary)}
              </figcaption>
            </figure>
            <figure>
              <EvidenceImageButton
                natural
                image={{
                  src: "/assets/linkedin-recommendation-kakao-kidsnote.webp",
                  caption: t(s.linkedInImageCaption),
                }}
              />
              <figcaption>
                <strong>{t(s.linkedInCardTitle)}</strong>
                {t(s.linkedInQuote)}
              </figcaption>
            </figure>
          </div>
        </div>

        <KdtResults />
      </div>
    </section>
  );
}
