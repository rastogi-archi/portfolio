
import {
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

const stats = [
  { value: '2', label: 'Internships' },
  { value: '500+', label: 'DSA Problems' },
  { value: '8.45', label: 'SGPA' },
];

const About = () => {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">

      {/* Section Heading */}

      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
        About Me
      </p>

      <h2 className="mt-3 text-4xl font-bold md:text-6xl">
        Beyond the{' '}
        <span className="text-blue-400">code.</span>
      </h2>

      <div className="mt-10 grid gap-5 md:grid-cols-3">

        {/* About Information */}

        <article className="rounded-3xl border border-[#23415f] bg-[#10243d] p-7 md:col-span-2">

          <h3 className="text-2xl font-bold">
            Curiosity meets creativity.
          </h3>

          <p className="mt-5 leading-8 text-[#a8bdd7]">
            I'm Archi Rastogi, a Software Engineer Intern
            at Lendsystem Pvt Ltd, with experience in
            full-stack development, Generative AI and
            DevOps.
          </p>

          <p className="mt-4 leading-8 text-[#a8bdd7]">
            My academic background includes Btech in Computer Science
            and Information Technology and Btech Honours in Cyber
            Security from Ajay Kumar Garg Engineering College.
          </p>

          <p className="mt-4 leading-8 text-[#a8bdd7]">
            I enjoy solving challenging problems, learning
            emerging technologies and building applications
            that make a difference.
          </p>

          {/* Statistics */}

          <div className="mt-7 grid grid-cols-3 gap-3">

            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="group rounded-xl border border-blue-400/10 bg-blue-400/5 p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-400/10 sm:p-5"
              >
                <strong className="block text-2xl font-bold text-blue-300 sm:text-3xl">
                  {value}
                </strong>

                <span className="mt-2 block text-xs text-slate-400">
                  {label}
                </span>
              </div>
            ))}

          </div>
        </article>

        {/* Location Card */}

        <article className="relative flex flex-col justify-center overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#173b63] to-[#10243d] p-7">

          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">

            <div className="inline-flex rounded-2xl border border-blue-400/20 bg-blue-400/10 p-4">
              <MapPin
                className="text-blue-300"
                size={30}
              />
            </div>

            <h3 className="mt-5 text-2xl font-bold">
              Based in India
            </h3>

            <p className="mt-2 text-[#a8bdd7]">
              Noida, Uttar Pradesh
            </p>

            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-400/10 px-5 py-3 text-sm font-medium text-blue-300 transition-all duration-300 hover:bg-blue-400 hover:text-[#071426]"
            >
              Let's connect

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

          </div>
        </article>

      </div>
    </section>
  );
};

export default About;
