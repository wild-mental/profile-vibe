import { Fragment } from "react";
import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  KAKAO_URL,
  LINKEDIN_URL,
} from "@/data/nav";
import { renderInlineStrong } from "@/lib/renderInlineStrong";
import { HeroCredentials } from "./HeroCredentials";

/** Square WebP crops; `sizes` below mirrors the photo widths in hero.css. */
const PHOTO_SRCSET = [208, 312, 400, 560, 840]
  .map((w) => `/assets/profile-byungjun-park-${w}.webp ${w}w`)
  .join(", ");

export function HeroSection() {
  const t = useT();

  return (
    <header id="top" className="hero tile-light">
      <div className="hero-grid">
        <div className="hero-photo">
          <img
            src="/assets/profile-byungjun-park-560.webp"
            srcSet={PHOTO_SRCSET}
            sizes="(max-width: 640px) 104px, (max-width: 1024px) 200px, 280px"
            width={560}
            height={560}
            fetchPriority="high"
            alt={t(STRINGS.hero.profilePhotoAlt)}
            className="profile-photo"
          />
        </div>
        <div className="hero-text">
          <span className="hero-eyebrow">{t(STRINGS.hero.eyebrow)}</span>
          <h1>
            {t(STRINGS.hero.nameKr)}
            <span className="name-roman">{t(STRINGS.hero.nameEn)}</span>
          </h1>
          <p className="tagline">
            <span className="tagline-line">
              {/* A finished sentence keeps its break on mobile; others reflow. */}
              {t(STRINGS.hero.tagline).map((line, i, lines) => (
                <Fragment key={line}>
                  {i > 0 ? (
                    <>
                      {" "}
                      <br
                        className={
                          lines[i - 1].endsWith(".")
                            ? undefined
                            : "hero-br-wide"
                        }
                      />
                    </>
                  ) : null}
                  <span className={i === 0 ? "tagline-message" : undefined}>
                    {renderInlineStrong(line)}
                  </span>
                </Fragment>
              ))}
            </span>
            <span className="tagline-line tagline-subline">
              {renderInlineStrong(t(STRINGS.hero.taglineProof).join("\u00a0· "))}
            </span>
          </p>

          <ul className="contact-list">
            <li>
              <i className="bi bi-linkedin" />
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/pbjworking
              </a>
            </li>
            <li>
              <i className="bi bi-github" />
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/wild-mental
              </a>
            </li>
            <li>
              <i className="bi bi-envelope-fill" />
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
            <li>
              <i className="bi bi-chat-fill" />
              <a
                href={KAKAO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(STRINGS.hero.kakaoLabel)}
              >
                Kakao · pbjworking
              </a>
            </li>
          </ul>
        </div>

        <HeroCredentials />
      </div>
    </header>
  );
}
