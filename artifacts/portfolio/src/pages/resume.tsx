import type { ReactNode } from 'react';
import { Download } from 'lucide-react';
import { cv, type CvEntry } from '@/content/cv';
import { SITE } from '@/lib/site';

// The PDF is this page printed to one A4 sheet, so every print: size below matters.
const muted = 'text-muted-foreground print:text-gray-700';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-[130px_1fr] print:grid-cols-[92px_1fr] gap-x-6 gap-y-3 border-t border-border print:border-gray-300 pt-5 mt-6 print:pt-[5px] print:mt-[6px]">
      <h2 className="font-bold text-primary print:text-[10pt] print:text-amber-700">{title}</h2>
      <div className="space-y-5 print:space-y-[5px]">{children}</div>
    </section>
  );
}

function Entry({ title, place, date, points }: CvEntry) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-x-4">
        <h3 className="font-bold print:text-[10pt]">{title}</h3>
        <span className={`text-sm print:text-[9pt] shrink-0 ${muted}`}>{date}</span>
      </div>
      {place && <p className={`text-sm print:text-[9.5pt] print:leading-[1.36] ${muted}`}>{place}</p>}
      {points.length > 0 && (
        <ul className={`mt-2 print:mt-[2px] space-y-1 print:space-y-0 text-sm print:text-[9.5pt] leading-relaxed print:leading-[1.36] ${muted} ${points.length > 1 ? 'list-disc ml-4' : ''}`}>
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
    <div className="max-w-4xl mx-auto print:max-w-none">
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

      <div className="bg-card text-foreground p-6 sm:p-12 border border-border print:border-none print:p-0 print:bg-transparent print:text-black">
        <header className="flex flex-col-reverse sm:flex-row print:flex-row justify-between items-start gap-6">
          <div>
            <h1 className="text-2xl sm:text-4xl print:text-[22pt] print:leading-tight font-bold tracking-tight">
              {SITE.name}
            </h1>
            <p className="mt-1 text-primary print:text-amber-700 print:text-[11pt] font-medium">{cv.headline}</p>
            <ul className={`mt-3 print:mt-[6px] flex flex-wrap gap-x-5 gap-y-1 text-sm print:text-[9pt] ${muted}`}>
              <li>Thessaloniki, Greece</li>
              {SITE.email && (
                <li>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
              )}
              <li>
                <a href={SITE.linkedin}>linkedin.com/in/stefanos-chatzikyriakou</a>
              </li>
              <li>
                <a href={SITE.url}>chatzikys.github.io</a>
              </li>
            </ul>
          </div>
          <img
            src="/profile.jpg"
            alt={SITE.name}
            width={400}
            height={400}
            className="w-24 h-24 print:w-[84px] print:h-[84px] object-cover shrink-0"
          />
        </header>

        <p className={`mt-6 print:mt-[10px] leading-relaxed print:text-[9.5pt] print:leading-[1.45] ${muted}`}>{cv.summary}</p>

        <Section title="Experience">
          {cv.experience.map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
        <Section title="Education">
          {cv.education.map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
        <Section title="Labs and course projects">
          {cv.coursework.map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
        <Section title="Volunteering">
          {cv.volunteering.map((entry) => <Entry key={entry.title} {...entry} />)}
        </Section>
        <Section title="Skills">
          <dl className="space-y-2 print:space-y-[1px] text-sm print:text-[9.5pt] leading-relaxed print:leading-[1.42]">
            {cv.skills.map(({ label, items }) => (
              <div key={label}>
                <dt className="inline font-bold">{label}: </dt>
                <dd className={`inline ${muted}`}>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section title="Awards">
          <ul className={`space-y-1 print:space-y-0 text-sm print:text-[9.5pt] print:leading-[1.42] ${muted}`}>
            {cv.awards.map((award) => <li key={award}>{award}</li>)}
          </ul>
        </Section>
        <Section title="Languages">
          <p className={`text-sm print:text-[9.5pt] ${muted}`}>
            {cv.languages.map(({ name, level }) => `${name} (${level})`).join(', ')}
          </p>
        </Section>
      </div>
    </div>
  );
}
