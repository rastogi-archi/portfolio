import {
  Briefcase,
  CalendarDays,
  ChevronDown,
} from 'lucide-react';

import { resume } from '../data/resume';

const Journey = () => {
  const experience = resume.experience ?? [];

  return (
    <section className="bg-[#091a30]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
            Professional Experience
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-6xl">
          Where I{' '}
          <span className="text-blue-400">worked.</span>
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-[#a8bdd7]">
          My professional journey through software
          development, AI integration, deployment and
          real-world engineering challenges.
        </p>

        <div className="relative mt-12 space-y-6 border-l border-blue-400/30 pl-6 md:pl-10">

          {experience.map((entry, index) => (
            <details
              key={`${entry.title}-${index}`}
              open={index === 0}
              className="group relative rounded-3xl border border-[#23415f] bg-[#10243d] p-6 transition hover:border-blue-400/60 md:p-8"
            >
              <div className="absolute -left-[33px] top-8 h-4 w-4 rounded-full bg-blue-400 ring-4 ring-[#091a30] md:-left-[49px]" />

              <summary className="cursor-pointer list-none">

                <div className="flex items-start justify-between gap-4">

                  <div className="flex flex-col gap-4 sm:flex-row">

                    <div className="h-fit w-fit rounded-2xl bg-blue-400/10 p-4">
                      <Briefcase
                        size={28}
                        className="text-blue-300"
                      />
                    </div>

                    <div>
                      <p className="flex items-center gap-2 text-sm text-blue-300">
                        <CalendarDays size={15} />
                        {entry.period}
                      </p>

                      <h3 className="mt-3 text-xl font-bold md:text-2xl">
                        {entry.title}
                      </h3>

                      <p className="mt-2 font-medium text-blue-200">
                        {entry.organization}
                      </p>
                    </div>

                  </div>

                  <ChevronDown
                    className="shrink-0 text-blue-300 transition-transform group-open:rotate-180"
                    size={24}
                  />
                </div>

              </summary>

              <div className="mt-7 border-t border-[#23415f] pt-6">
                <h4 className="mb-4 font-semibold text-blue-200">
                  Responsibilities & Contributions
                </h4>

                <ul className="space-y-4">
                  {(entry.bullets ?? []).map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-7 text-[#a8bdd7]"
                    >
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />

                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

            </details>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Journey;