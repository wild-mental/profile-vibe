import { Timeline } from "@/components/ui/Timeline";
import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { CERTIFICATIONS, EDUCATION } from "@/data/about";

/**
 * Education & certification timelines, always visible as a full-width row under
 * the hero columns. Carries the `#about` anchor for the global nav "About" link.
 */
export function HeroCredentials() {
  const t = useT();

  return (
    <section
      id="about"
      className="hero-credentials"
      aria-label={t(STRINGS.about.title)}
    >
      <div className="hero-credentials-column">
        <h3>
          <i className="bi bi-mortarboard-fill" />
          {t(STRINGS.about.educationCardTitle)}
        </h3>
        <Timeline items={t(EDUCATION)} />
      </div>
      <div className="hero-credentials-column">
        <h3>
          <i className="bi bi-patch-check-fill" />
          {t(STRINGS.about.certCardTitle)}
        </h3>
        <Timeline items={t(CERTIFICATIONS)} />
      </div>
    </section>
  );
}
