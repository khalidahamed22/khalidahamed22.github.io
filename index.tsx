import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile, expertise, projects, disclaimer } from "../content/portfolio";
import portrait from "@/assets/khalid-portrait.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khalid Ahamed — Cybersecurity Analyst" },
      { name: "description", content: "Security operations, threat analysis, GRC, ISO 27001 and NIST CSF 2.0 portfolio." },
    ],
  }),
  component: Index,
});

const nav = [
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Work", "#projects"],
  ["Contact", "#contact"],
];

function Label({ n, children }: { n: string; children: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span className="text-primary">{n}</span>
      <span className="h-px w-10 bg-border" />
      <span>{children}</span>
    </div>
  );
}

function Portrait() {
  return (
    <figure className="animate-rise relative order-first mx-auto w-full max-w-[17rem] [animation-delay:250ms] md:order-none md:max-w-none">
      <div className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-primary/15 blur-3xl" />
      <div className="glow relative rounded-[1.75rem] bg-linear-to-b from-primary/80 via-primary-glow/45 to-border/40 p-px">
        <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-card">
          <img src={portrait.url} alt="Portrait of Khalid Ahamed" className="aspect-square w-full object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/75 via-transparent to-primary-glow/10" />
          <div className="scanlines pointer-events-none absolute inset-0 opacity-20" />
          <div className="scanbeam pointer-events-none absolute inset-x-0 h-1/3 bg-linear-to-b from-transparent via-primary/25 to-transparent" />
        </div>
      </div>
      <span className="pointer-events-none absolute -left-3 -top-3 h-8 w-8 border-l-2 border-t-2 border-primary" />
      <span className="pointer-events-none absolute -right-3 -top-3 h-8 w-8 border-r-2 border-t-2 border-primary" />
      <span className="pointer-events-none absolute -bottom-3 -left-3 h-8 w-8 border-b-2 border-l-2 border-primary" />
      <span className="pointer-events-none absolute -bottom-3 -right-3 h-8 w-8 border-b-2 border-r-2 border-primary" />
      <figcaption className="mt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        <span>operator // {profile.name}</span>
        <span className="flex items-center gap-2 text-primary"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />verified</span>
      </figcaption>
    </figure>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight"><span className="text-primary">&gt;_</span> k.ahamed</a>
          <ul className="hidden gap-8 font-mono text-xs uppercase tracking-[0.18em] sm:flex">
            {nav.map(([l, h]) => (
              <li key={h}><a href={h} className="transition-colors hover:text-primary">{l}</a></li>
            ))}
          </ul>
          <a href="#contact" className="font-mono text-xs uppercase tracking-[0.18em] text-primary sm:hidden">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* Masthead */}
        <section className="relative overflow-hidden"><div className="bg-grid pointer-events-none absolute inset-0" /><div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary-glow/25 blur-[120px]" /><div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 md:pt-24">
          <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-primary glow" />System online</span>
            <span>{profile.role}</span>
          </div>
          <div className="mt-10 grid items-center gap-12 md:grid-cols-[1.35fr_1fr] md:gap-16">
            <div>
              <h1 className="animate-rise font-display text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-[0.92] tracking-tighter">
                Security, <span className="text-gradient">risk</span>
                <br /> & operations.
              </h1>
              <p className="mt-8 font-mono text-base leading-relaxed text-muted-foreground">
                <span className="text-primary">$</span> whoami<br />{profile.name} — analyst working where threat detection meets governance.<span className="animate-blink text-primary">▋</span>
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#projects" className="rounded-full bg-primary px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground glow transition-transform hover:-translate-y-0.5">View the work</a>
                <a href="#contact" className="rounded-full border border-border bg-card/50 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] backdrop-blur transition-colors hover:border-primary hover:text-primary">Get in touch</a>
              </div>
            </div>
            <Portrait />
          </div>
        </div></section>

        {/* About */}
        <section id="about" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_2fr]">
            <div>
              <Label n="01">About</Label>
              <h2 className="mt-6 font-display text-5xl font-bold leading-none tracking-tight">A practical approach to <span className="text-gradient">security.</span></h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed md:columns-2 md:gap-10 md:space-y-0 [&>p]:mb-6 [&>p]:break-inside-avoid">
              {profile.about.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* Pull quote */}
        <section className="bg-ink text-ink-foreground">
          <blockquote className="mx-auto max-w-5xl px-6 py-24 text-center font-display text-[clamp(1.8rem,4vw,3.2rem)] font-medium leading-tight tracking-tight">
            “Strengthening organisations through <span className="text-gradient">detection</span>, risk management and continuous improvement.”
          </blockquote>
        </section>

        {/* Expertise */}
        <section id="expertise" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Label n="02">Expertise</Label>
            <h2 className="mt-6 max-w-2xl font-display text-5xl font-bold leading-none tracking-tight">Six disciplines, <span className="text-gradient">one practice.</span></h2>
            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map((e, i) => (
                <article key={e.title} className="group rounded-2xl border border-border bg-card/60 p-8 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/60 hover:glow">
                  <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-2xl font-semibold transition-colors group-hover:text-primary">{e.title}</h3>
                  <p className="mt-3 text-muted-foreground">{e.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 border-t border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Label n="03">Selected work</Label>
            <h2 className="mt-6 font-display text-5xl font-bold leading-none tracking-tight">Case <span className="text-gradient">studies.</span></h2>
            <div className="mt-16 space-y-20">
              {projects.map((p, i) => (
                <article key={p.title} className="grid gap-10 rounded-3xl border border-border bg-card/70 p-8 md:grid-cols-[auto_1fr_1fr] md:p-12">
                  <div className="font-display text-7xl font-bold leading-none text-gradient">{String(i + 1).padStart(2, "0")}</div>
                  <div className="min-w-0">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.tag}</span>
                    <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight">{p.title}</h3>
                    <p className="mt-5 leading-relaxed">{p.summary}</p>
                    <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
                      {p.meta.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[9rem_minmax(0,1fr)] gap-4 py-3">
                          <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block border-b border-primary pb-1 font-mono text-xs uppercase tracking-[0.18em] text-primary transition-colors hover:text-foreground">
                      Read on GitHub →
                    </a>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Scope</h4>
                    <ol className="mt-4 space-y-2">
                      {p.scope.map((s, j) => (
                        <li key={s} className="grid grid-cols-[2rem_minmax(0,1fr)] border-b border-border/70 pb-2 text-sm">
                          <span className="font-mono text-xs text-primary">{String(j + 1).padStart(2, "0")}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-16 max-w-3xl font-mono text-sm text-muted-foreground">* {disclaimer}</p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 py-28">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-ink-foreground/60">04 — Contact</div>
            <h2 className="mt-8 font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] tracking-tighter">
              Let's work <span className="text-gradient">together.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg text-ink-foreground/75">
              Interested in cybersecurity opportunities, professional collaboration, and information security projects.
            </p>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-foreground/15 bg-ink-foreground/15 sm:grid-cols-2">
              <div className="bg-ink p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">Email</dt>
                <dd className="mt-3">
                  <a href={`mailto:${profile.email}`} className="break-all font-display text-xl font-semibold transition-colors hover:text-primary">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="bg-ink p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">Phone</dt>
                <dd className="mt-3">
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="font-display text-xl font-semibold transition-colors hover:text-primary">
                    {profile.phone}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-primary glow px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-85">
                <Mail className="h-4 w-4" /> Email me →
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">
              <span>find me on</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">linkedin.com/in/khalidahamed</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">github.com/khalidahamed22</a>
            </div>
          </div>
          <footer className="border-t border-ink-foreground/15">
            <div className="mx-auto flex max-w-6xl justify-between px-6 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-foreground/50">
              <span>© 2026 {profile.name}</span>
              <a href="#top" className="hover:text-ink-foreground">Back to top ↑</a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
