import { useId, useState } from "react";
import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { renderInlineStrong } from "@/lib/renderInlineStrong";

const DOMAIN_CHIPS = [
  "Compliance",
  "Security",
  "Reliability",
  "ISMS-P",
  "MSA · EKS",
] as const;

const METHOD_CHIPS = [
  "JTBD",
  "Porter's Five Forces",
  "Value Chain",
  "LLM Prompt",
  "Multi-Agent",
  "PRD",
] as const;

/**
 * Follow-up to the career table: AX & PM training for regulated, high-stakes
 * domains. The sample curriculum stays hidden until its button in card 2 is used.
 */
export function MissionCriticalSection() {
  const t = useT();
  const s = STRINGS.missionCritical;
  const curriculum = t(s.curriculum);
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const curriculumId = useId();

  return (
    <section id="mission-critical" className="tile tile-light tile-continued">
      {/* Keeps previously shared #fintech-ax links working. */}
      <span id="fintech-ax" className="block scroll-mt-[92px]" />
      <div className="tile-header">
        <span className="eyebrow">{t(s.eyebrow)}</span>
        <h2>{t(s.title)}</h2>
        <p>{t(s.subtitle)}</p>
      </div>

      <div className="tile-container-1100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="highlight-card">
            <div className="icon-circle">
              <i className="bi bi-bank" />
            </div>
            <h3>{t(s.card1Title)}</h3>
            <ul>
              <li>
                <span className="lead-line">{t(s.card1Item1Lead)}</span>
                <a href="#project-hana" className="sub-line sub-line-link">
                  {renderInlineStrong(t(s.card1Item1Sub))}
                  <i className="bi bi-arrow-down-circle" />
                </a>
              </li>
              <li>
                <span className="lead-line">{t(s.card1Item2Lead)}</span>
                <a href="#project-axia" className="sub-line sub-line-link">
                  {renderInlineStrong(t(s.card1Item2Sub))}
                  <i className="bi bi-arrow-down-circle" />
                </a>
              </li>
            </ul>
            <div className="mt-2">
              {DOMAIN_CHIPS.map((chip) => (
                <span key={chip} className="stack-chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="highlight-card">
            <div className="icon-circle">
              <i className="bi bi-graph-up-arrow" />
            </div>
            <h3>{t(s.card2Title)}</h3>
            <ul>
              <li>
                <span className="lead-line">{t(s.card2Item1Lead)}</span>
                <a href="#project-kakao" className="sub-line sub-line-link">
                  {renderInlineStrong(t(s.card2Item1Sub))}
                  <i className="bi bi-arrow-down-circle" />
                </a>
              </li>
              <li>
                <span className="lead-line">{t(s.card2Item2Lead)}</span>
                <span className="sub-line">{t(s.card2Item2Sub)}</span>
              </li>
            </ul>
            <button
              type="button"
              className="disclosure-toggle mt-6"
              aria-expanded={curriculumOpen}
              aria-controls={curriculumId}
              onClick={() => setCurriculumOpen((v) => !v)}
            >
              {t(curriculumOpen ? s.curriculumHide : s.curriculumShow)}
              <i
                className={`bi bi-chevron-down disclosure-chevron${curriculumOpen ? " is-open" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Right after card 2 on stacked layouts; below the row of cards on desktop. */}
          <div
            id={curriculumId}
            className="info-card lg:col-span-3 lg:order-last"
            hidden={!curriculumOpen}
          >
            <h3>
              <i className="bi bi-mortarboard-fill" />
              {t(s.curriculumTitle)}
            </h3>
            <div className="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th style={{ width: "28%" }}>
                      {t(s.curriculumHeaderModule)}
                    </th>
                    <th>{t(s.curriculumHeaderTopic)}</th>
                  </tr>
                </thead>
                <tbody>
                  {curriculum.map((row) => (
                    <tr key={row.module}>
                      <td>
                        <strong>{row.module}</strong>
                      </td>
                      <td>{row.topic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="highlight-card">
            <div className="icon-circle">
              <i className="bi bi-diagram-3" />
            </div>
            <h3>{t(s.card3Title)}</h3>
            <ul>
              <li>
                <span className="lead-line">{t(s.card3Item1Lead)}</span>
                <span className="sub-line">
                  {renderInlineStrong(t(s.card3Item1Sub))}
                </span>
              </li>
              <li>
                <span className="lead-line">{t(s.card3Item2Lead)}</span>
                <span className="sub-line">{t(s.card3Item2Sub)}</span>
              </li>
            </ul>
            <div className="mt-2">
              {METHOD_CHIPS.map((chip) => (
                <span key={chip} className="stack-chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
