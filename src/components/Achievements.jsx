import {
  Trophy,
  HeartHandshake,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

import { resume } from '../data/resume';

const Achievements = () => {
  const achievements = resume.achievements ?? [];

  const icons = [
    Trophy,
    HeartHandshake,
  ];

  return (
    <section className="bg-[#091a30]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
          Achievements & Leadership
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-6xl">
          More than{' '}
          <span className="text-blue-400">code.</span>
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-[#a8bdd7]">
          Milestones that reflect my passion for problem
          solving, continuous learning and contributing
          to the community.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {achievements.map((item, index) => {
            const Icon = icons[index] ?? Sparkles;

            return (
              <article
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-[#23415f] bg-[#10243d] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/10"
              >

                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-500/30" />

                <div className="relative">

                  <div className="flex items-center justify-between">

                    <div className="rounded-2xl bg-blue-400/10 p-4">
                      <Icon
                        size={32}
                        className="text-blue-300"
                      />
                    </div>

                    <span className="font-mono text-sm text-blue-300">
                      0{index + 1}
                    </span>

                  </div>

                  <h3 className="mt-7 text-2xl font-bold md:text-3xl">
                    {item.title}
                  </h3>

                  {item.organization && (
                    <p className="mt-3 font-medium text-blue-300">
                      {item.organization}
                    </p>
                  )}

                  {item.description && (
                    <p className="mt-4 leading-7 text-[#a8bdd7]">
                      {item.description}
                    </p>
                  )}

                  {(item.bullets ?? []).map((bullet, i) => (
                    <div
                      key={i}
                      className="mt-3 flex items-start gap-3 text-sm leading-6 text-[#a8bdd7]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-300" />

                      {bullet}
                    </div>
                  ))}

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 font-medium text-blue-300 hover:text-blue-100"
                    >
                      Learn more
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                </div>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Achievements;