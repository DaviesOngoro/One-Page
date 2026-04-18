import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Decorative gradient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, hsl(var(--accent) / 0.25) 0%, transparent 70%), radial-gradient(45% 45% at 85% 85%, hsl(var(--accent-glow) / 0.18) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <section className="container flex min-h-screen flex-col items-center justify-center text-center">
        <span className="mb-6 inline-flex items-center rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
          ✦ Available for new projects
        </span>

        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Hi, I'm{" "}
          <span className="bg-gradient-to-br from-accent to-[hsl(var(--accent-glow))] bg-clip-text text-transparent">
            Davies
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          A designer and developer crafting clean, thoughtful digital
          experiences that blend creativity with purpose.
        </p>

        <div className="mt-10">
          <Button
            size="lg"
            className="group h-12 bg-accent px-7 text-base text-accent-foreground shadow-lg shadow-accent/30 transition-all hover:bg-accent/90 hover:shadow-accent/50"
          >
            View My Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
