import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-subtle">
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-semibold">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-accent text-white">
            <Sparkles className="w-4 h-4" />
          </span>
          <span>Acme AI</span>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#product" className="hover:text-foreground">Product</a>
          <a href="#why" className="hover:text-foreground">Why Acme</a>
          <a href="#testimonials" className="hover:text-foreground">Testimonials</a>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Acme AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
