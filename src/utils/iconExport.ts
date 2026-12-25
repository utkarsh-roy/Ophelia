import type { OpheliaIcon } from '../data/icons';

export interface ExportOptions {
  size: number;
  strokeWidth: number;
  color: string;
}

function toPascalCase(value: string): string {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
}

export function buildSvgMarkup(icon: OpheliaIcon, { size, strokeWidth, color }: ExportOptions): string {
  const stroke = color === 'currentColor' ? 'currentColor' : color;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${icon.innerSvg}</svg>`;
}

export function buildReactComponent(icon: OpheliaIcon, { size, strokeWidth, color }: ExportOptions): string {
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const jsxBody = icon.innerSvg
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=');

  return `import type { SVGProps } from 'react';

export function ${componentName}(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={${size}}
      height={${size}}
      viewBox="0 0 24 24"
      fill="none"
      stroke="${color}"
      strokeWidth={${strokeWidth}}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      ${jsxBody}
    </svg>
  );
}`;
}

export function buildDataUri(icon: OpheliaIcon, options: ExportOptions): string {
  const svg = buildSvgMarkup(icon, {
    ...options,
    color: options.color === 'currentColor' ? '#1C1A17' : options.color,
  });
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `background-image: url("data:image/svg+xml,${encoded}");`;
}

export function downloadSvgFile(icon: OpheliaIcon, options: ExportOptions): void {
  const markup = buildSvgMarkup(icon, options);
  const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `ophelia-${icon.id}.svg`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
