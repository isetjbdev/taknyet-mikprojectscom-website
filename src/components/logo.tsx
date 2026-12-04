import { company } from "@/lib/content";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 64" className={className} aria-hidden="true">
      <g fill="none" stroke="#2a2f6e" strokeWidth="1.8" strokeLinecap="round">
        <path d="M24 30a14 14 0 0 1 26-8" />
        <path d="M30 16c2 6 2 12 0 18" />
        <path d="M38 14c3 6 4 12 2 18" />
        <path d="M26 24c6 3 14 3 20-1" />
      </g>
      <path fill="#2a2f6e" d="M8 40h20l6-9h18l8 9v8H16L8 48z" />
      <path fill="#2a2f6e" d="M16 31h16l4 9H20z" />
      <path
        d="M6 56c7 5 12 5 18 0s12-5 19 0 12 5 18 0"
        fill="none"
        stroke="#c9b6e8"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className="size-9 shrink-0" />
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-tight text-primary">{company.name}</span>
        {compact ? null : (
          <span className="mt-1 block text-[10px] tracking-wide text-muted-foreground">{company.domain}</span>
        )}
      </span>
    </span>
  );
}
