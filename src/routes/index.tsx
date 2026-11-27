
import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, ArrowUpRight, ShieldCheck } from "lucide-react";
import { profile, expertise, projects, disclaimer } from "../content/portfolio";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b1220] text-slate-200">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1220]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            KA<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden gap-8 text-sm text-slate-400 md:flex">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#expertise" className="hover:text-cyan-400">Expertise</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <Github size={16} />
            GitHub
          </a>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-28 md:grid-cols-[1.5fr_1fr] md:py-36">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium tracking-wide text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            CYBERSECURITY PROFESSIONAL
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
            {profile.name}
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-cyan-400 md:text-3xl">
            {profile.role}
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Explore My Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex h-64 w-64 items-center justify-center rounded-full border border-cyan-400/30 bg-gradient-to-br from-cyan-400/15 to-blue-600/10 shadow-2xl shadow-cyan-950/40 md:h-80 md:w-80">
            <ShieldCheck className="h-32 w-32 text-cyan-400 md:h-40 md:w-40" strokeWidth={1} />
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-[#101a2b]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            About Me
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Building stronger security through practical expertise
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {profile.about.map((paragraph, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-[#0b1220] p-6"
              >
                <p className="leading-8 text-slate-400">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          What I Do
        </p>
        <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
          Areas of Expertise
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#101a2b] p-7 transition hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-400/10">
                <ShieldCheck className="text-cyan-400" size={23} />
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="border-y border-white/10 bg-[#101a2b]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Portfolio
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Practical cybersecurity and governance projects demonstrating
            structured assessment, risk management and security framework knowledge.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-xl border border-white/10 bg-[#0b1220] p-7 transition hover:border-cyan-400/40"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  {project.tag}
                </p>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {project.summary}
                </p>

                <div className="mt-6 space-y-3 border-y border-white/10 py-5">
                  {project.meta.map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                      <span className="text-sm text-slate-500">{label}</span>
                      <span className="text-sm font-medium text-slate-300 sm:text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-semibold text-white">
                    Project Scope
                  </h4>
                  <ul className="space-y-2">
                    {project.scope.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-6 text-slate-400">
                        <span className="text-cyan-400">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  View GitHub Repository
                  <ArrowUpRight size={18} />
                </a>
              </article>
            ))}
          </div>

          <p className="mt-8 text-sm leading-7 text-slate-500">
            {disclaimer}
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Get In Touch
        </p>
        <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
          Let's Connect
        </h2>
        <p className="mt-4 max-w-xl leading-7 text-slate-400">
          Feel free to connect with me regarding cybersecurity, security operations,
          risk management and professional opportunities.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Mail size={18} />
            Email Me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold text-white hover:border-cyan-400 hover:text-cyan-400"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold text-white hover:border-cyan-400 hover:text-cyan-400"
          >
            <Github size={18} />
            GitHub
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </main>
  );
}
