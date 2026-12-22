import { BRAND } from "@/config/brand";

export function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      {BRAND.logoSrc ? (
        <img
          src={BRAND.logoSrc}
          alt={BRAND.name}
          className="h-9 w-9 border-2 border-[var(--border-color)] bg-[var(--bg-surface)] object-contain"
        />
      ) : (
        <div
          className="flex h-9 w-9 items-center justify-center border-2 border-[var(--border-color)] bg-[var(--bg-invert)] text-[var(--text-invert)] font-mono text-sm font-black tracking-tighter"
          aria-hidden="true"
        >
          FF
        </div>
      )}
      <div className="leading-none">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-black tracking-tight text-[var(--text-primary)] uppercase">
            {BRAND.name}
          </span>
          <span className="border-2 border-[var(--border-color)] bg-[var(--bg-muted)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--text-primary)]">
            {BRAND.version}
          </span>
        </div>
        <span className="hidden font-mono text-[10px] tracking-wider text-[var(--text-muted)] sm:block mt-0.5">
          {BRAND.tagline}
        </span>
      </div>
    </div>
  );
}
