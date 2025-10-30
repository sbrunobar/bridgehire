import Image from "next/image";
import { motion } from "framer-motion";

import { useLocale } from "../LocaleProvider";
import { SectionTitle } from "../SectionTitle";

const aboutImage =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80";

export const AboutSection = () => {
  const { dictionary } = useLocale();
  const { about } = dictionary;

  return (
    <section id="about" className="relative overflow-hidden bg-white py-24">
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-light-gray to-transparent" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 lg:flex-row lg:items-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-8"
        >
          <SectionTitle
            title={about.title}
            description={
              <div className="space-y-4 text-base text-ink/70 md:text-lg">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {about.highlights.map((highlight) => (
              <motion.div
                key={highlight.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45 }}
                className="flex items-center gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-4"
              >
                <span className="text-2xl" aria-hidden="true">
                  {highlight.icon}
                </span>
                <p className="text-sm font-semibold text-primary">{highlight.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative flex-1"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-soft">
            <Image
              src={aboutImage}
              alt="Empreendedores conectados a um assistente remoto"
              width={900}
              height={1200}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">
                BridgeHire Advantage
              </p>
              <p className="mt-3 text-lg text-white/90">
                {about.paragraphs[about.paragraphs.length - 1]}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
