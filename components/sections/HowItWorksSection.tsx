import { motion } from "framer-motion";

import { useLocale } from "../LocaleProvider";
import { SectionTitle } from "../SectionTitle";

export const HowItWorksSection = () => {
  const { dictionary } = useLocale();
  const { howItWorks } = dictionary;

  return (
    <section id="how-it-works" className="bg-light-gray py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle title={howItWorks.title} align="center" />
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {howItWorks.steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative overflow-hidden rounded-3xl border border-primary/10 bg-white p-8 shadow-soft"
            >
              <span className="absolute right-6 top-6 text-5xl text-primary/15" aria-hidden="true">
                {step.icon}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg text-primary">
                {index + 1}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-base text-ink/70">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
