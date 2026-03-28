import { useState, useRef } from "react";
import { X, Upload, Sparkles, Send, Camera } from "lucide-react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";

const demoSuggestions = [
  "What should I wear to a gallery opening?",
  "Build me a capsule wardrobe for spring",
  "Find outfits that match my skin tone",
];

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function AIStylistDrawer() {
  const { isStylistOpen, setStylistOpen } = useStore();
  const [tab, setTab] = useState<"chat" | "analyze">("chat");
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "Hello! I'm your AI stylist. Upload a photo or ask me anything about fashion — I'll curate personalized recommendations for you." },
  ]);
  const [input, setInput] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: input },
      {
        role: "ai",
        text: `Based on your request "${input}", I'd recommend exploring our Cashmere Overcoat paired with the Silk Wrap Dress for an elegant evening look. The neutral tones complement each other beautifully.`,
      },
    ]);
    setInput("");
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setAnalyzing(true);
      setTimeout(() => setAnalyzing(false), 2500);
    }
  };

  return (
    <AnimatePresence>
      {isStylistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
            onClick={() => setStylistOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-lg bg-card border-l border-border flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-accent" />
                <h2 className="font-display text-lg font-semibold text-foreground">AI Stylist</h2>
              </div>
              <button onClick={() => setStylistOpen(false)} className="text-foreground hover:text-muted-foreground transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setTab("chat")}
                className={`flex-1 py-3 text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                  tab === "chat" ? "text-accent border-b-2 border-accent" : "text-muted-foreground"
                }`}
              >
                Chat Stylist
              </button>
              <button
                onClick={() => setTab("analyze")}
                className={`flex-1 py-3 text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                  tab === "analyze" ? "text-accent border-b-2 border-accent" : "text-muted-foreground"
                }`}
              >
                Style Analysis
              </button>
            </div>

            {/* Content */}
            {tab === "chat" ? (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[85%] px-4 py-3 text-sm ${
                          msg.role === "user"
                            ? "bg-foreground text-background"
                            : "bg-muted text-foreground border border-border"
                        }`}
                      >
                        {msg.role === "ai" && (
                          <Sparkles size={12} className="text-accent mb-1.5 inline-block mr-1" />
                        )}
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Suggestions */}
                {messages.length <= 1 && (
                  <div className="px-6 pb-3 flex flex-wrap gap-2">
                    {demoSuggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setInput(s);
                        }}
                        className="text-xs border border-accent/30 text-accent px-3 py-1.5 hover:bg-accent/5 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input */}
                <div className="px-6 py-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Ask your stylist..."
                      className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                    />
                    <button onClick={handleSend} className="text-accent hover:opacity-80 transition-opacity">
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                {/* Upload area */}
                <div
                  onClick={() => fileRef.current?.click()}
                  className="border-2 border-dashed border-accent/30 p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-accent/60 transition-colors"
                >
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                  {uploadedImage ? (
                    <div className="relative w-full">
                      <img src={uploadedImage} alt="Uploaded" className="w-full max-h-64 object-cover" />
                      {analyzing && (
                        <div className="absolute inset-0 bg-foreground/10 flex items-center justify-center">
                          <div className="ai-scanline w-full absolute" />
                          <p className="text-xs uppercase tracking-[0.15em] text-accent font-medium">Analyzing...</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 border border-accent/30 flex items-center justify-center mb-4">
                        <Camera size={24} className="text-accent" />
                      </div>
                      <p className="text-sm text-foreground font-medium">Upload your photo</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Get personalized style recommendations
                      </p>
                    </>
                  )}
                </div>

                {/* Analysis results (demo) */}
                {uploadedImage && !analyzing && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
                      <Sparkles size={14} className="text-accent" />
                      Style Analysis
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Skin Tone", value: "Warm Beige" },
                        { label: "Style", value: "Classic" },
                        { label: "Season", value: "Autumn" },
                      ].map((item) => (
                        <div key={item.label} className="bg-muted p-3 text-center">
                          <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{item.label}</p>
                          <p className="text-sm font-medium text-foreground mt-1">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-2 uppercase tracking-[0.1em]">Recommended colors</p>
                      <div className="flex gap-2">
                        {["#D4A574", "#8B6F47", "#C9B08E", "#2C2C2C", "#F5E6D3"].map((c) => (
                          <div key={c} className="w-8 h-8 border border-border" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                    </div>
                    <button className="btn-accent w-full text-center flex items-center justify-center gap-2">
                      <Upload size={14} />
                      View Outfit Recommendations
                    </button>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
