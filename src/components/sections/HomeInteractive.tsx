"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlayCircle, X } from "lucide-react";
import { ECOMMERCE_SCENARIOS } from "@/content/features";
import { ChatDemo } from "@/components/mockups/ChatDemo";
import { SITE } from "@/content/site";
import { leadSchema, type LeadInput } from "@/lib/validators";
import { trackEvent } from "@/lib/events";

export function VideoTourButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-brand-600 transition-colors py-2"
      >
        <PlayCircle className="w-5 h-5 text-brand-600" />
        Watch 90-second tour
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-ink-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${SITE.youtubeDemoId}?autoplay=1`}
              title="WhatzBot 90-second tour"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </>
  );
}

export function EcommerceScenarioCarousel() {
  const [activeId, setActiveId] = useState<string>(ECOMMERCE_SCENARIOS[0].id);
  const current =
    ECOMMERCE_SCENARIOS.find((s) => s.id === activeId) ?? ECOMMERCE_SCENARIOS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 space-y-2.5">
        {ECOMMERCE_SCENARIOS.map((s) => {
          const active = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all ${
                active
                  ? "bg-white border-brand-500 shadow-md"
                  : "bg-white/60 border-slate-200 hover:bg-white"
              }`}
            >
              <p className="font-display font-bold text-base text-ink-950">
                {s.title}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{s.trigger}</p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-6 flex flex-col items-center">
        <ChatDemo
          title="WhatzBot Commerce"
          subtitle="Example flow"
          messages={current.messages}
        />
      </div>
    </div>
  );
}

export function FinalCtaForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "+91 ",
      consent: undefined as unknown as true,
      honeypot: "",
    },
  });

  const onSubmit = async (data: LeadInput) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      trackEvent("demo_submit", { form: "home_final" });
      setStatus("success");
      reset({ firstName: "", lastName: "", email: "", phone: "+91 ", honeypot: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[24px] bg-white text-ink-950 p-6 sm:p-8 space-y-4 shadow-2xl"
      noValidate
    >
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("honeypot")} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1">First name</label>
          <input
            type="text"
            {...register("firstName")}
            className="w-full h-12 px-3.5 rounded-lg border border-slate-200 text-sm"
          />
          {errors.firstName && <p className="text-xs text-rose-500 mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1">Last name</label>
          <input
            type="text"
            {...register("lastName")}
            className="w-full h-12 px-3.5 rounded-lg border border-slate-200 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full h-12 px-3.5 rounded-lg border border-slate-200 text-sm"
          />
          {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-700 mb-1">Phone / Mobile</label>
          <input
            type="tel"
            {...register("phone")}
            className="w-full h-12 px-3.5 rounded-lg border border-slate-200 text-sm"
          />
          {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <label className="flex items-start gap-2 text-xs text-slate-500 cursor-pointer">
        <input type="checkbox" {...register("consent")} className="mt-0.5 accent-brand-600" />
        <span>I agree to be contacted by WhatzBot and accept the Privacy Policy.</span>
      </label>
      {errors.consent && <p className="text-xs text-rose-500">{errors.consent.message}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full h-12 rounded-full bg-brand-500 text-ink-950 font-semibold text-sm hover:bg-brand-600 hover:text-white transition-colors"
      >
        {status === "loading" ? "Creating..." : "Create free account"}
      </button>

      {status === "success" && (
        <p className="text-sm font-medium text-brand-600">
          You are in. We will email you within one business day.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm font-medium text-rose-500">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
