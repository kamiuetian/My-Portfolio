"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { PaperPlaneIcon, ReloadIcon } from "@radix-ui/react-icons";

type Inputs = { fullName: string; email: string; description: string };
export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<"success" | "error" | null>(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Message not accepted");
      const body = await response.json();
      if (!body.messageId) throw new Error("Delivery was not confirmed");
      setResult("success");
      reset();
    } catch {
      setResult("error");
    } finally {
      setLoading(false);
    }
  };
  const fieldClass = "mt-2 w-full rounded-md border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-500";
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-slate-200 py-14">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight text-slate-900">Let’s talk about your team.</h2>
          <p className="mt-5 max-w-md leading-relaxed text-slate-600">Hiring a full-stack engineer, building a product, or looking for a technical collaborator? Tell me about the role or problem you’re working on.</p>
          <a href="mailto:m.kamran@cuiatk.edu.pk" className="mt-6 inline-block break-all text-lg font-medium text-green-800 underline underline-offset-4">m.kamran@cuiatk.edu.pk</a>
          <p className="mt-4 text-sm text-slate-600">You can email me directly or use this form.</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Contact Muhammad Kamran">
          <div>
            <label htmlFor="contact-name" className="font-medium text-slate-800">Name</label>
            <input id="contact-name" autoComplete="name" maxLength={100} className={fieldClass} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "name-error" : undefined} {...register("fullName", { required: "Enter your name.", validate: value => !!value.trim() || "Enter your name." })} />
            {errors.fullName && <p id="name-error" role="alert" className="mt-1 text-sm text-red-700">{errors.fullName.message}</p>}
          </div>
          <div>
            <label htmlFor="contact-email" className="font-medium text-slate-800">Email</label>
            <input id="contact-email" type="email" autoComplete="email" maxLength={254} className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email", { required: "Enter your email.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." } })} />
            {errors.email && <p id="email-error" role="alert" className="mt-1 text-sm text-red-700">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="contact-message" className="font-medium text-slate-800">Message</label>
            <textarea id="contact-message" rows={5} maxLength={5000} className={fieldClass} placeholder="A role, project or engineering challenge…" aria-invalid={!!errors.description} aria-describedby={errors.description ? "message-error" : undefined} {...register("description", { required: "Add a message.", validate: value => !!value.trim() || "Add a message." })} />
            {errors.description && <p id="message-error" role="alert" className="mt-1 text-sm text-red-700">{errors.description.message}</p>}
          </div>
          <button type="submit" disabled={loading} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800 disabled:cursor-wait disabled:opacity-70">
            {loading ? <ReloadIcon className="animate-spin" aria-hidden="true" /> : <PaperPlaneIcon aria-hidden="true" />}{loading ? "Sending…" : "Send message"}
          </button>
          <div aria-live="polite" aria-atomic="true">
            {result === "success" && <p className="text-green-800">Your message has been sent. Thank you for getting in touch.</p>}
            {result === "error" && <p className="text-red-700">Your message wasn’t sent. Your draft is still here. Try again, or <a className="underline underline-offset-4" href="mailto:m.kamran@cuiatk.edu.pk">email me directly</a>.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
