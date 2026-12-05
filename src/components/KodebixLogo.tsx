import { useId } from "react";

type KodebixLogoProps = {
  className?: string;
  priority?: boolean;
};

export function KodebixLogo({ className = "", priority = false }: KodebixLogoProps) {
  const filterId = `kodebix-logo-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className={`kodebix-logo-crop ${className}`}
      role="img"
      aria-label="KODEBIX"
      viewBox="254 552 746 149"
      preserveAspectRatio="xMidYMid meet"
      data-priority={priority ? "true" : "false"}
    >
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    .2126 .7152 .0722 0 0"
          />
          <feComponentTransfer>
            <feFuncA type="discrete" tableValues="0 1 1 1 1 1 1 1 1 1" />
          </feComponentTransfer>
        </filter>
      </defs>
      <image
        href="/logo-kodebix.png"
        width="1254"
        height="1254"
        filter={`url(#${filterId})`}
        aria-hidden="true"
      />
    </svg>
  );
}
