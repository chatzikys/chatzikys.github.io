import type { ReactNode } from 'react';

const COLUMNS = ['1', '2', '3', '4', '5', '6'];
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** Frames a picture like a schematic sheet: numbered columns, lettered rows and a title block. */
export function DrawingSheet({ children, title, details }: { children: ReactNode; title: string; details: string }) {
  return (
    <div className="grid grid-cols-[22px_1fr] grid-rows-[22px_1fr_auto] border border-foreground bg-card">
      <div aria-hidden className="border-b border-r border-foreground" />
      <div aria-hidden className="flex border-b border-foreground divide-x divide-foreground font-mono text-[11px]">
        {COLUMNS.map((c) => <span key={c} className="flex-1 grid place-items-center">{c}</span>)}
      </div>
      <div aria-hidden className="flex flex-col border-r border-foreground divide-y divide-foreground font-mono text-[11px]">
        {ROWS.map((r) => <span key={r} className="flex-1 grid place-items-center">{r}</span>)}
      </div>
      <div className="overflow-hidden">{children}</div>
      <div className="col-span-2 border-t border-foreground flex flex-wrap justify-between gap-x-6 gap-y-1 px-3 py-2.5 text-sm">
        <span className="font-semibold group-hover:underline underline-offset-4">{title}</span>
        <span className="font-mono text-[13px]">{details}</span>
      </div>
    </div>
  );
}
