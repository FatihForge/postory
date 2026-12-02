import Link from "next/link";

interface LogoProps {
  compact?: boolean;
  stacked?: boolean;
  className?: string;
}

export function Logo({
  compact = false,
  stacked = false,
  className = "",
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Postory Home"
      className={`inline-flex items-center group focus:outline-none ${
        stacked ? "flex-col gap-1" : "flex-row gap-2"
      } ${className}`}
    >
      <span className="inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          width={compact ? "24" : "28"}
          height={compact ? "24" : "28"}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect width="64" height="64" rx="18" fill="#14171A" />
          <path
            d="M22 46V18H35.5C41.5751 18 46 22.4772 46 28C46 33.5228 41.5751 38 35.5 38H22"
            stroke="#FFFFFF"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`font-extrabold tracking-[0.14em] text-[#14171A] uppercase ${
          stacked ? "text-[10px]" : compact ? "text-xs" : "text-sm"
        }`}
      >
        POSTORY
      </span>
    </Link>
  );
}
