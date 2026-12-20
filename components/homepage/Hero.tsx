"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { heroSlides } from "@/data/hero-images";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const currentSlide = heroSlides[currentIndex];

  const slideVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      y: direction > 0 ? 20 : -20,
      scale: 0.95,
    }),
    center: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    exit: (direction: number) => ({
      opacity: 0,
      y: direction < 0 ? 20 : -20,
      scale: 0.95,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    }),
  };

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden lg:min-h-[100vh]">
      {/* Background Image Layer */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={currentSlide.imageUrl}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={currentSlide.imageUrl}
            alt={currentSlide.imageAlt}
            fill
            priority={currentIndex === 0}
            sizes="100vw"
            quality={85}
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays for readability - lighter for better image visibility */}
      <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/40 via-primary-dark/35 to-accent/30" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/30 via-black/15 to-black/20" />
      <div className="absolute bottom-0 left-0 right-0 z-10 h-48 bg-gradient-to-t from-primary/50 to-transparent" />

      {/* Animated Background Pattern */}
      <motion.div
        style={{
          y: prefersReducedMotion ? 0 : y,
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
        className="absolute inset-0 z-10 opacity-10"
      />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 py-20">
        <div className="mx-auto max-w-[1000px]">
          {/* Synchronized Content with Crossfade */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={currentIndex}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              custom={1}
              className="text-center"
            >
              {/* Eyebrow - Changes with slide */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="mb-4"
              >
                <span className="font-sans text-caption font-semibold uppercase tracking-wider text-accent">
                  {currentSlide.eyebrow}
                </span>
              </motion.div>

              {/* Headline - Changes with slide */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
                className="mb-6 font-sans text-display-1-mobile leading-tight text-white md:text-display-1-tablet lg:text-display-1"
              >
                {currentSlide.title}
              </motion.h1>

              {/* Description - Changes with slide */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
                className="mx-auto mb-8 max-w-2xl font-body text-body-lg-mobile leading-relaxed text-gray-200 md:text-body-lg-tablet lg:text-body-lg"
              >
                {currentSlide.description}
              </motion.p>

              {/* CTAs - Primary persistent, secondary changes with slide */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
                className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <Button variant="primary" size="lg" asChild>
                  <Link href="/contact/request-quote">Request a Quote</Link>
                </Button>
                <Button variant="light-surface" size="lg" asChild>
                  <Link href={currentSlide.secondaryCta.href}>
                    {currentSlide.secondaryCta.label}
                  </Link>
                </Button>
              </motion.div>

              {/* Trust Metrics - Persistent */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 }}
                className="mx-auto grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-4"
              >
                {/* GST Registration */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                    <span className="font-sans text-xs font-bold text-white">GST</span>
                  </div>
                  <span className="font-body text-xs text-white/80">Registered</span>
                </div>
                {/* DGFT/IE Code */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                    <span className="font-sans text-xs font-bold text-white">DGFT</span>
                  </div>
                  <span className="font-body text-xs text-white/80">Export License</span>
                </div>
                {/* Established Year */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                    <span className="font-sans text-xs font-bold text-white">2000</span>
                  </div>
                  <span className="font-body text-xs text-white/80">Established</span>
                </div>
                {/* Dual Facilities */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                    <span className="font-sans text-xs font-bold text-white">2</span>
                  </div>
                  <span className="font-body text-xs text-white/80">Units</span>
                </div>
              </motion.div>

              {/* Manufacturing Focus - Persistent */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.5 }}
                className="mt-8 flex flex-wrap justify-center gap-8 text-white/90"
              >
                <div className="text-center">
                  <div className="font-sans text-h2-mobile font-bold text-white md:text-h2-tablet lg:text-h2">
                    B2B Bulk
                  </div>
                  <div className="mt-1 font-body text-body-sm-mobile text-white/70 md:text-body-sm-tablet lg:text-body-sm">
                    Manufacturing
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-sans text-h2-mobile font-bold text-white md:text-h2-tablet lg:text-h2">
                    Global
                  </div>
                  <div className="mt-1 font-body text-body-sm-mobile text-white/70 md:text-body-sm-tablet lg:text-body-sm">
                    Export Supply
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === currentIndex ? "w-8 bg-accent" : "w-2 bg-white/30"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
