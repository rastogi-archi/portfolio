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
    image: '/project1.jpg',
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
    image: '/laundrymate.jpg',
    github: 'https://github.com/rastogi-archi/washing',
    live: 'https://washing-wk6y.vercel.app',
  },
];

const Projects = () => {
  const [selected, setSelected] = useState(0);

  const project = projects[selected];
  const ProjectIcon = project.Icon;

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">

      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
        Selected Work
      </p>

      <h2 className="mt-3 text-4xl font-bold md:text-6xl">
        Built to{' '}
        <span className="text-blue-400">solve.</span>
      </h2>

      <p className="mt-4 max-w-2xl leading-7 text-[#a8bdd7]">
        A collection of applications I've built to solve
        real-world problems using modern technologies.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_2fr]">

        {/* Project selector */}

        <div className="flex flex-col gap-4">

          {projects.map((item, index) => {
            const Icon = item.Icon;

            return (
              <button
                key={item.title}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={`group rounded-2xl border p-5 text-left transition duration-300 ${
                  selected === index
                    ? 'border-blue-400 bg-blue-400/10'
                    : 'border-[#23415f] bg-[#10243d] hover:border-blue-400/50'
                }`}
              >

                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-blue-400/10 p-3">
                    <Icon
                      size={24}
                      className="text-blue-300"
                    />
                  </div>

                  <span className="font-mono text-sm text-blue-300">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[#a8bdd7]">
                  {item.category}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs text-blue-300">
                  Explore project
                  <ArrowUpRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </div>

              </button>
            );
          })}

        </div>

        {/* Selected project details */}

        <article
          key={project.title}
          className="overflow-hidden rounded-3xl border border-[#23415f] bg-[#10243d]"
        >

          <div className="relative grid aspect-video place-items-center overflow-hidden bg-gradient-to-br from-[#173b63] to-[#071426]">

            <div className="flex flex-col items-center gap-4">
              <ProjectIcon
                size={65}
                className="text-blue-300"
              />

              <span className="text-3xl font-bold text-blue-200">
                {project.title}
              </span>
            </div>

            {project.image && (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                onError={e => {
                  e.currentTarget.style.display = 'none';
                }}
                className="absolute inset-0 h-full w-full object-contain transition duration-700 motion-safe:hover:scale-105"
              />
            )}

          </div>

          <div className="p-6 md:p-8">

            <p className="text-xs uppercase tracking-widest text-blue-300">
              {project.category}
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              {project.title}
            </h3>

            <p className="mt-4 leading-7 text-[#a8bdd7]">
              {project.description}
            </p>

            <h4 className="mt-6 font-semibold text-blue-200">
              Key Features
            </h4>

            <ul className="mt-4 space-y-3">
              {project.features.map(feature => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-[#a8bdd7]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />

                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">

              {project.skills.map(skill => (
                <span
                  key={skill}
                  className="rounded-full border border-blue-400/10 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200"
                >
                  {skill}
                </span>
              ))}

            </div>

            <div className="mt-7 flex flex-wrap gap-3">

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#23415f] px-5 py-3 text-sm font-semibold transition hover:border-blue-300 hover:text-blue-300"
                >
                  <Github size={18} />
                  Source code
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 text-sm font-semibold text-[#071426] transition hover:bg-blue-300"
                >
                  Live Demo
                  <ArrowUpRight size={18} />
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