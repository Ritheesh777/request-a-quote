import Image, { type StaticImageData } from "next/image";

/** A photo, and how far across and down it the subject is, so faces and tools are never cropped out. */
export type PhotoSource = { image: StaticImageData; focus: string };

type Props = { photo: PhotoSource; sizes: string; eager?: boolean; className?: string };

/** Fills its parent. The text beside a photo already says what it shows, so screen readers skip it. */
export function Photo({ photo, sizes, eager = false, className = "" }: Props) {
  return (
    <Image
      src={photo.image}
      alt=""
      fill
      sizes={sizes}
      priority={eager}
      placeholder="blur"
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.focus }}
    />
  );
}
