import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Real photographic imagery (Unsplash licence). Local files in public/images
 * so the site has no runtime dependency on a third-party CDN.
 */
export function PhotoVisual({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] bg-forest-800 ring-1 ring-forest-800/20",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
