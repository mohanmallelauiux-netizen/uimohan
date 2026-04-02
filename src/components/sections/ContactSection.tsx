"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { site, storySections } from "@/content/site";
import { SectionHeader } from "@/components/section/SectionHeader";
import { easeOutExpo } from "@/lib/motion";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative border-t border-foreground/10 py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(56,189,248,0.11),transparent_58%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-20">
          <div>
            <SectionHeader
              chapter={storySections.contact.chapter}
              eyebrow={storySections.contact.eyebrow}
              title={storySections.contact.title}
              subtitle={storySections.contact.subtitle}
            />
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: easeOutExpo }}
              className="mt-10 max-w-md text-[0.95rem] leading-relaxed text-foreground/58"
            >
              Prefer email?{" "}
              <a
                className="font-medium text-foreground underline-offset-[5px] transition hover:underline"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </motion.p>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="rounded-[2rem] border border-foreground/10 bg-foreground/[0.03] p-9 shadow-[0_36px_120px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:shadow-[0_36px_120px_rgba(0,0,0,0.48)] sm:p-10"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6">
              <label className="grid gap-2 text-sm">
                <span className="text-foreground/58">Name</span>
                <input
                  required
                  name="name"
                  className="h-12 rounded-2xl border border-foreground/10 bg-background/50 px-4 text-sm outline-none transition duration-300 focus:border-foreground/28"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="text-foreground/58">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  className="h-12 rounded-2xl border border-foreground/10 bg-background/50 px-4 text-sm outline-none transition duration-300 focus:border-foreground/28"
                  placeholder="you@company.com"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="text-foreground/58">Message</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  className="resize-none rounded-2xl border border-foreground/10 bg-background/50 px-4 py-3 text-sm outline-none transition duration-300 focus:border-foreground/28"
                  placeholder="Tell me about the project…"
                />
              </label>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                type="submit"
                className="inline-flex h-[3.25rem] min-w-[10.5rem] items-center justify-center rounded-full bg-foreground px-10 text-[0.9375rem] font-medium text-background transition duration-300 hover:opacity-[0.92] active:scale-[0.98]"
              >
                Send message
              </button>
              {sent && (
                <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400/95">
                  Thanks — I&apos;ll be in touch.
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
