import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-border">
      <Link to="/" className="font-display text-xl md:text-2xl tracking-tighter uppercase">
        Claude Romaric
      </Link>
      <div className="hidden md:flex gap-8 font-mono text-[10px] uppercase tracking-widest">
        <Link to="/" hash="dual-engine" className="hover:text-primary transition-colors">
          The Dual Engine
        </Link>
        <Link
          to="/services"
          className="hover:text-primary transition-colors"
          activeProps={{ className: "text-primary" }}
        >
          Services
        </Link>
        <Link
          to="/portfolio"
          className="hover:text-primary transition-colors"
          activeProps={{ className: "text-primary" }}
        >
          Portfolio
        </Link>
        <Link
          to="/book"
          className="hover:text-primary transition-colors"
          activeProps={{ className: "text-primary" }}
        >
          Contact
        </Link>
      </div>
      <Link
        to="/book"
        className="px-4 py-1.5 border border-foreground/20 text-[11px] font-mono uppercase tracking-widest hover:bg-foreground hover:text-background transition-all"
      >
        Book Call
      </Link>
    </nav>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/237680201788"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] group"
      aria-label="Chat on WhatsApp"
    >
      <div className="absolute inset-0 bg-primary/20 rounded-full scale-110 blur-xl group-hover:scale-150 transition-transform duration-500" />
      <div className="relative flex items-center gap-3 bg-foreground text-background px-5 py-3 rounded-full border border-white/10 shadow-2xl transition-transform hover:-translate-y-1">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
          WhatsApp Live
        </span>
      </div>
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="pt-24 pb-12 px-6 border-t border-border">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-24">
          <div>
            <h2 className="font-display text-5xl md:text-8xl uppercase leading-[0.85] tracking-tighter mb-12">
              Let's build
              <br />
              your brand
            </h2>
            <Link
              to="/book"
              className="inline-block px-8 py-4 bg-primary text-white font-mono text-xs uppercase tracking-widest hover:brightness-110 transition-all"
            >
              Initiate Project
            </Link>
          </div>
          <div className="flex flex-col justify-end items-start md:items-end text-left md:text-right">
            <p className="font-mono text-[10px] uppercase text-muted-foreground mb-4">
              Direct Communication
            </p>
            <a
              href="mailto:clauderomaric77@gmail.com"
              className="text-xl md:text-3xl font-display hover:text-primary transition-colors break-all"
            >
              clauderomaric77@gmail.com
            </a>
            <a
              href="tel:+237680201788"
              className="text-xl md:text-3xl font-display mt-2 hover:text-primary transition-colors"
            >
              +237 680 201 788
            </a>
          </div>
        </div>
        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            © 2026 Claude Romaric — Creative & Business Partner
          </p>
          <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest">
            <span className="text-muted-foreground">Based in Cameroon</span>
            <span className="text-muted-foreground">Available Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
