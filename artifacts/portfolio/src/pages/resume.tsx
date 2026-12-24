import type { ReactNode } from 'react';
import { Download } from 'lucide-react';
import { cv, type CvEntry } from '@/content/cv';
import { SITE } from '@/lib/site';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-x-6 gap-y-3 border-t border-border pt-5 mt-6">
      <h2 className="font-bold text-primary">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

function Heading({ children, date }: { children: ReactNode; date: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-x-4">
      <h3 className="font-bold">{children}</h3>
      <span className="text-sm shrink-0 text-muted-foreground">{date}</span>
    </div>
  );
}

function Entry({ title, place, date, points }: CvEntry) {
  return (
    <div className="break-inside-avoid">
      <Heading date={date}>{title}</Heading>
      {place && <p className="text-sm text-muted-foreground">{place}</p>}
      {points.length > 0 && (
        <ul className={`mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground ${points.length > 1 ? 'list-disc ml-4' : ''}`}>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Resume() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 print:hidden border-b border-border pb-6 gap-4">
        <p className="text-4xl font-bold tracking-tight">Resume</p>
        <a
          href={SITE.cv}
          download
          className="flex items-center gap-2 bg-signal text-foreground text-sm px-4 py-2.5 hover:bg-signal/80 transition-colors font-semibold"
        >
          <Download className="w-4 h-4" /> Download PDF
        </a>
      </div>

      <div className="bg-card text-foreground p-6 sm:p-12 border border-border print:border-none print:p-0">
        <header>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">{SITE.name}</h1>
          <p className="mt-1 text-primary font-medium">{cv.headline}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <li>Thessaloniki, Greece</li>
            {SITE.email && (
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            )}
            <li>
              <a href={SITE.linkedin}>linkedin.com/in/stefanos-chatzikyriakou</a>
            </li>
          </ul>
        </header>

        <Section title="Education">
          {cv.education.map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
        <Section title="Experience">
          {cv.experience.map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
        <Section title="Skills">
          <dl className="space-y-2 text-sm leading-relaxed">
            {[...cv.skills, { label: 'Languages', items: cv.languages.map(({ name, level }) => `${name} (${level})`) }].map(({ label, items }) => (
              <div key={label}>
                <dt className="inline font-bold">{label}: </dt>
                <dd className="inline text-muted-foreground">{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section title="Leadership & Awards">
          {[...cv.leadership, ...cv.awards].map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
      </div>
    </div>
  );
}
