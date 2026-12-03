import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { STRENGTH_CARDS } from "@/data/strengths";
import { renderInlineStrong } from "@/lib/renderInlineStrong";

export function StrengthsSection() {
  const t = useT();
  const s = STRINGS.strengths;
  const cards = t(STRENGTH_CARDS);

  return (
    <section id="strengths" className="tile tile-parchment">
      <div className="tile-header">
        <span className="eyebrow">{t(s.eyebrow)}</span>
        <h2>{t(s.title)}</h2>
        <div className="strengths-pills">
          {cards.map((card) => (
            <span key={card.keyword} className="strengths-pill">
              {card.keyword}
            </span>
          ))}
        </div>
      </div>

      <div className="tile-container-1100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div key={card.keyword} className="highlight-card">
              <h3>{renderInlineStrong(card.title)}</h3>
              <ul>
                {card.items.map((item) => (
                  <li key={item.lead}>
                    <span className="lead-line">{item.lead}</span>
                    {item.subs.map(({ text, href }) =>
                      href ? (
                        <a
                          key={text}
                          href={href}
                          className="sub-line sub-line-link"
                        >
                          {renderInlineStrong(text)}
                          <i className="bi bi-arrow-down-circle" />
                        </a>
                      ) : (
                        <span key={text} className="sub-line">
                          {renderInlineStrong(text)}
                        </span>
                      ),
                    )}
                    {item.chips ? (
                      <div className="mt-2">
                        {item.chips.map((chip) => (
                          <span key={chip} className="stack-chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {item.skillAreas ? (
                      <div className="mt-2">
                        {item.skillAreas.map((area) => (
                          <span key={area} className="stack-chip is-skill">
                            {area}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
