import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <section className="container flex min-h-screen items-center justify-center px-6 text-center">
        <div className="max-w-2xl space-y-7">
          <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Davies
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A focused developer building clean, useful digital products.
          </p>
          <Button size="lg" className="h-12 px-8 text-base">
            View My Projects
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
