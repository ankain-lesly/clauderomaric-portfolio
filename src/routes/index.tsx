import { createFileRoute, Link } from "@tanstack/react-router";
import heroBusiness from "@/assets/hero-business.jpg";
import heroCreative from "@/assets/hero-creative.jpg";
import profileService from "@/assets/portrait.jpg";
import portfolioFeatured from "@/assets/portfolio-featured.jpg";
import portrait from "@/assets/portrait.jpg";
import { SiteNav, WhatsAppFab, SiteFooter } from "@/components/site-nav";
import { services } from "@/lib/services-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Claude Romaric — Comprehensive Creative & Business Partner" },
      {
        name: "description",
        content:
          "Business strategy meets cinematic production. Planning, photo/video, screenwriting, and counseling under one cohesive studio.",
      },
      { property: "og:title", content: "Claude Romaric — Creative & Business Partner" },
      { property: "og:description", content: "Business strategy meets cinematic production." },
      { property: "og:image", content: profileService },
      { name: "twitter:image", content: profileService },
      { name: "theme-color", content: "#f20000" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="bg-background text-foreground font-sans">
      <SiteNav />

      {/* HERO — Dual Engine */}
      <section
        id="dual-engine"
        className="relative h-screen min-h-[680px] flex flex-col md:flex-row overflow-hidden border-b border-border pt-16"
      >
        {/* Business */}
        <Link
          to="/services"
          className="group relative flex-1 flex flex-col justify-end p-8 md:p-16 border-r border-border overflow-hidden transition-all duration-700 md:hover:flex-[1.5]"
        >
          <img
            src={heroBusiness}
            alt="Brutalist boardroom"
            width={1216}
            height={1600}
            className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="relative z-10 animate-reveal">
            <p className="font-mono text-primary text-xs mb-4 uppercase tracking-[0.3em]">
              Engine 01
            </p>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase leading-none mb-6">
              Business
              <br />
              Solutions
            </h2>
            <p className="max-w-xs text-muted-foreground text-sm leading-relaxed mb-8">
              Strategic roadmapping, financial modeling, and growth counseling for technical
              founders.
            </p>
            <span className="inline-block px-6 py-3 border border-foreground font-mono text-xs uppercase tracking-widest group-hover:bg-foreground group-hover:text-background transition-colors">
              Enter War Room
            </span>
          </div>
        </Link>

        {/* Creative */}
        <Link
          to="/portfolio"
          className="group relative flex-1 flex flex-col justify-end p-8 md:p-16 overflow-hidden transition-all duration-700 md:hover:flex-[1.5]"
        >
          <img
            src={heroCreative}
            alt="Film projector lens"
            width={1216}
            height={1600}
            className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="relative z-10 animate-reveal">
            <p className="font-mono text-primary text-xs mb-4 uppercase tracking-[0.3em]">
              Engine 02
            </p>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase leading-none mb-6">
              Creative
              <br />
              Studio
            </h2>
            <p className="max-w-xs text-muted-foreground text-sm leading-relaxed mb-8">
              High-fidelity multimedia production, screenwriting, and digital artifacts for bold
              brands.
            </p>
            <span className="inline-block px-6 py-3 border border-foreground font-mono text-xs uppercase tracking-widest group-hover:bg-foreground group-hover:text-background transition-colors">
              Enter Booth
            </span>
          </div>
        </Link>
      </section>

      {/* TAGLINE BAND */}
      <section className="py-20 md:py-32 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-8">
            [ Mission Statement / 2026 ]
          </p>
          <h1 className="font-display text-4xl md:text-7xl lg:text-8xl uppercase leading-[0.9] tracking-tight max-w-5xl">
            Your <span className="text-primary">comprehensive</span> creative & business partner.
          </h1>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-20 md:py-24 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-12">
            Capabilities — [01-05]
          </p>
          <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-border">
            {services.map((s) => (
              <div key={s.n} className="py-10 md:px-6 lg:px-8">
                <span className="block font-mono text-primary text-[10px] mb-6">{s.n}</span>
                <h3 className="font-display text-xl lg:text-2xl uppercase mb-4 leading-tight">
                  {s.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.blurb}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/services"
              className="font-mono text-[11px] uppercase tracking-widest underline decoration-primary underline-offset-4 hover:text-primary transition-colors"
            >
              View full service catalog →
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT / VALUE */}
      <section className="py-24 md:py-32 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img
              src={portrait}
              alt="Claude Romaric portrait"
              width={1024}
              height={1280}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover grayscale"
            />
          </div>
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-6">
              [ About ]
            </p>
            <h2 className="font-display text-3xl md:text-5xl uppercase leading-tight mb-8">
              Where cinematic vision meets structural rigor.
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed max-w-prose">
              <p>
                I operate at the intersection of logical infrastructure and emotive storytelling — a
                business without a creative soul is stagnant; a creative project without a strategic
                backbone is fleeting.
              </p>
              <p>
                Whether I am drafting a script for a feature-length production or engineering a
                multi-year growth plan, the commitment to architectural precision remains constant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section className="py-20 md:py-24 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                [ Selected Work ]
              </p>
              <h2 className="font-display text-3xl md:text-5xl uppercase">Visual Documents</h2>
            </div>
            <Link
              to="/portfolio"
              className="hidden md:inline-block font-mono text-[11px] uppercase tracking-widest underline decoration-primary underline-offset-4"
            >
              Full archive →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8">
              <img
                src={portfolioFeatured}
                alt="Editorial showcase"
                width={1600}
                height={1024}
                loading="lazy"
                className="w-full aspect-video object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="md:col-span-4 flex flex-col justify-between p-6 border border-border">
              <p className="font-mono text-[10px] uppercase text-primary">Selected Work</p>
              <div>
                <h4 className="font-display text-3xl md:text-4xl uppercase mt-4 mb-6">
                  Aeon Identity Refactor
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-8">
                  A multi-modal brand overhaul combining technical whitepapers with cinematic film
                  trailers.
                </p>
              </div>
              <Link
                to="/portfolio"
                className="text-xs font-mono uppercase tracking-widest underline decoration-primary underline-offset-4"
              >
                View Case Study
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
