import Image from "next/image";
import type { SchoolImage } from "@/data/assets";

type Props = {
  image: SchoolImage;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Fill the parent box (parent must be positioned) instead of intrinsic sizing. */
  fill?: boolean;
};

/** next/image wrapper bound to the central asset manifest (dimensions, blur placeholder, alt text). */
export function Photo({ image, sizes, className = "", imgClassName = "", priority, fill = true }: Props) {
  if (!fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className={`${className} ${imgClassName}`}
      />
    );
  }
  const positioned = className.split(" ").some((c) => ["absolute", "!absolute", "fixed"].includes(c));
  return (
    <div className={`${positioned ? "" : "relative"} overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
