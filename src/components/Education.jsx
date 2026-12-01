import {
  GraduationCap,
  CalendarDays,
  MapPin,
  Award,
  ShieldCheck,
} from 'lucide-react';

import { resume } from '../data/resume';

const Education = () => {
  const education = resume.education ?? [];

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">

      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
        Education
      </p>

      <h2 className="mt-3 text-4xl font-bold md:text-6xl">
        Learning never{' '}
        <span className="text-blue-400">stops.</span>
      </h2>

      <p className="mt-4 max-w-2xl leading-7 text-[#a8bdd7]">
        My academic foundation in computer science,
        information technology and cyber security.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">

        {education.map((item, index) => {
          const Icon = index === 0
            ? GraduationCap
            : ShieldCheck;

          return (
            <article
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-[#23415f] bg-[#10243d] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-xl hover:shadow-blue-500/10"
            >

              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-500/25" />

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

                <h3 className="mt-6 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-blue-200">
                  {item.organization}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#a8bdd7]">

                  {item.period && (
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {item.period}
                    </span>
                  )}

                  {item.location && (
                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {item.location}
                    </span>
                  )}

                </div>

                {item.grade && (
                  <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-blue-400/20 bg-blue-400/10 px-4 py-3">

                    <Award
                      size={21}
                      className="text-blue-300"
                    />

                    <span className="font-semibold text-blue-200">
                      {item.grade}
                    </span>
                  </div>
                )}

                {(item.bullets ?? []).map((bullet, i) => (
                  <p
                    key={i}
                    className="mt-4 text-sm leading-7 text-[#a8bdd7]"
                  >
                    {bullet}
                  </p>
                ))}

              </div>
            </article>
          );
        })}

      </div>
    </section>
  );
};

export default Education;