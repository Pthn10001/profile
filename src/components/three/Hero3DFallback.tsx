export function Hero3DFallback() {
  return (
    <div
      aria-hidden="true"
      data-testid="hero-3d-fallback"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-500/12 blur-3xl" />
      <div className="absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-indigo-500/12 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
    </div>
  );
}
