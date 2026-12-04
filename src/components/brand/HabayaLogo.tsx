import Image from "next/image";
import Link from "next/link";

interface HabayaLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function HabayaLogo({
  variant = "dark",
  className = "",
}: HabayaLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label="HABAYA Home"
      className={`inline-flex items-center group focus-visible:rounded-md ${
        isLight
          ? "rounded-md bg-white px-3.5 py-2 shadow-xs transition-transform duration-200 hover:scale-[1.01]"
          : "transition-opacity duration-200 hover:opacity-90"
      } ${className}`}
    >
      <Image
        src="/images/logo.png"
        alt="HABAYA"
        width={1584}
        height={350}
        priority
        className="h-8 w-auto sm:h-9 object-contain"
      />
    </Link>
  );
}
