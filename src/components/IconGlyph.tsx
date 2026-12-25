import type { CSSProperties } from 'react';

interface IconGlyphProps {
  innerSvg: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}

export function IconGlyph({
  innerSvg,
  size = 24,
  strokeWidth = 1.5,
  className,
  style,
}: IconGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: innerSvg }}
    />
  );
}
