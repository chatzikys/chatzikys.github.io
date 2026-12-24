import { Link, useLocation } from 'wouter';
import { SITE } from '@/lib/site';

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const links = [
    { href: '/', label: 'HOME' },
    { href: '/about', label: 'ABOUT' },
    { href: '/projects', label: 'PROJECTS' },
    { href: '/resume', label: 'RESUME' },
  ];

  return (
    <div className="min-h-screen print:min-h-0 bg-background print:bg-white print:bg-none text-foreground bg-grid-pattern flex flex-col print:block font-sans selection:bg-primary selection:text-primary-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Mobile: stacked layout */}
          <div className="flex sm:hidden flex-col py-2 gap-2">
            <Link href="/" className="font-mono font-bold text-lg text-primary tracking-wider hover:text-primary/80 transition-colors">
              STEFANOS CHATZIKYRIAKOU
            </Link>
            <nav className="flex items-center gap-5">
              {links.map((link) => {
                const isActive = location === link.href || (link.href !== '/' && location.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-mono text-xs tracking-wide relative group py-1 ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground transition-colors'}`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-primary origin-left transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </Link>
                );
              })}
            </nav>
          </div>
          {/* Desktop: single row layout */}
          <div className="hidden sm:flex h-14 items-center justify-between">
            <Link href="/" className="font-mono font-bold text-xl text-primary tracking-wider hover:text-primary/80 transition-colors">
              STEFANOS CHATZIKYRIAKOU
            </Link>
            <nav className="flex items-center gap-6">
              {links.map((link) => {
                const isActive = location === link.href || (link.href !== '/' && location.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`font-mono text-sm tracking-wide relative group py-1 ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground transition-colors'}`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-primary origin-left transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 print:p-0">
        {children}
      </main>
      <footer className="border-t border-border py-6 mt-12 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground">
          <span>Stefanos Chatzikyriakou &copy; 2026</span>
          {SITE.email && (
            <a href={`mailto:${SITE.email}`} className="hover:text-primary transition-colors">Email</a>
          )}
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
