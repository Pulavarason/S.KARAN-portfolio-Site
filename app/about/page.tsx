import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: site.seo.description,
};

export default function AboutPage() {
  const { about } = site;
  const timeline = [
    { period: "2026", title: "Brothers and Sisters", detail: "Hotstar web series" },
    { period: "2026", title: "Anna", detail: "Television serial" },
    { period: "2026", title: "Parijadham", detail: "Television serial" },
    { period: "2026", title: "Adiyalam", detail: "Film" },
    { period: "2026", title: "Mali", detail: "Television serial · Current project" },
    { period: "2025", title: "Budget Kudumbam", detail: "Television serial" },
    { period: "2025", title: "Kana", detail: "Television serial" },
    { period: "2025", title: "Mari", detail: "Television serial" },
    { period: "2025", title: "Vishwanath Sons", detail: "Film" },
  ];
  const skills = [
    "Classical Theatre",
    "Method Acting",
    "Voice & Diction",
    "Bharatanatyam",
    "Screen Acting",
    "Visual Arts",
    "Tamil",
    "English",
  ];

  return (
    <main className="relative overflow-hidden pt-32">
      <section className="section-pad mx-auto max-w-7xl pb-20 pt-8 md:pb-28 md:pt-12">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div>
            <Reveal>
              <div className="group relative mx-auto max-w-[520px] md:mx-0">
                <div aria-hidden className="absolute -bottom-3 -right-3 h-full w-full border border-[var(--line)]" />
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-soft)]">
                  <Image
                    src={about.portrait}
                    alt={`Portrait of ${site.fullName}`}
                    fill
                    priority
                    sizes="(min-width: 768px) 44vw, 90vw"
                    className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/65 to-transparent" />
                  <p className="absolute bottom-5 left-5 font-display text-2xl text-white md:bottom-7 md:left-7 md:text-3xl">{site.fullName}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-3 border-y border-[var(--line)] py-5 md:mt-12 md:py-7">
                {[
                  { value: "24", label: "Age" },
                  { value: "155.4 cm", label: "Height" },
                  { value: site.profile.experience, label: "Experience" },
                ].map((item) => (
                  <div key={item.label} className="px-2 first:pl-0">
                    <p className="font-display text-xl text-[var(--accent)] md:text-2xl">{item.value}</p>
                    <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.2em] text-[var(--text-muted)] md:text-[10px]">{item.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8">
              <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.24em] text-[var(--text-muted)]">Skills &amp; languages</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="border border-[var(--line)] px-3 py-2 font-sans text-[11px] text-[var(--text-muted)]">{skill}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col justify-center md:py-8">
            <Reveal>
              <p className="mb-5 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">About the artist</p>
              <h1 className="font-display text-5xl leading-[1.05] text-[var(--text)] md:text-6xl lg:text-7xl">Agalya</h1>
              <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">{site.role}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-9 space-y-5">
                {about.bio.map((paragraph, i) => (
                  <p key={i} className="max-w-xl font-display text-lg leading-relaxed text-[var(--text-muted)] md:text-xl">{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <blockquote className="mt-8 border-l border-[var(--line)] pl-5 font-display text-xl leading-relaxed text-[var(--text)] md:text-2xl">{about.philosophy}</blockquote>
            </Reveal>
            <Reveal delay={0.25}>
              <a href={`mailto:${site.email}`} className="mt-9 inline-flex w-fit border border-[var(--accent)] px-7 py-4 font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] transition-colors hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)] hover:text-[var(--bg)]">Work together</a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--bg-soft)]/35">
        <div className="section-pad mx-auto max-w-5xl py-16 md:py-24">
          <Reveal>
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">Experience</p>
            <h2 className="font-display text-4xl text-[var(--text)] md:text-5xl">A timeline</h2>
          </Reveal>
          <div className="mt-12 md:mt-16">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="grid grid-cols-[5.5rem_1rem_1fr] gap-3 border-b border-[var(--line)] py-6 first:border-t md:grid-cols-[7rem_1rem_1fr] md:gap-5 md:py-8">
                  <p className="font-sans text-xs tracking-wide text-[var(--text-muted)]">{item.period || " "}</p>
                  <span aria-hidden className="mt-1.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <div>
                    <h3 className="font-display text-xl text-[var(--text)] md:text-2xl">{item.title}</h3>
                    <p className="mt-2 font-sans text-xs tracking-wide text-[var(--text-muted)]">{item.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
