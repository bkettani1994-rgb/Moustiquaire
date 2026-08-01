"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";

const QUICK_REPLIES = [
  "Comment prendre mes mesures ?",
  "Quel est le délai de livraison ?",
  "Puis-je installer moi-même ?",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    {
      from: "bot",
      text: "Bonjour 👋 Je suis Sara, votre conseillère Airnet. Comment puis-je vous aider ?",
    },
  ]);
  const [input, setInput] = useState("");

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          from: "bot",
          text: "Merci pour votre message ! Notre équipe vous répond en général en moins de 10 minutes durant les heures d'ouverture.",
        },
      ]);
    }, 700);
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex h-[480px] w-[340px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-lift"
            role="dialog"
            aria-label="Chat en direct"
          >
            <div className="flex items-center justify-between bg-ink-900 px-5 py-4 text-white">
              <div>
                <p className="text-sm font-semibold">Sara · Conseillère Airnet</p>
                <p className="flex items-center gap-1.5 text-xs text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> En ligne
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Fermer le chat">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.from === "bot"
                      ? "bg-ink-50 text-ink-800"
                      : "ml-auto bg-brand-500 text-ink-900"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="border-t border-ink-100 px-3 py-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-ink-200 px-3 py-1 text-xs text-ink-600 hover:border-brand-400 hover:text-brand-700"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Votre message..."
                  className="h-10 flex-1 rounded-full border border-ink-200 px-4 text-sm focus:border-brand-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-ink-900 text-white hover:bg-brand-600"
                  aria-label="Envoyer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-ink-900 shadow-lift"
        aria-label="Ouvrir le chat"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
