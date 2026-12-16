"use client";

export function DashDemo() {
  const bars = [42, 68, 54, 82, 76, 94, 88];
  return (
    <div className="rounded-[20px] bg-white border border-slate-200 p-5 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">Broadcast Delivery</p>
          <p className="font-display font-extrabold text-2xl text-ink-950">98.4%</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-brand-100 text-brand-600 text-xs font-semibold">
          Real-time
        </span>
      </div>
      <div className="flex items-end gap-2 h-24 pt-2">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 bg-cloud-50 rounded-t-md h-full flex items-end">
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-brand-500 to-azure-500"
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
