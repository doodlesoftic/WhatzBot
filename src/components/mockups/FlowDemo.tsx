"use client";

import { Bot, MessageSquare, GitBranch, Zap } from "lucide-react";

export function FlowDemo() {
  const nodes = [
    { icon: Zap, label: "Trigger", title: "Keyword: 'Order'", color: "bg-brand-100 text-brand-600" },
    { icon: MessageSquare, label: "Message", title: "Send Catalog Carousel", color: "bg-azure-500/10 text-azure-500" },
    { icon: GitBranch, label: "Condition", title: "In Stock == True", color: "bg-amber-400/20 text-amber-400" },
    { icon: Bot, label: "AI Agent", title: "Answer & Checkout", color: "bg-violet-500/10 text-violet-500" },
  ];

  return (
    <div className="rounded-[20px] bg-ink-900 border border-white/10 p-5 text-white space-y-3">
      <div className="flex items-center justify-between text-xs text-white/60 pb-2 border-b border-white/10">
        <span className="font-mono">flow_order_assistant.wb</span>
        <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-500 font-semibold">
          Live
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nodes.map((n, i) => {
          const Icon = n.icon;
          return (
            <div
              key={n.title}
              className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-3"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${n.color}`}>
                <Icon className="w-4 h-4" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-white/50">
                  Step {i + 1} · {n.label}
                </p>
                <p className="text-xs font-semibold truncate">{n.title}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
