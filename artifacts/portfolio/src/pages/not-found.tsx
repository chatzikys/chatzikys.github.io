import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="flex flex-col items-start justify-center min-h-[50vh] max-w-3xl">
      <p className="font-mono text-sm text-primary mb-4">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Page not found</h1>
      <p className="text-muted-foreground mb-8">This page does not exist or has moved.</p>
      <div className="flex gap-6 font-mono text-sm">
        <Link href="/" className="text-primary hover:underline">Go to home</Link>
        <Link href="/projects" className="text-primary hover:underline">See projects</Link>
      </div>
    </div>
  );
}
