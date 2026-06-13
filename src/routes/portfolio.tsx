import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav, WhatsAppFab, SiteFooter } from "@/components/site-nav";
import portfolioFeatured from "@/assets/portfolio-featured.jpg";
import heroBusiness from "@/assets/hero-business.jpg";
import heroCreative from "@/assets/hero-creative.jpg";
import portrait from "@/assets/portrait.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Claude Romaric" },
      {
        name: "description",
        content:
          "A filterable archive of multidisciplinary work — photography, video, business identity, and screenwriting.",
      },
      { property: "og:title", content: "Portfolio — Claude Romaric" },
      { property: "og:image", content: portfolioFeatured },
    ],
  }),
  component: PortfolioPage,
});

const FILTERS = ["All", "Business", "Photography", "Video", "Screenwriting", "Audio"] as const;
type Filter = (typeof FILTERS)[number];

const items: {
  id: string;
  title: string;
  cat: Exclude<Filter, "All">;
  img: string;
  span: string;
}[] = [
  {
    id: "1",
    title: "Aeon Identity Refactor",
    cat: "Business",
    img: heroBusiness,
    span: "md:col-span-8 aspect-video",
  },
  {
    id: "2",
    title: "Echoes in Rain",
    cat: "Video",
    img: portfolioFeatured,
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "3",
    title: "Lens Optics Study",
    cat: "Photography",
    img: heroCreative,
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "4",
    title: "Noir Portrait Series",
    cat: "Photography",
    img: portrait,
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "5",
    title: "Strategic Playbook",
    cat: "Business",
    img: heroBusiness,
    span: "md:col-span-4 aspect-[3/4]",
  },
  {
    id: "6",
    title: "Cinematic Treatment",
    cat: "Screenwriting",
    img: portfolioFeatured,
    span: "md:col-span-8 aspect-video",
  },
  {
    id: "7",
    title: "Ambient Sessions",
    cat: "Audio",
    img: heroCreative,
    span: "md:col-span-4 aspect-[3/4]",
  },
];

function PortfolioPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered = filter === "All" ? items : items.filter((i) => i.cat === filter);

  return (
    <div className="bg-background text-foreground">
      <SiteNav />
      <header className="pt-32 md:pt-40 pb-12 md:pb-16 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-6">
            [ Archive / 2020–2026 ]
          </p>
          <h1 className="font-display text-5xl md:text-8xl uppercase leading-[0.9] tracking-tight">
            Visual Documents
          </h1>
        </div>
      </header>

      <div className="px-6 py-8 border-b border-border sticky top-16 bg-background/90 backdrop-blur-md z-40">
        <div className="max-w-screen-xl mx-auto flex flex-wrap gap-2 md:gap-4">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-[10px] uppercase tracking-widest px-4 py-2 border transition-colors ${
                filter === f
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="py-12 md:py-16 px-6">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          {filtered.map((item) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden border border-border ${item.span}`}
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase text-primary tracking-widest mb-1">
                    {item.cat}
                  </p>
                  <h3 className="font-display text-xl md:text-2xl uppercase">{item.title}</h3>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">
                  / {item.id.padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
