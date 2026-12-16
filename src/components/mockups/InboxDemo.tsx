"use client";

export function InboxDemo() {
  const threads = [
    { name: "Priya S.", msg: "Is size M available?", agent: "Ananya", badge: "Sales" },
    { name: "Rohan K.", msg: "Payment link received", agent: "Bot", badge: "Auto" },
    { name: "Meera D.", msg: "Need invoice PDF", agent: "Vikram", badge: "Support" },
  ];

  return (
    <div className="rounded-[20px] bg-white border border-slate-200 p-4 space-y-2.5 shadow-sm">
      <div className="flex items-center justify-between text-xs font-semibold text-ink-700 pb-2 border-b border-slate-200">
        <span>Shared Team Inbox</span>
        <span className="text-brand-600">3 active</span>
      </div>
      {threads.map((t) => (
        <div
          key={t.name}
          className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-cloud-50 border border-slate-200/70"
        >
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink-950">{t.name}</p>
            <p className="text-[11px] text-slate-500 truncate">{t.msg}</p>
          </div>
          <div className="text-right shrink-0">
            <span className="inline-block px-2 py-0.5 rounded-full bg-brand-100 text-brand-600 text-[10px] font-semibold">
              {t.badge}
            </span>
            <p className="text-[10px] text-slate-500 mt-0.5">{t.agent}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
