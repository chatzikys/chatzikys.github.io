import { Link, useLocation } from 'wouter';
import { SITE } from '@/lib/site';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/resume', label: 'Resume' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen print:min-h-0 bg-background print:bg-white print:bg-none text-foreground bg-grid-pattern flex flex-col print:block font-sans selection:bg-signal selection:text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-x-6 gap-y-2">
          <Link href="/" className="font-bold text-lg tracking-tight">
            {SITE.name}
          </Link>
          <nav className="flex gap-6">
            {links.map(({ href, label }) => {
              const isActive = location === href || (href !== '/' && location.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 border-b-[3px] transition-colors ${isActive ? 'border-signal font-semibold' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 print:p-0">
        {children}
      </main>
      <footer className="border-t border-border bg-card py-6 mt-12 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="sm:mr-auto">{SITE.name} &copy; 2026</span>
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="hover:text-foreground underline underline-offset-4">Email</a>
          )}
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground underline underline-offset-4">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
