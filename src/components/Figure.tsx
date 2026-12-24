import Image from "next/image";
import type { Photo } from "@/data/photos";

interface Props {
  photo: Photo & { credit?: string };
  /** Tailwind aspect or height classes for the frame. */
  frame: string;
  sizes: string;
  /** Tailwind object-position class. */
  position?: string;
  className?: string;
  /** Above the fold: load at once. */
  eager?: boolean;
  /** Extra classes for the credit line, e.g. padding on full-width photos. */
  creditClassName?: string;
}

/** A photo in a fixed frame, with its credit line when it has one. */
export function Figure({ photo, frame, sizes, position = "", className = "", eager, creditClassName = "" }: Props) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-mist ${frame}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className={`object-cover ${position}`}
        />
      </div>
      {photo.credit && <figcaption className={`small mt-3 ${creditClassName}`}>{photo.credit}</figcaption>}
    </figure>
  );
}
