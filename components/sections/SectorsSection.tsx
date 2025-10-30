import { motion } from "framer-motion";

import { useLocale } from "../LocaleProvider";
import { SectionTitle } from "../SectionTitle";

export const SectorsSection = () => {
  const { dictionary } = useLocale();
  const { sectors } = dictionary;

  return (
    <section id="sectors" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle title={sectors.title} align="center" />
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {sectors.items.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.55 }}
              className="flex flex-col gap-6 rounded-3xl border border-primary/10 p-8 shadow-soft"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{item.name}</h3>
                  <p className="text-sm text-ink/70">{item.description}</p>
                </div>
              </div>
              <ul className="grid gap-2 text-sm text-ink/75">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-2 w-2 flex-none rounded-full bg-accent" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
