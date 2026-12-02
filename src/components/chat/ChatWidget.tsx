"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useRef, useState, useEffect } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_CHARS = 300;
const QUICK_PROMPTS = [
  "Apa skill utamanya?",
  "Proyek apa saja?",
  "Bagaimana kontaknya?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Halo! Saya asisten virtual Mochammad Fernanda. Mau tahu lebih banyak tentang skill, pengalaman, atau proyek saya?",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open]);

  async function send(text: string) {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || loading) return;

    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      // Kirim hanya 6 pesan terakhir (hemat token)
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-6) }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply || "Maaf, terjadi kesalahan." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Maaf, koneksi bermasalah." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 md:bottom-7 md:right-7">
      <AnimatePresence initial={false}>
        {open && (
          <motion.section
            key="chat-panel"
            id="chat-widget-panel"
            role="dialog"
            aria-label="Chat tentang profil Veloxium"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="flex w-[calc(100vw-2.5rem)] max-w-[390px] origin-bottom-right flex-col overflow-hidden rounded-xl border-2 border-b-4 border-r-4 border-zprimary bg-[#f7f8ff] shadow-[0_24px_70px_rgba(20,30,70,0.28)]"
            style={{ height: "min(580px, calc(100dvh - 104px))" }}
          >
            <header className="relative overflow-hidden bg-zprimary px-4 pb-4 pt-4 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-20 h-44 w-44 rounded-full bg-zsecondary/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-12 h-24 w-40 rounded-full bg-zsecondary/20 blur-2xl"
              />
              <div className="relative flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.05 }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-white/30 bg-zsecondary shadow-[3px_3px_0_rgba(255,255,255,0.2)]"
                  >
                    <Sparkles size={20} aria-hidden="true" />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/65">
                      VLXM.DEV · PERSONAL AI
                    </p>
                    <h2 className="mt-1 truncate font-chonburi text-base leading-tight">
                      Tanya tentang saya
                    </h2>
                    <p className="mt-1 text-[11px] text-white/70">
                      Asisten virtual Mochammad Fernanda. 
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup chat"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white/80 transition hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              aria-live="polite"
              aria-relevant="additions text"
              className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((message, index) => (
                <motion.div
                  key={`${message.role}-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={`flex items-end gap-2 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "assistant" && (
                    <span
                      aria-hidden="true"
                      className="mb-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zsecondary/15 text-zsecondary"
                    >
                      <Sparkles size={14} />
                    </span>
                  )}
                  <div
                    className={`max-w-[86%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-5 shadow-sm ${
                      message.role === "user"
                        ? "rounded-br-md border border-zprimary bg-zprimary text-white"
                        : "rounded-bl-md border border-zprimary/10 bg-white text-zprimary"
                    }`}
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="mb-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zsecondary/15 text-zsecondary"
                  >
                    <Sparkles size={14} />
                  </span>
                  <div
                    role="status"
                    aria-label="Asisten sedang mengetik"
                    className="flex h-10 items-center gap-1 rounded-2xl rounded-bl-md border border-zprimary/10 bg-white px-3"
                  >
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        aria-hidden="true"
                        animate={{ y: [0, -3, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          delay: dot * 0.12,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-zsecondary"
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {messages.length <= 1 && (
                <div className="pt-2">
                  <p className="mb-2 ml-9 text-[10px] font-bold uppercase tracking-[0.16em] text-zprimary/50">
                    Coba tanyakan
                  </p>
                  <div className="flex flex-wrap gap-2 pl-9">
                    {QUICK_PROMPTS.map((prompt) => (
                      <motion.button
                        key={prompt}
                        type="button"
                        onClick={() => send(prompt)}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        className="rounded-lg border-2 border-b-4 border-r-4 border-zprimary/15 bg-white px-2.5 py-1.5 text-left text-[11px] font-semibold text-zprimary transition-colors hover:border-zsecondary hover:bg-[#f0f3ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zsecondary"
                      >
                        {prompt}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-zprimary/10 bg-white/95 p-3">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2 rounded-xl border-2 border-zprimary/15 bg-[#f7f8ff] p-1.5 transition-colors focus-within:border-zsecondary"
              >
                <input
                  value={input}
                  maxLength={MAX_CHARS}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Tulis pertanyaan..."
                  aria-label="Tulis pertanyaan tentang profil"
                  className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-zprimary outline-none placeholder:text-zprimary/45"
                />
                <motion.button
                  type="submit"
                  disabled={loading || !input.trim()}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Kirim pesan"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-b-4 border-r-4 border-zprimary bg-zsecondary text-white transition-colors hover:bg-zprimary disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zsecondary"
                >
                  <Send size={16} aria-hidden="true" />
                </motion.button>
              </form>
              <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-zprimary/50">
                <span>Fokus pada CV, skill, dan proyek</span>
                <span>
                  {input.length}/{MAX_CHARS}
                </span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <motion.span
          aria-hidden="true"
          className="hidden items-center gap-2 rounded-md border-2 border-b-4 border-r-4 border-zprimary bg-white px-3 py-2 text-xs font-bold text-zprimary shadow-md sm:flex"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="h-2 w-2 rounded-full bg-zsecondary" />
          Let&apos;s chat
        </motion.span>
        <motion.button
          type="button"
          onClick={() => setOpen((value) => !value)}
          whileHover={{ y: -2, scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          aria-label={open ? "Tutup chat" : "Buka chat"}
          aria-expanded={open}
          aria-controls="chat-widget-panel"
          className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-b-4 border-r-4 border-zprimary bg-zsecondary text-white shadow-[0_12px_30px_rgba(20,30,70,0.28)] transition-colors hover:bg-zprimary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zsecondary"
        >
          {!open && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.35], opacity: [0.4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full bg-zsecondary"
            />
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "message"}
              initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
              transition={{ duration: 0.16 }}
              className="relative"
            >
              {open ? (
                <X size={25} aria-hidden="true" />
              ) : (
                <MessageCircle size={25} aria-hidden="true" />
              )}
            </motion.span>
          </AnimatePresence>
          {!open && (
            <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-2 border-white bg-[#32c98a]" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
