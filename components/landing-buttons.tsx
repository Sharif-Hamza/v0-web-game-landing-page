'use client';

import { motion } from 'framer-motion';

interface ButtonConfig {
  label: string;
  href?: string;
}

const buttons: ButtonConfig[] = [
  { label: 'Play Game', href: '#play' },
  { label: 'How It Works', href: '#how' },
  { label: 'Leaderboard', href: '#leaderboard' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const buttonHoverVariants = {
  hover: {
    scale: 1.05,
    rotateY: 5,
    boxShadow:
      '0 20px 25px -5px rgba(46, 204, 113, 0.4), 0 0 20px rgba(46, 204, 113, 0.3)',
    transition: {
      duration: 0.3,
    },
  },
};

export function LandingButtons() {
  return (
    <motion.div
      className="flex flex-col gap-6 items-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {buttons.map((button) => (
        <motion.a
          key={button.label}
          href={button.href}
          variants={buttonVariants}
          whileHover="hover"
          className="relative px-8 py-4 rounded-xl font-semibold text-lg text-white bg-[#3498DB] shadow-lg overflow-hidden group"
        >
          <span className="relative z-10">{button.label}</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#2ECC71] to-[#3498DB] opacity-0 group-hover:opacity-20 rounded-xl"
            variants={buttonHoverVariants}
          />
        </motion.a>
      ))}
    </motion.div>
  );
}
