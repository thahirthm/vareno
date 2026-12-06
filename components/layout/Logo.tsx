import Image from "next/image";
import Link from "next/link";

export function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link href="/" aria-label="VARENO DEVELOPERS — home" className={`inline-flex shrink-0 ${className}`}>
      <Image
        src={variant === "dark" ? "/logo/vareno-dark.png" : "/logo/vareno-white.png"}
        alt="VARENO DEVELOPERS"
        width={900}
        height={variant === "dark" ? 244 : 284}
        priority
        className="h-full w-auto"
      />
    </Link>
  );
}
