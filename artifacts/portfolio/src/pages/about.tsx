import { cv } from "@/content/cv";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight">About</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8 md:gap-12 items-start">
        <div className="space-y-6">
          <img
            src="/profile.jpg"
            alt="Stefanos Chatzikyriakou"
            width={400}
            height={400}
            className="w-full md:w-[250px] aspect-square object-cover border border-border"
          />

          <div className="text-sm border border-border bg-card p-4 space-y-2">
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">University</span>
              <span>AUTH</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Degree</span>
              <span>MEng ECE</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Location</span>
              <span>Thessaloniki</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Languages</span>
              <span>{cv.languages.map(({ name }) => name).join(", ")}</span>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-2">
              Overview
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Electrical &amp; Computer Engineering student at Aristotle
                University of Thessaloniki (AUTH), with hands-on experience in
                electrical installations, industrial maintenance, technical
                sales, and power systems.
              </p>
              <p>
                 Alongside my studies I work as a freelance electrical
                 technician and part-time in technical sales, helping
                 contractors select electrical equipment. I recently completed
                 an engineering internship at AMPPE S.A., developing practical
                 experience in medium-voltage substation maintenance, diagnostic
                 testing, transformer oil testing, electrical inspections, and
                 industrial power distribution.
              </p>
              <p>
                I enjoy connecting theory with real-world applications and
                continuously expanding my technical knowledge.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-2">
              Recent Work
            </h2>
            <ul className="space-y-4 text-sm">
               <li className="flex gap-4 p-4 border border-border bg-card">
                 <div>
                   <strong className="text-foreground font-sans text-base block mb-1">
                     Electrical Engineering Intern — AMPPE S.A.
                   </strong>
                   <span className="text-muted-foreground leading-relaxed block">
                     Preventive maintenance and diagnostic testing on
                     medium-voltage substations, including transformer
                     insulation and dielectric oil testing, electrical
                     installation inspections, schematic interpretation, and
                     commissioning.{" "}
                     <span className="text-foreground font-medium">
                       Jul 2026 – Aug 2026
                     </span>
                   </span>
                 </div>
               </li>
              <li className="flex gap-4 p-4 border border-border bg-card">
                <div>
                  <strong className="text-foreground font-sans text-base block mb-1">
                    Sales Associate — myFOS O.E.
                  </strong>
                  <span className="text-muted-foreground leading-relaxed block">
                    Technical sales of electrical equipment, switchgear, and
                    lighting systems. Advising electricians, contractors, and
                    engineers on product selection and installation practices.{" "}
                    <span className="text-foreground font-medium">
                      Feb 2024 – Present
                    </span>
                  </span>
                </div>
              </li>
               <li className="flex gap-4 p-4 border border-border bg-card">
                 <div>
                   <strong className="text-foreground font-sans text-base block mb-1">
                     Freelance Electrical Technician
                   </strong>
                   <span className="text-muted-foreground leading-relaxed block">
                     Residential installations, structured cabling, FTTH
                     infrastructure, panel upgrades, fault diagnosis and repairs.{" "}
                     <span className="text-foreground font-medium">
                       Jul 2022 – Present
                     </span>
                   </span>
                 </div>
               </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-2">
              Awards
            </h2>
            <ul className="space-y-2 text-muted-foreground leading-relaxed">
              {cv.awards.map((award) => (
                <li key={award} className="flex gap-4">
                  {award}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-2">
              Software
            </h2>
            <div className="flex flex-wrap gap-2">
              {cv.skills
                .find(({ label }) => label === "Software")
                ?.items.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-secondary text-secondary-foreground text-sm border border-border"
                  >
                    {tool}
                  </span>
                ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 border-b border-border pb-2">
              Interests
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                "Power Systems",
                "Medium & High Voltage",
                "Electrical Protection",
                "Surge & Lightning Protection",
                "Industrial Electrical Engineering",
                "Power Distribution",
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 bg-secondary text-secondary-foreground text-sm border border-border"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
