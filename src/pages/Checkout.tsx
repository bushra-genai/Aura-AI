import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import { useStore } from "@/store/useStore";
import { motion } from "framer-motion";

export default function Checkout() {
  const { cart, cartTotal } = useStore();
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="py-8 lg:py-12">
            <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.03em]">Checkout</h1>
          </div>

          {/* Steps */}
          <div className="flex gap-8 mb-12 border-b border-border">
            {["Information", "Shipping", "Payment"].map((label, i) => (
              <button
                key={label}
                onClick={() => setStep(i + 1)}
                className={`pb-4 text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                  step === i + 1 ? "text-foreground border-b-2 border-foreground" : "text-muted-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-3 space-y-6"
            >
              {step === 1 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                        First Name
                      </label>
                      <input className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                        Last Name
                      </label>
                      <input className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                      Email
                    </label>
                    <input type="email" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                      Phone
                    </label>
                    <input type="tel" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <div>
                    <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                      Address
                    </label>
                    <input className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                        City
                      </label>
                      <input className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                        Postal Code
                      </label>
                      <input className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                    </div>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <div>
                    <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                      Card Number
                    </label>
                    <input placeholder="4242 4242 4242 4242" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors tabular-nums" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                        Expiry
                      </label>
                      <input placeholder="MM / YY" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors tabular-nums" />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">
                        CVC
                      </label>
                      <input placeholder="123" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors tabular-nums" />
                    </div>
                  </div>
                </>
              )}
              <button
                onClick={() => step < 3 ? setStep(step + 1) : alert("Order placed!")}
                className="btn-primary w-full text-center mt-4"
              >
                {step < 3 ? "Continue" : "Place Order"}
              </button>
            </motion.div>

            {/* Summary */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border p-6 space-y-4">
                <h3 className="text-xs uppercase tracking-[0.15em] font-medium text-foreground">Order Summary</h3>
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="tabular-nums">${item.product.price * item.quantity}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="text-sm font-medium">Total</span>
                  <span className="font-display text-lg font-semibold tabular-nums">${cartTotal()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
}
