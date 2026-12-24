import { Download } from 'lucide-react';
import { Link } from 'wouter';
import { DrawingSheet } from '@/components/drawing-sheet';
import { SITE } from '@/lib/site';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center">
      <div>
        <img
          src="/profile.jpg"
          alt="Stefanos Chatzikyriakou"
          width={400}
          height={400}
          className="w-24 h-24 object-cover mb-8"
        />
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.02]">
          Stefanos <br />
          Chatzikyriakou
        </h1>
        <p className="mt-5 text-xl sm:text-2xl font-medium text-primary">
          Electrical &amp; Computer Engineering student, <span className="whitespace-nowrap">power systems</span>
        </p>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
          Studying at Aristotle University of Thessaloniki, with hands-on experience in electrical installations, industrial maintenance, and power systems. Interested in medium &amp; high voltage, electrical protection, and industrial power distribution.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 font-semibold">
          <Link href="/projects" className="bg-signal text-foreground px-5 py-3 hover:bg-signal/80 transition-colors">
            View projects
          </Link>
          <a href={SITE.cv} download className="flex items-center gap-2 border border-foreground px-5 py-3 hover:bg-card transition-colors">
            <Download className="w-4 h-4" /> Download CV
          </a>
        </div>

        <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
          <dt className="text-muted-foreground">Location</dt>
          <dd>Thessaloniki, Greece</dd>
          {SITE.email && (
            <>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="min-w-0">
                <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 decoration-border hover:decoration-foreground break-words">
                  {SITE.email}
                </a>
              </dd>
            </>
          )}
          <dt className="text-muted-foreground">LinkedIn</dt>
          <dd>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 decoration-border hover:decoration-foreground">
              stefanos-chatzikyriakou
            </a>
          </dd>
        </dl>
      </div>

      <Link href="/projects/pump-control-panel" className="group block w-full max-w-[420px] mx-auto">
        <DrawingSheet title="Pump control panel" details="2 × 4.8 kW, Y–Δ">
          <img
            src="/projects/pump-control-panel.jpg"
            alt="Inside of a pump control panel designed and built by Stefanos, with a star–delta starter for each of its two pumps"
            width={483}
            height={642}
            className="w-full h-auto"
          />
        </DrawingSheet>
      </Link>
    </div>
  );
}
