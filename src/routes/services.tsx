import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav, WhatsAppFab, SiteFooter } from "@/components/site-nav";
import { services } from "@/lib/services-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Claude Romaric" },
      {
        name: "description",
        content:
          "Five pillars of practice: business planning, photo & video editing, enlargements, screenwriting, and music counseling.",
      },
      { property: "og:title", content: "Services — Claude Romaric" },
      {
        property: "og:description",
        content: "Five pillars of practice across business and creative.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      <header className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-6">
            [ Catalog / 5 Pillars ]
          </p>
          <h1 className="font-display text-5xl md:text-8xl uppercase leading-[0.9] tracking-tight max-w-4xl">
            A discipline for every dimension.
          </h1>
        </div>
      </header>

      <section className="px-6">
        <div className="max-w-screen-xl mx-auto divide-y divide-border">
          {services.map((s) => (
            <article
              key={s.n}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 md:py-20 group"
            >
              <div className="md:col-span-2">
                <span className="font-mono text-primary text-xs tracking-widest">
                  {s.n} / {s.pillar}
                </span>
              </div>
              <div className="md:col-span-6">
                <h2 className="font-display text-4xl md:text-6xl uppercase leading-none group-hover:text-primary transition-colors">
                  {s.title}
                </h2>
              </div>
              <div className="md:col-span-4 flex flex-col justify-between gap-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{s.blurb}</p>
                <Link
                  to="/book"
                  className="self-start font-mono text-[11px] uppercase tracking-widest border border-foreground/30 px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors"
                >
                  Book Session →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
