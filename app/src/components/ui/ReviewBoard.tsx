import type { ReviewBoardData } from "@/types";
import { PhraseText } from "./PhraseText";

/** Score tiles, one featured quote, then quotes grouped by theme. */
export function ReviewBoard({ scores, featured, themes }: ReviewBoardData) {
  return (
    <>
      <dl className={`review-scores${scores.length === 4 ? " has-four" : ""}`}>
        {scores.map((score) => (
          <div key={score.label}>
            <dt>
              {score.label}
              <span>{score.source}</span>
            </dt>
            <dd>
              {score.values.map(({ value, unit, name }) => (
                <span key={name ?? value}>
                  {name ? <em>{name}</em> : null}
                  <b>
                    {value}
                    <small>{unit}</small>
                  </b>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <figure className="review-featured">
        <blockquote>“{featured.text}”</blockquote>
        <figcaption>
          <PhraseText>{featured.source}</PhraseText>
        </figcaption>
      </figure>

      <div className="review-themes">
        {themes.map((theme) => (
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
    </>
  );
}
