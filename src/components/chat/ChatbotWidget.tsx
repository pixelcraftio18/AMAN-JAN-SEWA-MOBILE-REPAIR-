"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Loader2, Send, ShieldCheck, X } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cx } from "@/lib/utils";

interface Msg {
  role: "user" | "bot";
  text: string;
  links?: Array<{ label: string; href: string }>;
}

export function ChatbotWidget() {
  const { locale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const session = useRef("");
  const listRef = useRef<HTMLDivElement>(null);

  if (!session.current && typeof window !== "undefined") {
    session.current =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : String(Date.now());
  }

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "bot", text: t.chat.intro }]);
    }
  }, [open, messages.length, t.chat.intro]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    const value = text.trim();
    if (!value || loading) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: value, locale, sessionId: session.current }),
      });
      const data = (await res.json()) as { text?: string; links?: Msg["links"]; sessionId?: string };
      if (data.sessionId) session.current = data.sessionId;
      setMessages((m) => [...m, { role: "bot", text: data.text || t.chat.error, links: data.links ?? [] }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: t.chat.error }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.chat.title}
        title={t.chat.title}
        className="fixed bottom-[4.75rem] right-3.5 z-40 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-navy-800 text-white shadow-[0_16px_32px_-12px_rgba(10,31,68,0.75)] ring-2 ring-white transition hover:scale-105 hover:bg-navy-700 lg:bottom-6 lg:right-6 lg:h-14 lg:w-14"
      >
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-saffron-500" />
        {open ? <X size={23} /> : <Bot size={24} />}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t.chat.title}
          className="fixed bottom-[8.5rem] right-3 z-40 flex h-[min(68vh,540px)] w-[calc(100vw-1.5rem)] max-w-[380px] animate-fade-up flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-2xl lg:bottom-24 lg:right-6"
        >
          <div className="flex items-center justify-between gap-2 bg-navy-800 px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
                <Bot size={19} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold">{t.chat.title}</p>
                <p className="truncate text-xs text-navy-100">{t.chat.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.common.close}
              className="rounded-lg p-1.5 text-navy-100 hover:bg-white/10 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
          <div ref={listRef} className="scrollbar-thin flex-1 space-y-3 overflow-y-auto px-3 py-4">
            {messages.map((m, i) => (
              <div key={i} className={cx("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cx(
                    "max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    m.role === "user"
                      ? "rounded-br-md bg-navy-800 text-white"
                      : "rounded-bl-md bg-navy-50 text-navy-900",
                  )}
                >
                  {m.text}
                  {m.links && m.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.links.map((l) =>
                        l.href.startsWith("/") ? (
                          <Link
                            key={l.href + l.label}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="chip bg-saffron-100 text-saffron-700 hover:bg-saffron-200"
                          >
                            {l.label}
                          </Link>
                        ) : (
                          <a
                            key={l.href + l.label}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="chip bg-saffron-100 text-saffron-700 hover:bg-saffron-200"
                          >
                            {l.label} <ArrowUpRight size={12} />
                          </a>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 rounded-2xl bg-navy-50 px-3.5 py-2.5 text-sm text-navy-700">
                  <Loader2 size={16} className="animate-spin" /> …
                </span>
              </div>
            )}
          </div>
          <div className="border-t border-navy-100 px-3 pt-2">
            <div className="scrollbar-thin flex gap-1.5 overflow-x-auto pb-2">
              {t.chat.chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => void send(c)}
                  className="chip shrink-0 cursor-pointer bg-white text-navy-800 ring-1 ring-navy-200 hover:bg-navy-50"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-center gap-2 border-t border-navy-100 p-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chat.placeholder}
              maxLength={500}
              className="input !py-2 text-sm"
              aria-label={t.chat.placeholder}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn btn-primary h-10 w-10 shrink-0 !p-0"
              aria-label={t.chat.send}
            >
              <Send size={17} />
            </button>
          </form>
          <p className="flex items-center gap-1.5 bg-navy-50 px-3 py-1.5 text-[11px] text-navy-600">
            <ShieldCheck size={12} className="shrink-0" />
            <span className="truncate">{t.chat.disclaimer}</span>
          </p>
        </div>
      )}
    </>
  );
}
