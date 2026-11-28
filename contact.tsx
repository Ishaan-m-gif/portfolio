"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MessageCircle, ArrowUpRight, Send } from "lucide-react";
import { site } from "@/lib/site";
import { FadeIn, RevealText } from "./animations";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const reduce = useReducedMotion();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({
        title: "Please Complete The Form",
        description: "Name, Email, And Message Are Required.",
      });
      return;
    }

    setSubmitting(true);

    // Compose a mailto fallback so the message always reaches the designer.
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}${form.company ? ` (${form.company})` : ""}`,
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}${form.company ? `\n${form.company}` : ""}`,
    );
    const mailto = `mailto:${site.email}?subject=${subject}&body=${body}`;

    // Briefly simulate dispatch then trigger the mail client.
    await new Promise((r) => setTimeout(r, 600));
    window.location.href = mailto;

    toast({
      title: "Opening Your Email Client",
      description: "If Nothing Happens, Email Me Directly At " + site.email,
    });

    setSubmitting(false);
  };

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Contact)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-2 text-foreground"
              text="Contact."
            />
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Left — direct channels */}
          <FadeIn className="md:col-span-5">
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center justify-between gap-4 border border-border p-5 hover:border-white/40 hover:bg-white/[0.02] transition-colors duration-300"
                >
                  <span className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="grid place-items-center h-10 w-10 border border-border"
                    >
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="eyebrow">Email</span>
                      <span className="text-sm text-foreground mt-1">
                        {site.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>

              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                    "Hi Ishaan, I came across your portfolio and would like to discuss a project.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border border-border p-5 hover:border-white/40 hover:bg-white/[0.02] transition-colors duration-300"
                >
                  <span className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="grid place-items-center h-10 w-10 border border-border"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="eyebrow">WhatsApp</span>
                      <span className="text-sm text-foreground mt-1">
                        {site.phone}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            </ul>
          </FadeIn>

          {/* Right — form */}
          <FadeIn className="md:col-span-7" delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="border border-border p-6 md:p-10 space-y-6"
              aria-label="Contact form"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field
                  label="Your Name"
                  required
                  htmlFor="name"
                >
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-white transition-colors"
                  />
                </Field>
                <Field label="Email" required htmlFor="email">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@company.com"
                    className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-white transition-colors"
                  />
                </Field>
              </div>

              <Field label="Company / Organisation" htmlFor="company">
                <input
                  id="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  placeholder="Optional"
                  className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-white transition-colors"
                />
              </Field>

              <Field label="Project Brief" required htmlFor="message">
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell Me About The Product, The Timeline, And What You Need."
                  className="w-full bg-transparent border-0 border-b border-border py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-white transition-colors resize-none"
                />
              </Field>

              <div className="flex items-center justify-end pt-4">
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileTap={reduce ? {} : { scale: 0.97 }}
                  className="group inline-flex items-center gap-2 h-12 px-6 bg-white text-black text-sm font-medium hover:bg-white/85 transition-colors duration-300 disabled:opacity-50"
                >
                  {submitting ? "Preparing…" : "Send Message"}
                  <Send
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </motion.button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={htmlFor}
        className="eyebrow"
      >
        {label}
        {required ? <span aria-hidden className="text-foreground ml-1">*</span> : null}
      </label>
      {children}
    </div>
  );
}
