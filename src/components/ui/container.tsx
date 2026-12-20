import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  const widths = {
    default: "max-w-7xl",
    wide: "max-w-[85rem]",
    narrow: "max-w-4xl",
  };
  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", widths[size], className)}>{children}</div>
  );
}
