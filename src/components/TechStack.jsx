
import { useState } from 'react';

import {
  Code2,
  Monitor,
  Server,
  Brain,
  Database,
  Cloud,
  Wrench,
  Search,
  X,
  Sparkles,
  Layers,
  ArrowUpRight,
  Trophy,
  Terminal,
  Cpu,
  Braces,
  Command,
} from 'lucide-react';

import * as Si from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';

import { resume } from '../data/resume';


// Technology-specific icons and brand colors

const technologyIcons = {
  Java: [FaJava, '#f89820'],
  Python: [Si.SiPython, '#3776AB'],
  C: [Si.SiC, '#659AD2'],
  'C++': [Si.SiCplusplus, '#659AD2'],
  JavaScript: [Si.SiJavascript, '#F7DF1E'],
  TypeScript: [Si.SiTypescript, '#3178C6'],
  PHP: [Si.SiPhp, '#8993BE'],

  'React.js': [Si.SiReact, '#61DAFB'],
  React: [Si.SiReact, '#61DAFB'],
  'Next.js': [Si.SiNextdotjs, '#FFFFFF'],
  Redux: [Si.SiRedux, '#A78BFA'],
  'Tailwind CSS': [Si.SiTailwindcss, '#38BDF8'],
  Bootstrap: [Si.SiBootstrap, '#A855F7'],
  HTML5: [Si.SiHtml5, '#E34F26'],
  HTML: [Si.SiHtml5, '#E34F26'],
  CSS3: [Si.SiCss3, '#60A5FA'],
  CSS: [Si.SiCss3, '#60A5FA'],
  'Shadcn UI': [Si.SiShadcnui, '#FFFFFF'],

  'Node.js': [Si.SiNodedotjs, '#83CD29'],
  'Express.js': [Si.SiExpress, '#E2E8F0'],
  Laravel: [Si.SiLaravel, '#FF2D20'],
  'REST APIs': [Braces, '#38BDF8'],
  Kafka: [Si.SiApachekafka, '#E2E8F0'],
  Axios: [Si.SiAxios, '#A78BFA'],

  'Generative AI': [Brain, '#C084FC'],
  LLMs: [Cpu, '#60A5FA'],
  'Prompt Engineering': [Sparkles, '#FBBF24'],
  RAG: [Layers, '#2DD4BF'],
  NLP: [Brain, '#A78BFA'],

  MongoDB: [Si.SiMongodb, '#47A248'],
  MySQL: [Si.SiMysql, '#38BDF8'],
  PostgreSQL: [Si.SiPostgresql, '#699ECA'],
  Redis: [Si.SiRedis, '#DC382D'],
  Firebase: [Si.SiFirebase, '#FFCA28'],

  Docker: [Si.SiDocker, '#2496ED'],
  Kubernetes: [Si.SiKubernetes, '#326CE5'],
  'GitHub Actions': [Si.SiGithubactions, '#2088FF'],
  AWS: [FaAws, '#FF9900'],
  'AWS EC2': [FaAws, '#FF9900'],
  'AWS S3': [FaAws, '#FF9900'],
  'AWS IAM': [FaAws, '#FF9900'],
  Nginx: [Si.SiNginx, '#009639'],

  Git: [Si.SiGit, '#F05032'],
  GitHub: [Si.SiGithub, '#FFFFFF'],
  Postman: [Si.SiPostman, '#FF6C37'],
  'VS Code': [Code2, '#007ACC'],
  DSA: [Terminal, '#38BDF8'],
  OOPs: [Command, '#A78BFA'],
  DBMS: [Database, '#2DD4BF'],
};


// Icons for category filters

const categoryIcons = {
  All: Layers,
  Languages: Code2,
  Frontend: Monitor,
  Backend: Server,
  'AI & LLMs': Brain,
  Databases: Database,
  'DevOps & Cloud': Cloud,
  'Tools & CS': Wrench,
};


