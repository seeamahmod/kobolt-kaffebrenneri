import { imageFiles, type ImageName } from "../data/images";

type ImgProps = { name: ImageName; alt: string; className?: string; priority?: boolean };

export function Img({ name, alt, className, priority }: ImgProps) {
  const { src, phone, width, height, focus } = imageFiles(name);
  return (
    <picture className="contents">
      {phone && <source media="(max-width: 700px)" srcSet={phone} />}
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        className={className} style={focus ? { objectPosition: focus } : undefined}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}

type PhotoProps = ImgProps & {
  /** Speed of the photo inside its frame, from the Figma layer name. Without it the photo settles in scale instead. */
  drift?: number;
  still?: boolean;
  position?: string;
};

/** Photo cropped to a 4px frame. Size and shape come from `className`. */
export function Photo({ drift, still, className = "", position = "", ...img }: PhotoProps) {
  const effect = still ? {} : drift ? { "data-parallax-img": drift } : { "data-scale": "" };
  return (
    <div {...effect} className={`relative overflow-hidden rounded-card bg-frost ${className}`}>
      <Img {...img} className={`absolute inset-0 size-full max-w-none object-cover ${position}`} />
    </div>
  );
}
