import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import type { PhotoName } from "@/data/photos";
import type { ProjectBandPhoto, ProjectBandTone } from "@/types";

const BAND_PHOTOS: Record<Exclude<ProjectBandPhoto, "starfield">, PhotoName> = {
  lecture: "band-photo-hana-linux-training",
  workshop: "band-photo-koica-srilanka-workshop",
  overseas: "band-photo-kpc-sw-global",
  railway: "band-art-railway-wide",
  mail: "band-art-mail-wide",
  research: "band-art-research-wide",
  maker: "band-art-maker-wide",
};

/** Generated artwork; the comic ones stay bright and carry their own labels. */
const BAND_ART: ProjectBandPhoto[] = ["railway", "mail", "research", "maker"];
const BAND_COMICS: ProjectBandPhoto[] = ["railway", "mail", "research"];

/** The photo covers a tall band, so it is drawn wider than the screen. */
const BAND_SIZES = "(max-width: 734px) 560px, max(100vw, 1800px)";

type ProjectBandProps = {
  id?: string;
  num: string;
  org: string;
  title: ReactNode;
  tone?: ProjectBandTone;
  photo?: ProjectBandPhoto;
  short?: boolean;
  hasChart?: boolean;
  children: ReactNode;
};

export function ProjectBand({
  id,
  num,
  org,
  title,
  tone = "base",
  photo = "starfield",
  short,
  hasChart,
  children,
}: ProjectBandProps) {
  const isArt = BAND_ART.includes(photo);
  const isComic = BAND_COMICS.includes(photo);
  const classes = [
    "project-band",
    tone === "tone-2" ? "tone-2" : "",
    tone === "tone-3" ? "tone-3" : "",
    short ? "short" : "",
    hasChart ? "has-chart" : "",
    isArt ? `has-art art-${photo}` : "",
    isComic ? "has-comic" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={classes}>
      {photo !== "starfield" ? (
        <Photo
          name={BAND_PHOTOS[photo]}
          alt=""
          sizes={BAND_SIZES}
          className={["band-photo", isArt ? "band-art" : "", isComic ? "band-comic" : ""]
            .filter(Boolean)
            .join(" ")}
        />
      ) : null}
      <div className="project-content">
        <div className="project-meta-row">
          <span className="project-num">{num}</span>
          <span className="project-org">{org}</span>
        </div>
        <h3 className="project-title">{title}</h3>
        <div className="project-body">{children}</div>
      </div>
    </section>
  );
}
