import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { FEATURED_REVIEW, REVIEW_SCORES, REVIEW_THEMES } from "@/data/reviews";

/** Scores and anonymous quotes from training for working professionals. */
export function LearnerReviews() {
  const t = useT();
  const s = STRINGS.reviews;
  const featured = t(FEATURED_REVIEW);

  return (
    <div id="satisfaction-evidence" className="info-card reviews">
      <h3>
        <i className="bi bi-bar-chart-line-fill" />
        {t(s.title)}
      </h3>

      <dl className="review-scores">
        {t(REVIEW_SCORES).map((score) => (
          <div key={score.label}>
            <dt>
              {score.label}
              <span>{score.source}</span>
            </dt>
            <dd>
              {score.values.map(({ value, unit, name }) => (
                <span key={value}>
                  {name ? <em>{name}</em> : null}
                  {value}
                  <small>{unit}</small>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <figure className="review-featured">
        <blockquote>“{featured.text}”</blockquote>
        <figcaption>{featured.source}</figcaption>
      </figure>

      <div className="review-themes">
        {t(REVIEW_THEMES).map((theme) => (
          <section key={theme.title}>
            <h4>
              <i className={`bi ${theme.icon}`} aria-hidden="true" />
              {theme.title}
            </h4>
            {theme.reviews.map((review) => (
              <figure key={review.text}>
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.source}</figcaption>
              </figure>
            ))}
          </section>
        ))}
      </div>

      <div className="review-clients">
        <span className="review-clients-label">{t(s.clientsLabel)}</span>
        <p>
          {t(s.clients)}
          <br />
          {t(s.clientsGlobal)}
        </p>
      </div>
      <p className="review-note">{t(s.note)}</p>
    </div>
  );
}
