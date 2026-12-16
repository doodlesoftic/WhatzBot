"use client";

import { useState, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { CheckCheck, Pause, Play } from "lucide-react";

export interface ChatMessage {
  from: "user" | "bot" | "agent";
  text: string;
}

export function ChatDemo({
  title = "WhatzBot Store",
  subtitle = "Official WhatsApp API",
  messages,
}: {
  title?: string;
  subtitle?: string;
  messages: readonly ChatMessage[];
}) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? messages.length : 1);
  const [typing, setTyping] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setCount(reduced ? messages.length : 1);
    setTyping(false);
  }, [messages, reduced]);

  useEffect(() => {
    if (reduced || paused) return;

    if (count >= messages.length) {
      const reset = setTimeout(() => {
        setCount(1);
        setTyping(false);
      }, 3500);
      return () => clearTimeout(reset);
    }

    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setCount((c) => c + 1);
    }, 1050);

    return () => clearTimeout(t);
  }, [count, paused, reduced, messages.length]);

  return (
    <div className="rounded-[24px] bg-white border border-slate-200 shadow-xl overflow-hidden w-full max-w-[360px] mx-auto">
      <div className="bg-ink-950 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-500 text-ink-950 font-display font-bold flex items-center justify-center text-xs">
            W
          </div>
          <div>
            <p className="text-xs font-semibold leading-tight">{title}</p>
            <p className="text-[10px] text-brand-500">{subtitle}</p>
          </div>
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play chat" : "Pause chat"}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      <div className="p-4 space-y-2.5 bg-[#EFEAE2]/50 min-h-[250px] flex flex-col justify-end">
        {messages.slice(0, count).map((m, i) => {
          const isBot = m.from !== "user";
          return (
            <div key={i} className={`flex ${isBot ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm ${
                  isBot
                    ? "bg-white text-ink-950 rounded-tl-sm border border-slate-200"
                    : "bg-brand-100 text-ink-950 rounded-tr-sm"
                }`}
              >
                <p>{m.text}</p>
                <div className="flex justify-end items-center gap-1 mt-1 text-[9px] text-slate-500">
                  <span>10:42</span>
                  {!isBot && <CheckCheck className="w-3 h-3 text-brand-600" />}
                </div>
              </div>
            </div>
          );
        })}
        {typing && !paused && !reduced && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-3.5 py-2.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500/60 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500/60 animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500/60 animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
