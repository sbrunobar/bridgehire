import { motion } from "framer-motion";

import { useLocale } from "../LocaleProvider";
import { SectionTitle } from "../SectionTitle";

export const WhyChooseSection = () => {
  const { dictionary } = useLocale();
  const { whyChoose } = dictionary;

  return (
    <section id="why" className="bg-light-gray py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle title={whyChoose.title} align="center" />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.items.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-primary/10 bg-white p-6 shadow-soft"
            >
              <span className="text-3xl" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
