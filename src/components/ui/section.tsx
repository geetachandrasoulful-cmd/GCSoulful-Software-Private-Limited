import { cn } from "@/lib/utils";

type Tone = "light" | "white" | "cream" | "dark" | "forest";

const tones: Record<Tone, string> = {
  light: "bg-cream-50 text-ink",
  white: "bg-white text-ink",
  cream: "bg-cream-100 text-ink",
  dark: "bg-forest-900 text-cream-100",
  forest: "bg-forest-800 text-cream-100",
};

export function Section({
  id,
  tone = "light",
  className,
  children,
  size = "default",
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  size?: "default" | "compact";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        size === "compact" ? "py-14 sm:py-16" : "py-20 sm:py-24 lg:py-28",
        tones[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}
