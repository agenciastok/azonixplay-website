import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-10 w-auto" }: LogoProps) {
  return (
    <img
      src="/brand/azonix-play.png"
      alt="Azonix Play"
      width={549}
      height={146}
      className={cn("object-contain", className)}
    />
  );
}
