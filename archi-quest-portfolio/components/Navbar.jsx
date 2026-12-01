import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['tech-stack', 'Skills'],
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setProgress(
        max > 0
          ? Math.min(100, Math.max(0, window.scrollY / max * 100))
          : 0
      );

      const current = [...links].reverse().find(([id]) => {
        const section = document.getElementById(id);

        return (
          section &&
          section.getBoundingClientRect().top <= 120
        );
      });

      setActive(
        max > 0 && window.scrollY >= max - 3
          ? 'contact'
          : current?.[0] || 'home'
      );
    };

    update();

    window.addEventListener('scroll', update, {
      passive: true,
    });

    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-400/10 bg-[#071426]/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        onKeyDown={e => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className="relative mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-5"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap text-lg font-bold"
        >
          Archi Rastogi
        </a>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-blue-300 xl:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div
          id="nav-links"
          className={`${open ? 'flex' : 'hidden'}
          absolute inset-x-0 top-full flex-col gap-2
          border-b border-blue-400/20 bg-[#10243d] p-5
          xl:static xl:flex xl:flex-row xl:border-0
          xl:bg-transparent xl:p-0`}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={
                active === id ? 'location' : undefined
              }
              className={`rounded-lg px-3 py-2 text-sm transition-all duration-300 ${
                active === id
                  ? 'bg-blue-400/10 font-semibold text-blue-300'
                  : 'text-slate-300 hover:bg-blue-400/5 hover:text-blue-300'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-sky-300"
        style={{ width: `${progress}%` }}
      />
    </header>
  );
};

export default Navbar;