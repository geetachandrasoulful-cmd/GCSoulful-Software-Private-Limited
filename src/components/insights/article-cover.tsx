import { PhotoVisual } from "@/components/ui/photo";
import { articlePhotos } from "@/content/photos";
import { cn } from "@/lib/utils";

export function ArticleCover({
  category,
  className,
  label,
}: {
  category: string;
  className?: string;
  label?: string;
}) {
  const photo = articlePhotos[category] ?? articlePhotos["Data & Analytics"];
  return (
    <PhotoVisual
      src={photo.src}
      alt={label ?? photo.alt}
      className={cn("aspect-[16/8] w-full rounded-none ring-0", className)}
    />
  );
}
