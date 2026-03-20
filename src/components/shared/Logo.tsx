interface LogoProps {
  variant?: "full" | "stacked" | "icon";
  colorMode?: "color" | "mono-dark" | "mono-light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { icon: 32, fontSize: 14, subSize: 9 },
  md: { icon: 48, fontSize: 20, subSize: 12 },
  lg: { icon: 64, fontSize: 28, subSize: 16 },
};

export default function Logo({
  variant = "full",
  colorMode = "color",
  size = "md",
  className = "",
}: LogoProps) {
  const s = sizes[size];
  const primary = colorMode === "color" ? "#0D7C66" : colorMode === "mono-light" ? "#FFFFFF" : "#1A1A2E";
  const accent = colorMode === "color" ? "#F59E0B" : primary;
  const textColor = colorMode === "mono-light" ? "#FFFFFF" : "#1A1A2E";

  const IconSVG = (
    <svg
      width={s.icon}
      height={s.icon}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left hand */}
      <path
        d="M8 38c0-8 4-16 10-20c2-1.5 3 0 2 2c-2 4-4 10-4 18c0 4 2 7 5 8"
        stroke={primary}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right hand */}
      <path
        d="M56 38c0-8-4-16-10-20c-2-1.5-3 0-2 2c2 4 4 10 4 18c0 4-2 7-5 8"
        stroke={primary}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Central figure (person) */}
      <circle cx="32" cy="20" r="6" fill={accent} />
      {/* Body */}
      <path
        d="M32 26v12"
        stroke={primary}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Arms reaching out */}
      <path
        d="M32 30l-8 4M32 30l8 4"
        stroke={primary}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Wheelchair wheel */}
      <circle
        cx="32"
        cy="44"
        r="9"
        stroke={primary}
        strokeWidth="2.5"
        fill="none"
      />
      {/* Wheelchair spokes */}
      <path
        d="M32 35v9M26 41l6 3M38 41l-6 3"
        stroke={primary}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Heart above hands */}
      <path
        d="M32 10c-1-2-4-3-5-1s0 4 5 7c5-3 6-5 5-7s-4-1-5 1z"
        fill={accent}
        opacity="0.8"
      />
    </svg>
  );

  if (variant === "icon") {
    return <span className={className}>{IconSVG}</span>;
  }

  if (variant === "stacked") {
    return (
      <span className={`flex flex-col items-center gap-1 ${className}`}>
        {IconSVG}
        <span
          className="font-heading font-bold tracking-wider"
          style={{ fontSize: s.fontSize, color: textColor }}
        >
          KHANYISA
        </span>
        <span
          className="font-sans font-light tracking-wide"
          style={{ fontSize: s.subSize, color: textColor, opacity: 0.8 }}
        >
          Disability Center
        </span>
      </span>
    );
  }

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {IconSVG}
      <span className="flex flex-col">
        <span
          className="font-heading font-bold tracking-wider leading-tight"
          style={{ fontSize: s.fontSize, color: textColor }}
        >
          KHANYISA
        </span>
        <span
          className="font-sans font-light tracking-wide leading-tight"
          style={{ fontSize: s.subSize, color: textColor, opacity: 0.8 }}
        >
          Disability Center
        </span>
      </span>
    </span>
  );
}
