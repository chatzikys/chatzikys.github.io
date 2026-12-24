import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { Link } from 'wouter';
import { SITE } from '@/lib/site';

export default function Home() {
  return (
    <div className="flex flex-col justify-center min-h-[calc(100vh-14rem)] max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col-reverse sm:flex-row sm:items-end justify-between gap-6">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase">
          STEFANOS <br/>
          CHATZIKYRIAKOU
        </h1>
        <img
          src="/profile.jpg"
          alt="Stefanos Chatzikyriakou"
          width={400}
          height={400}
          className="w-28 h-28 sm:w-40 sm:h-40 object-cover border border-border"
        />
      </div>
      
      <div className="h-[1px] w-full bg-border my-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary"></div>
      </div>
      
      <h2 className="text-xl sm:text-2xl font-mono text-muted-foreground mb-8">
        Electrical &amp; Computer Engineering Student <span className="text-primary px-2">|</span> Power Systems
      </h2>
      
      <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
        Studying at Aristotle University of Thessaloniki, with hands-on experience in electrical installations, industrial maintenance, and power systems. Interested in medium &amp; high voltage, electrical protection, and industrial power distribution.
      </p>
      
      <div className="flex flex-wrap gap-4 mb-12 font-mono text-sm font-bold uppercase">
        <Link href="/projects" className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition-colors">
          View projects <ArrowRight className="w-4 h-4" />
        </Link>
        <a href={SITE.cv} download className="flex items-center gap-2 border border-primary text-primary px-4 py-2 hover:bg-primary/10 transition-colors">
          <Download className="w-4 h-4" /> Download CV
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-sm border border-border p-6 bg-card/30 backdrop-blur-sm">
        <div className="flex flex-col space-y-2">
          <span className="text-muted-foreground border-b border-border/50 pb-2 mb-1">LOCATION</span>
          <span className="text-foreground">Thessaloniki, Greece</span>
        </div>
        <div className="flex flex-col space-y-2">
          <span className="text-muted-foreground border-b border-border/50 pb-2 mb-1">LINKEDIN</span>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-2 group">
            <span className="truncate">stefanos-chatzikyriakou</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
        {SITE.email && (
          <div className="flex flex-col space-y-2 sm:col-span-2">
            <span className="text-muted-foreground border-b border-border/50 pb-2 mb-1">EMAIL</span>
            <a href={`mailto:${SITE.email}`} className="hover:text-primary transition-colors break-all">
              {SITE.email}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
