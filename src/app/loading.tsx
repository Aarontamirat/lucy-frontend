export default function Loading() {
  return (
    <div className="shell py-24" aria-label="Loading content">
      <div className="h-5 w-28 animate-pulse rounded bg-[var(--surface-muted)]" />
      <div className="mt-5 h-12 max-w-xl animate-pulse rounded bg-[var(--surface-muted)]" />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-2xl bg-[var(--surface-muted)]"
          />
        ))}
      </div>
    </div>
  );
}
