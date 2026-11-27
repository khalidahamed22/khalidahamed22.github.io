import { createFileRoute } from "@tanstack/react-router";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ShieldCheck,
  Lock,
  Search,
  Activity,
  FileCheck,
  ExternalLink,
  Phone,
} from "lucide-react";
import portrait from "../assets/khalid-portrait.jpeg";
import {
  profile,
  expertise,
  projects,
  disclaimer,
} from "../content/portfolio";
export const Route = createFileRoute("/")({
  component: HomePage,
});
function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b1220] text-slate-200">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1220]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-white"
          >
            KHALID AHAMED<span className="text-cyan-400">.</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-400">
              About
            </a>
            <a href="#expertise" className="transition hover:text-cyan-400">
              Expertise
            </a>
            <a href="#projects" className="transition hover:text-cyan-400">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-cyan-400">
              Contact
            </a>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-cyan-400/40 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400/10"
          >
            GitHub <ArrowUpRight className="ml-1 inline h-4 w-4" />
          </a>
        </nav>
      </header>
      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32"
      >
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Cybersecurity Professional
          </div>
          <p className="mb-3 text-lg text-slate-400">
            Hello, I'm
          </p>
          <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
            {profile.name}
          </h1>
          <h2 className="mt-5 text-2xl font-semibold text-cyan-400 md:text-3xl">
            {profile.role}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            {profile.headline}
          </p>
          <p className="mt-6 max-w-xl leading-8 text-slate-400">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore My Projects
              <ArrowUpRight className="ml-2 inline h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition hover:text-cyan-400"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:text-cyan-400"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-slate-400 transition hover:text-cyan-400"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
        {/* Profile Photo */}
        <div className="flex justify-center">
          <div className="rounded-full border-2 border-cyan-400/50 p-2 shadow-2xl shadow-cyan-950/50">
            <img
              src={portrait}
              alt="Portrait of Khalid Ahamed"
              className="h-64 w-64 rounded-full border border-cyan-400/20 object-cover md:h-80 md:w-80"
            />
          </div>
        </div>
      </section>
      {/* About */}
      <section
        id="about"
        className="border-y border-white/5 bg-[#101a2b] px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Introduction
          </p>
          <h2 className="mb-8 text-3xl font-bold text-white md:text-4xl">
            About Me
          </h2>
          <div className="space-y-5 text-lg leading-8 text-slate-400">
            {profile.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      {/* Expertise */}
      <section id="expertise" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Capabilities
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Areas of Expertise
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Key areas of cybersecurity practice and information security
            governance.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, index) => {
            const icons = [
              ShieldCheck,
              Search,
              Activity,
              Lock,
              FileCheck,
              ShieldCheck,
            ];
            const Icon = icons[index % icons.length];
            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#101a2b] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="leading-7 text-slate-400">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      {/* Projects */}
      <section
        id="projects"
        className="border-y border-white/5 bg-[#101a2b] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Portfolio
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Practical portfolio projects demonstrating information security
              frameworks, risk assessment, and structured security
              documentation.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex min-w-0 flex-col rounded-xl border border-white/10 bg-[#0b1220] p-7 transition hover:border-cyan-400/40"
              >
                <p className="mb-4 text-sm font-semibold text-cyan-400">
                  {project.tag}
                </p>
                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-5 leading-7 text-slate-400">
                  {project.summary}
                </p>
                <div className="mt-7">
                  <h4 className="mb-4 font-semibold text-white">
                    Project Scope
                  </h4>
                  <ul className="space-y-3">
                    {project.scope.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span className="min-w-0 break-words">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Responsive Project Metadata */}
                <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                  {project.meta.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex min-w-0 flex-col items-start gap-1 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="shrink-0 text-slate-500">
                        {label}
                      </span>
                      <span className="w-full min-w-0 break-words text-left text-slate-300 sm:w-auto sm:text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  View Project on GitHub
                  <ExternalLink className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
          <p className="mt-8 rounded-lg border border-amber-400/20 bg-amber-400/5 p-5 text-sm leading-7 text-slate-400">
            <span className="font-semibold text-amber-300">
              Portfolio Disclaimer:
            </span>{" "}
            {disclaimer}
          </p>
        </div>
      </section>
      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get in Touch
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Let's Connect
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Interested in cybersecurity opportunities, professional
            discussions, or collaboration? Feel free to get in touch.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <Mail className="mr-2 inline h-4 w-4" />
              Email Me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Linkedin className="mr-2 inline h-4 w-4" />
              LinkedIn
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <a
              href={`mailto:${profile.email}`}
              className="transition hover:text-cyan-400"
            >
              <Mail className="mr-2 inline h-4 w-4" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="transition hover:text-cyan-400"
            >
              <Phone className="mr-2 inline h-4 w-4" />
              {profile.phone}
            </a>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>
            Cybersecurity • Risk Management • Security Operations
          </p>
        </div>
      </footer>
    </main>
  );
}
