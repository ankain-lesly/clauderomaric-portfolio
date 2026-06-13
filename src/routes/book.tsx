import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav, WhatsAppFab, SiteFooter } from "@/components/site-nav";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Session — Claude Romaric" },
      {
        name: "description",
        content:
          "Initiate a project or book a discovery call. Direct email, WhatsApp, and project scoping form.",
      },
      { property: "og:title", content: "Book a Session — Claude Romaric" },
      { property: "og:description", content: "Initiate a project or book a discovery call." },
    ],
  }),
  component: BookPage,
});

const PILLARS = [
  "Business Planning",
  "Photo & Video",
  "Enlargements",
  "Screenwriting",
  "Music Counseling",
];

function BookPage() {
  const [step, setStep] = useState(1);
  const [pillar, setPillar] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <SiteNav />

      <header className="pt-32 md:pt-40 pb-12 md:pb-16 px-6 border-b border-border">
        <div className="max-w-screen-xl mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-6">
            [ Intake / Discovery ]
          </p>
          <h1 className="font-display text-5xl md:text-8xl uppercase leading-[0.9] tracking-tight max-w-4xl">
            Initiate a project.
          </h1>
        </div>
      </header>

      <section className="px-6 py-16 md:py-24 border-b border-border">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Form */}
          <div className="md:col-span-8">
            <div className="flex items-center gap-4 mb-12 font-mono text-[10px] uppercase tracking-widest">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex items-center gap-3">
                  <span
                    className={`size-7 grid place-items-center border ${step >= n ? "bg-primary border-primary text-white" : "border-border text-muted-foreground"}`}
                  >
                    {n.toString().padStart(2, "0")}
                  </span>
                  {n < 3 && <div className={`w-8 h-px ${step > n ? "bg-primary" : "bg-border"}`} />}
                </div>
              ))}
            </div>

            {submitted ? (
              <div className="border border-primary p-8 md:p-12">
                <p className="font-mono text-[10px] uppercase text-primary mb-4">
                  [ Brief received ]
                </p>
                <h2 className="font-display text-3xl md:text-5xl uppercase mb-6">
                  Transmission logged.
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Expect a direct reply within 24 hours from clauderomaric77@gmail.com. For urgent
                  scoping, ping the WhatsApp line.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-12"
              >
                {step === 1 && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
                      01 / Which engine?
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {PILLARS.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPillar(p)}
                          className={`text-left p-5 border transition-colors ${
                            pillar === p
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-foreground/40"
                          }`}
                        >
                          <span className="font-display text-xl uppercase">{p}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={!pillar}
                      onClick={() => setStep(2)}
                      className="mt-8 px-8 py-4 bg-primary text-white font-mono text-xs uppercase tracking-widest disabled:opacity-30 hover:brightness-110 transition-all"
                    >
                      Continue →
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      02 / Project brief
                    </p>
                    <Field label="Project name" name="project" required />
                    <Field label="Timeline" name="timeline" placeholder="e.g. 6 weeks" />
                    <TextArea label="Describe the scope" name="scope" required />
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-6 py-4 border border-border font-mono text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-8 py-4 bg-primary text-white font-mono text-xs uppercase tracking-widest hover:brightness-110 transition-all"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      03 / Contact
                    </p>
                    <Field label="Full name" name="name" required />
                    <Field label="Email" name="email" type="email" required />
                    <Field label="Phone / WhatsApp" name="phone" />
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-6 py-4 border border-border font-mono text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-4 bg-primary text-white font-mono text-xs uppercase tracking-widest hover:brightness-110 transition-all"
                      >
                        Transmit Brief →
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="md:col-span-4 space-y-8 md:border-l md:border-border md:pl-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                Direct lines
              </p>
              <a
                href="mailto:clauderomaric77@gmail.com"
                className="block font-display text-xl uppercase hover:text-primary transition-colors break-all"
              >
                clauderomaric77@gmail.com
              </a>
              <a
                href="tel:+237680201788"
                className="block font-display text-xl uppercase hover:text-primary transition-colors mt-2"
              >
                +237 680 201 788
              </a>
            </div>
            <div className="border-t border-border pt-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                Availability
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Accepting projects Q1 2026. Remote & on-site engagements worldwide, base in
                Cameroon.
              </p>
            </div>
            <div className="border-t border-border pt-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                Response time
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All briefs receive a direct reply within 24 hours. Urgent? Ping WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full bg-transparent border-b border-border py-3 font-display text-xl uppercase outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40 placeholder:font-sans placeholder:normal-case placeholder:text-base"
      />
    </label>
  );
}

function TextArea({ label, name, required }: { label: string; name: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
        {label}
        {required && " *"}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        className="w-full bg-transparent border border-border p-4 text-sm outline-none focus:border-primary transition-colors resize-none"
      />
    </label>
  );
}
