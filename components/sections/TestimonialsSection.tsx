import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useLocale } from "../LocaleProvider";
import { SectionTitle } from "../SectionTitle";

// TestimonialsSection renders a looping carousel with subtle transitions.
export const TestimonialsSection = () => {
  const { dictionary } = useLocale();
  const testimonials = dictionary.testimonials.items;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="bg-light-gray py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="space-y-12">
          <SectionTitle title={dictionary.testimonials.title} align="center" />

          <div className="relative overflow-hidden rounded-3xl bg-white p-10 shadow-soft">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonials[activeIndex].name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-6 text-center"
              >
                <p className="text-lg leading-relaxed text-ink/80">{`"${testimonials[activeIndex].quote}"`}</p>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-primary">{testimonials[activeIndex].name}</p>
                  <p className="text-sm uppercase tracking-[0.3em] text-ink/50">{testimonials[activeIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center gap-3">
              {testimonials.map((testimonial, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={testimonial.name}
                    onClick={() => setActiveIndex(index)}
                    className="relative h-3 w-10 rounded-full bg-primary/10"
                    aria-label={`${dictionary.nav.testimonials}: ${testimonial.name}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="testimonial-indicator"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
