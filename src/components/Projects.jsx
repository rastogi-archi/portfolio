import { useState } from 'react';

import {
  ArrowUpRight,
  Github,
  HeartPulse,
  MessagesSquare,
  WashingMachine,
} from 'lucide-react';

const projects = [
  {
    title: 'HealthLink',
    Icon: HeartPulse,
    category: 'Healthcare / Full Stack',
    description:
      'A healthcare platform with role-based dashboards for patients, doctors and administrators.',
    features: [
      'Role-based patient, doctor and admin dashboards',
      'Secure JWT authentication',
      'Online appointment management',
      'Stripe and Razorpay payment integration',
    ],
    skills: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Stripe',
      'Razorpay',
    ],
    live: 'https://health-link-klam.vercel.app',
  },
  {
    title: 'Query Solver',
    Icon: MessagesSquare,
    category: 'Collaboration / Full Stack',
    description:
      'A collaborative full-stack platform designed for query posting, searching and resolution.',
    features: [
      'Query posting and searching',
      'Responsive user interface',
      'Redux state management',
      'REST API integration',
    ],
    skills: [
      'React.js',
      'Redux',
      'Node.js',
      'MongoDB',
      'Docker',
    ],
    // image: '/project1.jpg',
    github: 'https://github.com/rastogi-archi/Query-Solver',
    live: 'https://query-solver-frontend.onrender.com',
  },
  {
    title: 'LaundryMate',
    Icon: WashingMachine,
    category: 'Booking / Full Stack',
    description:
      'A hostel laundry booking platform that helps students manage laundry slots and machine availability.',
    features: [
      'Laundry slot booking',
      'Machine availability management',
      'Responsive booking interface',
      'Next.js API routes',
    ],
    skills: [
      'Next.js',
      'Tailwind CSS',
      'Shadcn UI',
      'MongoDB',
    ],
    // image: '/laundrymate.jpg',
    github: 'https://github.com/rastogi-archi/washing',
    live: 'https://washing-wk6y.vercel.app',
  },
];


const Projects = () => {
  const [selected, setSelected] = useState(0);

  const project = projects[selected];
  const ProjectIcon = project.Icon;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-5 md:py-16">

      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
        Selected Work
      </p>

      <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
        Built to{' '}
        <span className="text-blue-400">solve.</span>
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#a8bdd7]">
        A collection of applications I've built to solve
        real-world problems using modern technologies.
      </p>

      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1fr_1.5fr]">

        {/* Project selector */}

        <div className="flex flex-col gap-3">

          {projects.map((item, index) => {
            const Icon = item.Icon;

            return (
              <button
                key={item.title}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={`group rounded-xl border p-4 text-left transition duration-300 ${
                  selected === index
                    ? 'border-blue-400 bg-blue-400/10'
                    : 'border-[#23415f] bg-[#10243d] hover:border-blue-400/50'
                }`}
              >
                <div className="flex items-center gap-3">

                  <div className="shrink-0 rounded-lg bg-blue-400/10 p-2.5">
                    <Icon
                      size={22}
                      className="text-blue-300"
                    />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-base font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#a8bdd7]">
                      {item.category}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={17}
                    className={`shrink-0 transition-transform ${
                      selected === index
                        ? 'text-blue-300'
                        : 'text-slate-500'
                    } group-hover:translate-x-0.5`}
                  />

                </div>
              </button>
            );
          })}

        </div>

        {/* Compact selected project card */}

        <article
          key={project.title}
          className="w-full overflow-hidden rounded-2xl border border-[#23415f] bg-[#10243d]"
        >

          {/* Compact project details */}

          <div className="p-4 sm:p-5">

            <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-300">
              {project.category}
            </p>

            <h3 className="mt-2 text-xl font-bold sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#a8bdd7]">
              {project.description}
            </p>

            <h4 className="mt-4 text-sm font-semibold text-blue-200">
              Key Features
            </h4>

            <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">

              {project.features.map(feature => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-5 text-[#a8bdd7]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />

                  {feature}
                </li>
              ))}

            </ul>

            {/* Technology badges */}

            <div className="mt-4 flex flex-wrap gap-1.5">

              {project.skills.map(skill => (
                <span
                  key={skill}
                  className="rounded-md border border-blue-400/10 bg-blue-400/10 px-2.5 py-1 text-[11px] text-blue-200"
                >
                  {skill}
                </span>
              ))}

            </div>

            {/* Action buttons */}

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#23415f] pt-4">

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#23415f] px-3 py-2 text-xs font-semibold transition hover:border-blue-300 hover:text-blue-300"
                >
                  <Github size={15} />
                  Source Code
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-400 px-3 py-2 text-xs font-semibold text-[#071426] transition hover:bg-blue-300"
                >
                  Live Demo
                  <ArrowUpRight size={15} />
                </a>
              )}

            </div>

          </div>
        </article>

      </div>
    </section>
  );
};

export default Projects;
