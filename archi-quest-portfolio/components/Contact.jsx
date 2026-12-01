import { useState } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Linkedin,
  Github,
  LoaderCircle,
} from 'lucide-react';

const Contact = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const sendEmail = async e => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;

    setLoading(true);
    setStatus('');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success('Message sent successfully!');
      setStatus('Message sent successfully.');

      form.reset();
      setMessage('');

    } catch (error) {
      console.error('EmailJS error:', error);

      toast.error('Failed to send message.');

      setStatus(
        'Unable to send your message. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#23415f] bg-[#071426] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/10';

  return (
    <section className="relative overflow-hidden bg-[#071426]">

      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
          Contact
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-6xl">
          Let's build{' '}
          <span className="text-blue-400">
            something.
          </span>
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2">

          {/* Contact information */}

          <div>
            <h3 className="text-2xl font-semibold">
              Have something in mind?
            </h3>

            <p className="mt-4 max-w-md leading-8 text-[#a8bdd7]">
              Whether it's a professional opportunity,
              collaboration, interesting project or simply
              a conversation about technology, I'd love
              to hear from you.
            </p>

            <div className="mt-8 space-y-4">

              <a
                href="mailto:rastogiarchi18@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-[#23415f] bg-[#10243d] p-4 transition hover:border-blue-400"
              >
                <div className="rounded-xl bg-blue-400/10 p-3">
                  <Mail className="text-blue-300" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">
                    Email me
                  </p>

                  <p className="mt-1 break-all text-sm font-medium">
                    rastogiarchi18@gmail.com
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-blue-300"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/archi-rastogi"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#23415f] bg-[#10243d] p-4 transition hover:border-blue-400"
              >
                <div className="rounded-xl bg-blue-400/10 p-3">
                  <Linkedin className="text-blue-300" />
                </div>

                <div className="flex-1">
                  <p className="text-xs text-slate-400">
                    Professional network
                  </p>

                  <p className="mt-1 font-medium">
                    LinkedIn
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-blue-300"
                />
              </a>

              <a
                href="https://github.com/rastogi-archi"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#23415f] bg-[#10243d] p-4 transition hover:border-blue-400"
              >
                <div className="rounded-xl bg-blue-400/10 p-3">
                  <Github className="text-blue-300" />
                </div>

                <div className="flex-1">
                  <p className="text-xs text-slate-400">
                    Explore my code
                  </p>

                  <p className="mt-1 font-medium">
                    GitHub
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-blue-300"
                />
              </a>

              <div className="flex items-center gap-3 pt-4 text-sm text-[#a8bdd7]">
                <MapPin
                  size={19}
                  className="text-blue-300"
                />

                Noida, India
              </div>

            </div>
          </div>

          {/* Contact form */}

          <form
            onSubmit={sendEmail}
            aria-busy={loading}
            className="rounded-3xl border border-[#23415f] bg-[#10243d] p-6 md:p-8"
          >

            <h3 className="text-2xl font-bold">
              Send a message
            </h3>

            <div className="mt-6 space-y-5">

              <div>
                <label
                  htmlFor="from_name"
                  className="mb-2 block text-sm font-medium text-blue-100"
                >
                  Your Name
                </label>

                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="from_email"
                  className="mb-2 block text-sm font-medium text-blue-100"
                >
                  Email Address
                </label>

                <input
                  id="from_email"
                  name="from_email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-blue-100"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Tell me about your idea..."
                  rows={6}
                  maxLength={5000}
                  required
                  className={`${inputClass} resize-y`}
                />

                <p className="mt-2 text-right text-xs text-slate-400">
                  {message.length}/5000
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-400 to-sky-300 px-5 py-3.5 font-semibold text-[#071426] transition hover:shadow-lg hover:shadow-blue-500/20 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      size={19}
                      className="animate-spin"
                    />

                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight size={19} />
                  </>
                )}
              </button>

              {status && (
                <p
                  role="status"
                  className="text-center text-sm text-blue-200"
                >
                  {status}
                </p>
              )}

            </div>

          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;