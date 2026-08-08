const SIZES = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-9 border-[3px]",
} as const;

export default function Spinner({
  size = "md",
  label = "Loading",
  className = "",
}: {
  size?: keyof typeof SIZES;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block animate-spin rounded-full border-cream border-t-primary ${SIZES[size]} ${className}`}
    />
  );
}

export function LoadingState({ label = "Loading tasks..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-1 py-10 text-sm text-zinc-400">
      <Spinner size="lg" />
      <span>{label}</span>
    </div>
  );
}
