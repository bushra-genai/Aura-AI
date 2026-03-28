import { User, Package, Heart, Sparkles, LogOut } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import { useState } from "react";

const tabs = [
  { key: "profile", label: "Profile", icon: User },
  { key: "orders", label: "Orders", icon: Package },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "ai", label: "AI History", icon: Sparkles },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="py-8 lg:py-12">
            <h1 className="font-display text-4xl font-bold text-foreground tracking-[-0.03em]">My Account</h1>
          </div>

          <div className="flex gap-12">
            {/* Sidebar */}
            <aside className="hidden lg:block w-48 shrink-0 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-3 w-full text-left px-3 py-2.5 text-sm transition-colors ${
                    activeTab === tab.key
                      ? "text-foreground font-medium bg-muted"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
              <button className="flex items-center gap-3 w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground mt-4">
                <LogOut size={16} />
                Sign Out
              </button>
            </aside>

            {/* Content */}
            <div className="flex-1 mb-16">
              {activeTab === "profile" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-muted flex items-center justify-center text-muted-foreground font-display text-xl font-bold">
                      A
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Alex Morgan</p>
                      <p className="text-sm text-muted-foreground">alex@example.com</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">First Name</label>
                      <input defaultValue="Alex" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-1.5 block">Last Name</label>
                      <input defaultValue="Morgan" className="w-full border border-border bg-transparent px-4 py-3 text-sm text-foreground outline-none focus:border-foreground transition-colors" />
                    </div>
                  </div>
                  <button className="btn-primary">Save Changes</button>
                </div>
              )}
              {activeTab === "orders" && (
                <div className="text-center py-16">
                  <Package size={40} className="mx-auto text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground">No orders yet</p>
                </div>
              )}
              {activeTab === "wishlist" && (
                <div className="text-center py-16">
                  <Heart size={40} className="mx-auto text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground">View your saved items on the Wishlist page</p>
                </div>
              )}
              {activeTab === "ai" && (
                <div className="text-center py-16">
                  <Sparkles size={40} className="mx-auto text-accent mb-4" />
                  <p className="text-sm text-muted-foreground">Your AI styling history will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