const TechStack = () => {

  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const skills = resume?.skills ?? {};

  const categories = [
    'All',
    ...Object.keys(skills),
  ];

  const allItems = Object.entries(skills)
    .flatMap(([group, technologies]) =>
      (Array.isArray(technologies) ? technologies : [])
        .filter(name => typeof name === 'string')
        .map(name => ({
          group,
          name,
        }))
    );

  const items = allItems.filter(({ group, name }) =>
    (category === 'All' || category === group) &&
    name.toLowerCase().includes(
      query.trim().toLowerCase()
    )
  );

  const stats = [
    {
      value: `${allItems.length}+`,
      label: 'Technologies',
      Icon: Code2,
    },
    {
      value: Object.keys(skills).length,
      label: 'Skill Categories',
      Icon: Layers,
    },
    {
      value: '500+',
      label: 'DSA Problems',
      Icon: Trophy,
    },
  ];

  const resetFilters = () => {
    setCategory('All');
    setQuery('');
  };


  return (

    <section className="relative isolate overflow-hidden bg-[#071426] text-[#eff6ff]">

      {/* Decorative background grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(96,165,250,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.07) 1px, transparent 1px)',
          backgroundSize: '45px 45px',
          maskImage:
            'linear-gradient(to bottom, black, transparent)',
        }}
      />

      {/* Background glows */}

      <div className="pointer-events-none absolute -left-40 top-24 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/15 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px]" />


      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">

        {/* Section heading */}

        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2">

            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-300 sm:text-xs">
              My Technical Arsenal
            </span>

          </div>


          <h2 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">

            Technology{' '}

            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400 bg-clip-text text-transparent">
              Stack.
            </span>

          </h2>


          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#a8bdd7] md:text-base md:leading-8">

            The languages, frameworks and tools behind
            the things I build — from responsive web
            experiences to intelligent AI applications
            and scalable cloud infrastructure.

          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 to-cyan-300" />

        </div>


        {/* Statistics cards */}

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-3 md:gap-5">

          {stats.map(({ value, label, Icon }) => (

            <div
              key={label}
              className="group relative overflow-hidden rounded-2xl border border-blue-400/15 bg-[#10243d]/70 p-4 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 md:p-6"
            >

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-400/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative">

                <Icon
                  size={23}
                  className="mx-auto mb-3 text-blue-300"
                />

                <h3 className="text-2xl font-bold text-blue-300 sm:text-4xl">

                  {value}

                </h3>

                <p className="mt-2 text-[10px] text-slate-400 sm:text-sm">

                  {label}

                </p>

              </div>

            </div>

          ))}

        </div>


        {/* Filters and search panel */}

        <div className="mt-14 rounded-3xl border border-blue-400/15 bg-[#10243d]/50 p-4 backdrop-blur-xl md:p-6">


          {/* Filter buttons */}

          <div className="flex flex-wrap justify-center gap-2 md:gap-3">

            {categories.map(group => {

              const Icon = categoryIcons[group] || Code2;

              const isActive = category === group;

              return (

                <button
                  key={group}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(group)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all duration-300 sm:px-4 sm:text-sm ${
                    isActive

                      ? 'border-blue-400 bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25'

                      : 'border-blue-400/10 bg-[#071426]/70 text-[#a8bdd7] hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-blue-200'
                  }`}
                >

                  <Icon size={16} />

                  {group}

                </button>

              );

            })}

          </div>


          {/* Search and result count */}

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-blue-400/10 pt-6 md:flex-row">

            <div className="flex w-full items-center gap-3 rounded-xl border border-blue-400/15 bg-[#071426] px-4 py-3 transition-all focus-within:border-blue-400 focus-within:shadow-lg focus-within:shadow-blue-500/10 md:max-w-md">

              <Search
                size={20}
                className="shrink-0 text-blue-400"
              />

              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Find a technology..."
                aria-label="Search technologies"
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />

              {query && (

                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-slate-400 transition hover:bg-blue-400/10 hover:text-blue-300"
                >

                  <X size={17} />

                </button>

              )}

            </div>


            <div className="flex items-center gap-2">

              <span className="h-2 w-2 rounded-full bg-blue-400 motion-safe:animate-pulse" />

              <p
                aria-live="polite"
                className="text-sm text-[#a8bdd7]"
              >

                Showing{' '}

                <span className="font-semibold text-blue-300">

                  {items.length}

                </span>

                {' '}of {allItems.length} technologies

              </p>

            </div>

          </div>

        </div>


        {/* Technology cards */}

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-5 xl:grid-cols-6">

          {items.map(({ group, name }) => {

            const [BrandIcon, color] =
              technologyIcons[name] ||
              [categoryIcons[group] || Code2, '#60A5FA'];

            const Icon =
              BrandIcon || categoryIcons[group] || Code2;


            return (

              <article
                key={`${group}-${name}`}
                style={{
                  '--skill-color': color,
                }}
                className="group relative isolate flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#10243d] to-[#091a30] px-3 py-6 text-center transition-all duration-500 hover:border-[var(--skill-color)] motion-safe:hover:-translate-y-2"
              >

                {/* Technology-specific glow */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      `radial-gradient(circle at 50% 30%, ${color}25, transparent 75%)`,
                  }}
                />


                {/* Icon container */}

                <div
                  className="relative flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-500 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6"
                  style={{
                    backgroundColor: `${color}12`,
                    borderColor: `${color}25`,
                    color,
                  }}
                >

                  <Icon size={34} aria-hidden="true" />

                </div>


                {/* Technology name */}

                <h3 className="mt-5 break-words text-sm font-semibold text-slate-100 transition-colors duration-300 group-hover:text-white">

                  {name}

                </h3>


                {/* Category label */}

                <p className="mt-1.5 text-[11px] text-slate-400">

                  {group}

                </p>


                {/* Bottom hover border */}

                <div
                  className="absolute bottom-0 left-0 h-0.5 w-full origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 15px ${color}`,
                  }}
                />

              </article>

            );

          })}

        </div>


        {/* Empty search results */}

        {items.length === 0 && (

          <div className="mt-7 rounded-3xl border border-dashed border-blue-400/25 bg-[#10243d]/50 px-5 py-16 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-400/10">

              <Search
                size={30}
                className="text-blue-300"
              />

            </div>

            <h3 className="mt-5 text-xl font-bold">

              No technologies found

            </h3>

            <p className="mt-3 text-sm text-[#a8bdd7]">

              Try another keyword or select a
              different category.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-500 hover:to-sky-500"
            >

              Reset Filters

            </button>

          </div>

        )}

      </div>

    </section>

  );

};

export default TechStack;
