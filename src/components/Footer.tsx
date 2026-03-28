import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Brand mark */}
      <div className="overflow-hidden py-16 lg:py-24">
        <h2 className="font-display font-bold text-[15vw] leading-none tracking-[-0.04em] text-center opacity-10 select-none">
          AURA
        </h2>
      </div>

      <div className="container mx-auto px-6 lg:px-12 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-medium mb-4 opacity-50">Shop</h4>
            <div className="space-y-2">
              {["New Arrivals", "Women", "Men", "Accessories", "Sale"].map((item) => (
                <Link key={item} to="/shop" className="block text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-medium mb-4 opacity-50">AI Features</h4>
            <div className="space-y-2">
              {["AI Stylist", "Style Analysis", "Outfit Builder", "Color Matching"].map((item) => (
                <Link key={item} to="/ai-stylist" className="block text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-medium mb-4 opacity-50">Company</h4>
            <div className="space-y-2">
              {["About", "Careers", "Sustainability", "Press"].map((item) => (
                <span key={item} className="block text-sm opacity-70">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.15em] font-medium mb-4 opacity-50">Support</h4>
            <div className="space-y-2">
              {["Contact", "Shipping", "Returns", "FAQ"].map((item) => (
                <span key={item} className="block text-sm opacity-70">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-40">© 2026 AURA. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <span key={item} className="text-xs opacity-40 hover:opacity-70 cursor-pointer transition-opacity">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
