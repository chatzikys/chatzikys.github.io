import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'wouter';
import type { Project } from '@/lib/projects';

const COLUMNS = ['1', '2', '3', '4', '5', '6'];
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Shows one project at a time inside a frame drawn like a schematic sheet:
 * numbered columns, lettered rows and a title block that follows the current slide.
 */
export function ProjectSlider({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const project = projects[current];
  const many = projects.length > 1;

  // Resizing the window can move the track, so put it back on the current slide.
  const currentRef = useRef(current);
  currentRef.current = current;
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      el.scrollTo({ left: currentRef.current * el.clientWidth, behavior: 'instant' });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!project) return null;

  const goTo = (index: number) => {
    const el = track.current;
    el?.scrollTo({ left: ((index + projects.length) % projects.length) * el.clientWidth });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!many || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    goTo(current + (event.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <section
      aria-label="Projects"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      className="w-full max-w-[420px] mx-auto grid grid-cols-[22px_minmax(0,1fr)] grid-rows-[22px_1fr_auto] border border-foreground bg-card"
    >
      <div aria-hidden className="border-b border-r border-foreground" />
      <div aria-hidden className="flex border-b border-foreground divide-x divide-foreground font-mono text-[11px]">
        {COLUMNS.map((c) => <span key={c} className="flex-1 grid place-items-center">{c}</span>)}
      </div>
      <div aria-hidden className="flex flex-col border-r border-foreground divide-y divide-foreground font-mono text-[11px]">
        {ROWS.map((r) => <span key={r} className="flex-1 grid place-items-center">{r}</span>)}
      </div>

      <div
        ref={track}
        onScroll={({ currentTarget: el }) => {
          // The width is briefly 0 while the browser window is being resized.
          if (!el.clientWidth) return;
          const index = Math.round(el.scrollLeft / el.clientWidth);
          setCurrent(Math.min(Math.max(index, 0), projects.length - 1));
        }}
        className="flex overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="w-full shrink-0 snap-start snap-always focus-visible:outline-offset-[-5px]"
          >
            <img src={p.image} alt={p.imageAlt || p.title} className="w-full aspect-[3/4] object-cover" />
          </Link>
        ))}
      </div>

      <div className="col-span-2 border-t border-foreground flex items-stretch">
        <Link href={`/projects/${project.slug}`} className="flex-1 min-w-0 px-3 py-2.5 hover:underline underline-offset-4">
          <span className="block font-semibold leading-snug">{project.title}</span>
          <span className="block font-mono text-[13px] mt-0.5">{project.keyFigure || project.date}</span>
        </Link>
        {many && (
          <div className="flex border-l border-foreground divide-x divide-foreground">
            <span className="grid place-items-center px-3 font-mono text-[13px]" aria-live="polite">
              <span className="sr-only">Project </span>
              {current + 1}/{projects.length}
            </span>
            <button type="button" aria-label="Previous project" onClick={() => goTo(current - 1)} className="w-12 grid place-items-center cursor-pointer hover:bg-signal transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button type="button" aria-label="Next project" onClick={() => goTo(current + 1)} className="w-12 grid place-items-center cursor-pointer hover:bg-signal transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
