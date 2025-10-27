"use client";

import Link from "next/link";
import { Button } from "../ui/Button";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { BsGem } from "react-icons/bs";

// Animation variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const monogramVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      damping: 10,
      stiffness: 100,
      duration: 0.8,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 150,
      delay: 0.5,
    },
  },
};

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-dark-bg isolate">
      {/* Background gradient/texture - subtle */}
      <div
        className="absolute inset-x-0 top-0 h-[700px] w-full transform-gpu overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-10 dark:opacity-20"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, var(--gold-200), transparent 50%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32 lg:flex lg:items-center lg:gap-x-10 lg:py-40">
        <motion.div
          className="mx-auto max-w-2xl lg:mx-0 lg:flex-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Monogram */}
          <motion.div variants={monogramVariants}>
            <span className="font-display text-8xl lg:text-9xl font-bold gold-shimmer-text">
              JF
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl font-display"
            variants={textVariants}
          >
            Jewelco Florence
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mt-6 text-xl leading-8 text-gray-700 dark:text-gray-300"
            variants={textVariants}
          >
            Exquisite jewelry. Timeless craftsmanship.
          </motion.p>

          {/* CTAs */}
          <motion.div className="mt-10 flex items-center gap-x-6" variants={ctaVariants}>
            <Button as={Link} href="/collections" size="lg">
              View Collection
              <FaArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              as={Link}
              href="/booking"
              variant="secondary"
              size="lg"
            >
              Book Consultation <span aria-hidden="true">→</span>
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Placeholder for small drifting jewelry images (if desired) */}
        {/* <div className="hidden lg:block ..."> ... </div> */}
      </div>
    </div>
  );
}