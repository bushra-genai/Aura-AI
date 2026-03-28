import { Upload, Sparkles, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import { useStore } from "@/store/useStore";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AIStylist() {
  const { setStylistOpen } = useStore();

  const features = [
    {
      icon: Upload,
      title: "Style Analysis",
      description: "Upload a photo and our AI analyzes your skin tone, face shape, and body type to recommend flattering styles.",
    },
    {
      icon: MessageCircle,
      title: "Chat Stylist",
      description: "Ask fashion questions and get personalized outfit suggestions from our AI-powered stylist.",
    },
    {
      icon: Sparkles,
      title: "Outfit Builder",
      description: "Get complete, shoppable outfit recommendations curated specifically for you.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Hero */}
          <div className="py-16 lg:py-24 text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-accent/30 flex items-center justify-center shadow-ai">
                <Sparkles size={28} className="text-accent" />
              </div>
              <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground tracking-[-0.04em] text-balance">
                Your Personal
                <br />
                <span className="text-accent">AI Stylist</span>
              </h1>
              <p className="text-muted-foreground mt-4 max-w-md mx-auto leading-relaxed">
                Powered by artificial intelligence, personalized to your style. Upload photos, ask questions, and discover outfits curated for you.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <button onClick={() => setStylistOpen(true)} className="btn-accent flex items-center gap-2">
                  <Sparkles size={14} />
                  Open AI Stylist
                </button>
                <Link to="/shop" className="btn-primary">
                  Browse Collection
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pb-24">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="bg-card border border-border p-8 hover:shadow-card transition-shadow duration-500"
              >
                <feature.icon size={24} className="text-accent mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
