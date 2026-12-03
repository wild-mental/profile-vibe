import { ReviewBoard } from "@/components/ui/ReviewBoard";
import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { FEATURED_REVIEW, REVIEW_SCORES, REVIEW_THEMES } from "@/data/reviews";

/** Scores and anonymous quotes from training for working professionals. */
export function LearnerReviews() {
  const t = useT();
  const s = STRINGS.reviews;

  return (
    <div id="satisfaction-evidence" className="info-card reviews">
      <h3>
        <i className="bi bi-bar-chart-line-fill" />
        {t(s.title)}
      </h3>

      <ReviewBoard
        scores={t(REVIEW_SCORES)}
        featured={t(FEATURED_REVIEW)}
        themes={t(REVIEW_THEMES)}
      />

      <div className="review-clients">
        <span className="review-clients-label">{t(s.clientsLabel)}</span>
        <p>
          {t(s.clients)}
          <br />
          {t(s.clientsGlobal)}
        </p>
      </div>
    </div>
  );
}
