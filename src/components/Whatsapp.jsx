import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { X, ArrowUpRight } from 'lucide-react';

const Whatsapp = () => {
  const [open, setOpen] = useState(false);

  return (
    <aside className="fixed bottom-5 right-5 z-40">

      <div className="flex flex-col items-end gap-3">

        {open && (
          <div
            id="whatsapp-panel"
            className="w-[min(288px,calc(100vw-40px))] overflow-hidden rounded-3xl border border-[#23415f] bg-[#10243d] shadow-2xl shadow-black/40"
          >

            <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-400 p-4">

              <div className="flex items-center gap-3">
                <FaWhatsapp
                  size={25}
                  className="text-white"
                />

                <div>
                  <p className="font-semibold text-white">
                    Let's Chat
                  </p>

                  <p className="text-xs text-blue-100">
                    Connect on WhatsApp
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp panel"
                className="rounded-lg p-1 text-white hover:bg-white/20"
              >
                <X size={21} />
              </button>

            </div>

            <div className="p-5">

              <p className="text-sm leading-6 text-[#a8bdd7]">
                Scan the QR code or click below to
                start a conversation.
              </p>

              <img
                src="/whatsapp.jpg"
                alt="WhatsApp QR code"
                onError={e => {
                  e.currentTarget.style.display = 'none';
                }}
                className="mx-auto mt-4 w-40 rounded-xl bg-white p-2"
              />

              <a
                href="https://wa.me/919368006517"
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-400 px-4 py-3 text-sm font-semibold text-[#071426] transition hover:bg-blue-300"
              >
                Start Conversation
                <ArrowUpRight size={16} />
              </a>

            </div>
          </div>
        )}

        <button
          type="button"
          aria-label={
            open
              ? 'Close WhatsApp chat'
              : 'Open WhatsApp chat'
          }
          aria-expanded={open}
          aria-controls={
            open ? 'whatsapp-panel' : undefined
          }
          onClick={() => setOpen(!open)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-sky-300 text-[#071426] shadow-lg shadow-blue-500/30 transition duration-300 hover:scale-110"
        >
          {open
            ? <X size={26} />
            : <FaWhatsapp size={29} />
          }
        </button>

      </div>
    </aside>
  );
};

export default Whatsapp;