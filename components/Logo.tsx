export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/avante-curto.png"
        alt="Avante CRM"
        className={`w-auto ${className ?? "h-7"}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/avante-logo.png"
      alt="Avante CRM"
      className={`w-auto self-start object-contain ${className ?? "h-12"}`}
    />
  );
}
