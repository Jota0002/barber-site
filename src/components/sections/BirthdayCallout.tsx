"use client";

import { motion } from "framer-motion";

export default function BirthdayCallout() {
  return (
    <section className="relative px-6 py-16 text-center">
      {/* traço superior */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-12 h-px w-48 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.span
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-6xl"
        >
          🎂
        </motion.span>

        <h2 className="text-balance text-2xl sm:text-3xl font-black uppercase leading-tight text-white">
          5 anos de aniversário.{" "}
          <span className="text-yellow-400">5 anos de Barbergram!</span>
          <br />
          Obrigadooooo barbeiros!
        </h2>
      </motion.div>

      {/* traço inferior */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="mx-auto mt-12 h-px w-48 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent"
      />
    </section>
  );
}
