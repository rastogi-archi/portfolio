
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Github,
  Linkedin,
} from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#071426] py-16 md:py-24">

      {/* Background glow */}

      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.25fr_0.85fr]">

        {/* Hero content */}

        <div>

          <h1 className="mt-7 text-5xl font-bold leading-none tracking-tight sm:text-7xl lg:text-8xl">
            Hi, I'm

            <span className="mt-2 block bg-gradient-to-r from-blue-300 via-blue-400 to-sky-300 bg-clip-text text-transparent">
              Archi
              <br />
              Rastogi.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-blue-100 md:text-2xl">
            Software Engineer · Full Stack & AI
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-[#a8bdd7]">
            I build scalable full-stack applications,
            integrate LLM-powered features and work with
            modern cloud technologies and DevOps workflows
            to create meaningful digital experiences.
          </p>

          {/* Action buttons */}

          <div className="mt-8 flex flex-wrap gap-3">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 text-sm font-semibold text-[#071426] transition hover:-translate-y-1 hover:bg-blue-300"
            >
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#23415f] px-5 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:border-blue-300"
            >
              Get in touch
              <ArrowRight size={18} />
            </a>

            <a
              href="/archi_resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 px-5 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-400/10"
            >
              <Download size={18} />
              Resume
            </a>

          </div>

          {/* Social links */}

          <div className="mt-8 flex gap-4">

            <a
              href="https://github.com/rastogi-archi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-[#23415f] p-3 text-blue-200 transition hover:border-blue-300 hover:bg-blue-400/10"
            >
              <Github size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/archi-rastogi"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-[#23415f] p-3 text-blue-200 transition hover:border-blue-300 hover:bg-blue-400/10"
            >
              <Linkedin size={21} />
            </a>

          </div>

        </div>

        {/* Profile image without box */}

        <div className="relative isolate mx-auto flex w-full max-w-md items-center justify-center">

          {/* Soft blue glow behind image */}

          <div className="pointer-events-none absolute -z-10 h-[80%] w-[80%] rounded-full bg-blue-500/20 blur-[90px]" />

          <img
            src="/archi_professional.png"
            alt="Archi Rastogi"
            className="relative h-auto w-full max-w-[420px] object-contain drop-shadow-[0_15px_35px_rgba(37,99,235,0.2)] transition-transform duration-700 motion-safe:hover:scale-105"
          />

        </div>

      </div>

    </section>
  );
};

export default Hero;
