import { PHOTOS, type PhotoName } from "@/data/photos";

type PhotoProps = {
  name: PhotoName;
  alt: string;
  /** Displayed width, as in the HTML `sizes` attribute. */
  sizes: string;
  className?: string;
  /** Different picture for phones (734px and below). */
  phone?: PhotoName;
};

const srcSetOf = (name: PhotoName) =>
  PHOTOS[name].widths.map((w) => `/assets/${name}-${w}.webp ${w}w`).join(", ");

/** Lazy-loaded photo that downloads only the size this screen needs. */
export function Photo({ name, alt, sizes, className, phone }: PhotoProps) {
  const { width, height, widths } = PHOTOS[name];

  const img = (
    <img
      src={`/assets/${name}-${widths[widths.length - 1]}.webp`}
      srcSet={srcSetOf(name)}
      sizes={sizes}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      alt={alt}
      className={className}
    />
  );
  if (!phone) return img;

  return (
    <picture>
      <source
        media="(max-width: 734px)"
        srcSet={srcSetOf(phone)}
        sizes={sizes}
        width={PHOTOS[phone].width}
        height={PHOTOS[phone].height}
      />
      {img}
    </picture>
  );
}
