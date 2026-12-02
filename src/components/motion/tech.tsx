"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FaGitAlt, FaReact } from "react-icons/fa";
import { RiNextjsFill, RiVercelLine } from "react-icons/ri";
import {
  SiMongodb,
  SiNestjs,
  SiPostgresql,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

const items = [
  { Icon: RiNextjsFill, label: "Next.js" },
  { Icon: FaReact, label: "React.js" },
  { Icon: SiVite, label: "Vite" },
  { Icon: SiNestjs, label: "Nest.js" },
  { Icon: SiPostgresql, label: "PostgreSQL" },
  { Icon: SiMongodb, label: "MongoDB" },
  { Icon: SiTailwindcss, label: "Tailwind" },
  { Icon: RiVercelLine, label: "Vercel" },
  { Icon: FaGitAlt, label: "Git" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.5, ease: "easeOut" } },
};

function Tech() {
  return (
    <section>
      <div className="h-[150vh] bg-white py-10 px-8">
        <div className="sticky top-20 flex flex-col">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 text-left text-zprimary">
            <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-zprimary/15 bg-[#f4f6ff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-zprimary">
              <Sparkles
                size={13}
                className="text-zsecondary"
                aria-hidden="true"
              />
              My toolkit
            </div>
            <h2 className="font-chonburi text-4xl sm:text-5xl">
              Tech stack<span className="text-zsecondary">.</span>
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-6 text-zprimary/70 md:text-base">
              Here&apos;s my stack—built for crafting sleek, fast, and dynamic
              web experiences.
            </p>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              exit="exit"
              viewport={{ amount: 0.2 }}
              className="mt-6 grid grid-cols-3 place-items-center gap-6 text-center md:mt-8"
            >
              {items.map(({ Icon, label }, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="space-y-2"
                >
                  <Icon size={100} />
                  <motion.div
                    variants={itemVariants}
                    className="bg-zprimary text-white p-1"
                  >
                    <motion.p className="font-bold">{label}</motion.p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Tech;
