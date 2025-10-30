import Image from "next/image";
import { motion } from "framer-motion";

import { useLocale } from "../LocaleProvider";

const heroImage =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80";

export const HeroSection = () => {
  const { dictionary } = useLocale();
  const { hero } = dictionary;
  const video = hero.video;
  const hasVideo = Boolean(video?.src);

  return (
    <section id="home" className="relative isolate overflow-hidden bg-primary text-white">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt={hero.imageAlt}
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-primary/80 to-primary/40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 pb-24 pt-40 lg:flex-row lg:items-center lg:gap-20 lg:px-10 lg:pb-32 lg:pt-44">
        <div className="flex-1 space-y-8">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/80"
          >
            {hero.kicker}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-2xl font-display text-4xl leading-tight md:text-5xl lg:text-6xl"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-2xl text-base text-white/80 md:text-lg"
          >
            {hero.subtitle}
          </motion.p>

        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex-1"
        >
          <div className="glass relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-6 shadow-soft backdrop-blur">
            {hasVideo ? (
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                  {video.title}
                </p>
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/40">
                  <video
                    key={video.src}
                    controls
                    preload="metadata"
                    className="h-full w-full"
                    poster={video.poster}
                  >
                    <source src={video.src} type="video/mp4" />
                    {video.fallback}
                  </video>
                </div>
                {video.description && (
                  <p className="text-sm text-white/80">{video.description}</p>
                )}
                {video.instructions && (
                  <p className="text-xs text-white/60">{video.instructions}</p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-white/70">
                  {hero.subtitle}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center text-white/70">
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.35em]"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          Scroll
          <span className="block h-12 w-px bg-white/40" />
        </motion.a>
      </div>
    </section>
  );
};
