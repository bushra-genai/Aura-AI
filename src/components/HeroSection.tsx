import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <motion.img
        src={heroImage}
        alt="AURA Collection — Editorial fashion"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-background/60 text-xs uppercase tracking-[0.2em] mb-3">
              Spring / Summer 2026
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-background tracking-[-0.04em] leading-[0.95] text-balance max-w-3xl">
              Curated by
              <br />
              Intelligence
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link to="/shop" className="btn-cta">
                Shop Collection
              </Link>
              <Link
                to="/ai-stylist"
                className="btn-accent flex items-center gap-2"
              >
                <Sparkles size={14} />
                Try AI Stylist
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
