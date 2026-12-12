export type MotifVariant = "home" | "page" | "workshops" | "newsletter" | "about";

const shifts: Record<MotifVariant, string> = {
  home: "translate(8 0)",
  page: "translate(0 6)",
  workshops: "translate(-6 4)",
  newsletter: "translate(4 -8)",
  about: "translate(-4 10)",
};

export function BrandMotif({ variant = "page", className = "" }: { variant?: MotifVariant; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 180"
      className={`pointer-events-none max-h-40 w-40 text-signal sm:max-h-52 sm:w-52 ${className}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.15" transform={shifts[variant]}>
        <path d="M12 128 C 48 40, 92 168, 148 58 C 172 18, 196 72, 208 96" />
        <circle cx="58" cy="46" r="18" />
        <circle cx="168" cy="118" r="8" />
        <path d="M118 22 L142 64 L94 64 Z" />
      </g>
    </svg>
  );
}
