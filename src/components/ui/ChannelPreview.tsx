"use client";

import { motion } from "framer-motion";
import { ContentHubPreview } from "@/components/ui/ContentHubPreview";

export function ChannelPreview() {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pointer-events-none absolute -inset-8 feater-glow opacity-80" />
      <ContentHubPreview variant="hero" showSidebar />

      <motion.div
        className="absolute -bottom-4 -left-4 hidden rounded-xl border border-feater-red/30 bg-black/90 px-4 py-3 shadow-lg sm:block"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p className="text-[10px] uppercase tracking-wider text-feater-red">Canal demo</p>
        <p className="mt-0.5 text-xs text-feater-white">Feater Content Hub</p>
      </motion.div>
    </motion.div>
  );
}
