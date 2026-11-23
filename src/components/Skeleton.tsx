interface SkeletonBlockProps {
  className?: string;
  dark?: boolean;
}

export function SkeletonBlock({
  className = "",
  dark = false,
}: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-[2px] motion-safe:animate-pulse ${
        dark ? "bg-bg-dark-elevated" : "bg-bg-subtle"
      } ${className}`}
    />
  );
}

export function SkeletonContainer({
  label = "Loading page content",
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div role="status" aria-busy="true" aria-label={label}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
