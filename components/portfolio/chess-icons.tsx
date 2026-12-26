import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function RapidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M9.5 2h5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12 2v2.5" stroke="currentColor" strokeWidth="2.4" />
      <path d="m18.5 5.5 1.5 1.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="12" cy="13.5" r="8" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 13.5V9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12 13.5 15 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function BlitzIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14.2 1.5 4.5 13.6h6.2L9 22.5l10.5-12.8h-6.4l1.1-8.2Z" />
    </svg>
  );
}

function BulletIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.5c-2.6 2.3-4 5.7-4 9.5v6.5h8V11c0-3.8-1.4-7.2-4-9.5Z" />
      <rect x="7" y="19" width="10" height="3.5" rx="1" />
    </svg>
  );
}

const icons: Record<string, (props: IconProps) => React.JSX.Element> = {
  Rapid: RapidIcon,
  Blitz: BlitzIcon,
  Bullet: BulletIcon,
};

export function ChessModeIcon({ mode, ...props }: IconProps & { mode: string }) {
  const Icon = icons[mode];
  return Icon ? <Icon {...props} /> : null;
}
