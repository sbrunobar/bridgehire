import { FormEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import { useLocale } from "../LocaleProvider";
import { SectionTitle } from "../SectionTitle";

export const ContactSection = () => {
  const { dictionary } = useLocale();
  const { contact } = dictionary;
  const { fields, details } = contact;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (typeof window !== "undefined") {
      window.alert("Message sent!"); // basic feedback placeholder
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-white via-light-gray to-white py-24"
    >
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-10">
            <SectionTitle title={contact.title} description={contact.description} />

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="space-y-5 rounded-3xl bg-white p-8 shadow-soft"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-ink/70">
                  {fields.name}
                  <input
                    type="text"
                    name="name"
                    required
                    className="h-12 w-full rounded-full border border-primary/15 px-4 text-ink/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-ink/70">
                  {fields.company}
                  <input
                    type="text"
                    name="company"
                    className="h-12 w-full rounded-full border border-primary/15 px-4 text-ink/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-ink/70">
                  {fields.email}
                  <input
                    type="email"
                    name="email"
                    required
                    className="h-12 w-full rounded-full border border-primary/15 px-4 text-ink/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-ink/70">
                  {fields.phone}
                  <input
                    type="tel"
                    name="phone"
                    className="h-12 w-full rounded-full border border-primary/15 px-4 text-ink/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium text-ink/70">
                {fields.message}
                <textarea
                  name="message"
                  rows={4}
                  className="w-full rounded-3xl border border-primary/15 px-4 py-3 text-ink/80 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink/60">{details.hours}</p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-10 py-3 text-sm font-semibold text-ink shadow-soft transition hover:bg-accent/90 hover:shadow-lg"
                >
                  {contact.button}
                </button>
              </div>
            </motion.form>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-primary/10 bg-white p-8 shadow-soft"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                {details.headline}
              </p>
              <div className="mt-6 space-y-4 text-sm text-ink/70">
                <div>
                  <p className="font-semibold text-ink">{details.addressLabel}</p>
                  <p>{details.address}</p>
                </div>
                <div>
                  <p className="font-semibold text-ink">{details.phoneLabel}</p>
                  <Link href={`tel:${details.phone}`} className="text-primary transition hover:text-primary/80">
                    {details.phone}
                  </Link>
                </div>
                <div>
                  <p className="font-semibold text-ink">{details.emailLabel}</p>
                  <Link href={`mailto:${details.email}`} className="text-primary transition hover:text-primary/80">
                    {details.email}
                  </Link>
                </div>
              </div>
              <div className="mt-8 rounded-2xl bg-primary/5 p-6">
                <p className="text-sm font-semibold text-primary">{dictionary.brand.tagline}</p>
                <p className="mt-2 text-sm text-ink/70">{contact.description}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
