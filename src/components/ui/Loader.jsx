/**
 * Loader
 * ------
 * A simple full-screen loading overlay. App.jsx keeps this mounted for
 * a short delay on first load, then fades it out. This gives the page
 * a more "polished app" feel instead of content just popping in.
 */
export default function Loader({ isLoading }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-base
        transition-opacity duration-700 ${
          isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Spinning ring */}
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent animate-spin" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Loading
        </p>
      </div>
    </div>
  );
}
