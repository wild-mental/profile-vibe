import { PHOTOS, type PhotoName } from "@/data/photos";

type PhotoProps = {
  name: PhotoName;
  alt: string;
  /** Displayed width, as in the HTML `sizes` attribute. */
  sizes: string;
  className?: string;
};

/** Lazy-loaded photo that downloads only the size this screen needs. */
export function Photo({ name, alt, sizes, className }: PhotoProps) {
  const { width, height, widths } = PHOTOS[name];
  const url = (w: number) => `/assets/${name}-${w}.webp`;

  return (
    <img
      src={url(widths[widths.length - 1])}
      srcSet={widths.map((w) => `${url(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      alt={alt}
      className={className}
    />
  );
}
