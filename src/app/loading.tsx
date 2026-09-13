export default function Loading() {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-foreground/20 border-t-foreground" />
        <p className="text-sm text-foreground/60">Loading&hellip;</p>
      </div>
    </section>
  );
}
