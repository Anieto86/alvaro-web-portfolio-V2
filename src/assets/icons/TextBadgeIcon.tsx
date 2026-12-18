import type { SVGProps } from "react";

interface TextBadgeIconProps extends SVGProps<SVGSVGElement> {
  // One entry per line of text inside the badge.
  lines: string[];
}

// Generic labelled badge for technologies without a bundled logo.
export const TextBadgeIcon = ({ lines, ...props }: TextBadgeIconProps) => {
  const fontSize = lines.length > 1 ? 22 : 34;
  const firstY = 50 - ((lines.length - 1) * fontSize * 1.1) / 2;

  return (
    <svg
      viewBox="0 0 100 100"
      width="1em"
      height="1em"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={lines.join(" ")}
      {...props}
    >
      <rect width="100" height="100" rx="18" fill="#5b21b6" />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fill="#fff"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="700"
        fontSize={fontSize}
      >
        {lines.map((line, index) => (
          <tspan key={line} x="50" y={firstY + index * fontSize * 1.1}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
};
