type BrandMarkProps = { className?: string; title?: string };

export function BrandMark({ className = "h-10 w-10", title }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g className="fill-brand">
        <circle cx="20" cy="6.5" r="4.3" />
        <circle cx="8.5" cy="14" r="4.3" />
        <circle cx="31.5" cy="14" r="4.3" />
        <circle cx="20" cy="19.5" r="4.3" />
        <circle cx="9.5" cy="27.2" r="2" />
        <circle cx="30.5" cy="27.2" r="2" />
        <circle cx="20" cy="33.5" r="4.2" />
      </g>
    </svg>
  );
}
