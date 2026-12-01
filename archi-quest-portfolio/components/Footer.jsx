import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa';

import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Heart,
} from 'lucide-react';

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Education', '#education'],
  ['Skills', '#tech-stack'],
  ['Projects', '#projects'],
  ['Achievements', '#achievements'],
  ['Contact', '#contact'],
];

const socials = [
  {
    name: 'GitHub',
    Icon: FaGithub,
    href: 'https://github.com/rastogi-archi',
  },
  {
    name: 'LinkedIn',
    Icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/archi-rastogi',
  },
  {
    name: 'WhatsApp',
    Icon: FaWhatsapp,
    href: 'https://wa.me/919368006517',
  },
  {
    name: 'Email',
    Icon: Mail,
    href: 'mailto:rastogiarchi18@gmail.com',
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-[#23415f] bg-[#06101f]">

      <div className="mx-auto max-w-6xl px-5 py-12">

        <div className="grid gap-10 md:grid-cols-3">

          <div>

            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >

              <span className="text-xl font-bold">
                Archi Rastogi
              </span>
            </a>

            <p className="mt-5 text-sm leading-7 text-[#a8bdd7]">
              Software Engineer passionate about full-stack
              development, Generative AI, cloud technologies
              and creating meaningful digital experiences.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              {socials.map(({ name, Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target={
                    href.startsWith('https:')
                      ? '_blank'
                      : undefined
                  }
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-[#23415f] bg-[#10243d] text-xl text-blue-200 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-400/10"
                >
                  <Icon />
                </a>
              ))}

            </div>
          </div>

          {/* Navigation links */}

          <div>
            <h3 className="font-semibold text-blue-300">
              Quick Links
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-4">

              {navigation.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm text-[#a8bdd7] transition hover:text-blue-300"
                >
                  {label}
                </a>
              ))}

            </div>
          </div>

          {/* Contact information */}

          <div>
            <h3 className="font-semibold text-blue-300">
              Let's Connect
            </h3>

            <p className="mt-5 text-sm leading-7 text-[#a8bdd7]">
              Have an interesting project, opportunity or
              collaboration in mind? Let's talk.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-400 px-5 py-3 text-sm font-semibold text-[#071426] transition hover:bg-blue-300"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        {/* Bottom footer */}

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#23415f] pt-6 md:flex-row">

          <p className="text-sm text-[#a8bdd7]">
            © {new Date().getFullYear()} Archi Rastogi.
            All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group flex items-center gap-2 rounded-full border border-[#23415f] px-4 py-2 text-sm text-blue-300 transition hover:border-blue-300"
          >
            Back to top

            <ArrowUp
              size={17}
              className="transition group-hover:-translate-y-1"
            />
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;