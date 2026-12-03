import { EvidenceImageButton } from "@/components/ui/EvidenceImageButton";
import { ReviewBoard } from "@/components/ui/ReviewBoard";
import { useT } from "@/i18n";
import { STRINGS } from "@/i18n/strings";
import { KDT_BOARD, KDT_EVIDENCE } from "@/data/kdt";

/** KDT long-track record: always visible, with the originals as thumbnails. */
export function KdtResults() {
  const t = useT();
  const k = STRINGS.kdt;

  return (
    <div id="kdt-graduation" className="info-card reviews mt-6">
      <h3>
        <i className="bi bi-mortarboard-fill" />
        {t(k.kdtResultsTitle)}
      </h3>
      <p className="review-lead">{t(k.kdtResultsSubtitle)}</p>

      <ReviewBoard {...t(KDT_BOARD)} />

      <div className="review-originals">
        <span className="review-clients-label">{t(k.originalsLabel)}</span>
        <ul>
          {t(KDT_EVIDENCE).map((image) => (
            <li key={image.src}>
              <EvidenceImageButton image={image} className="is-thumb" />
              <span>{image.caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
