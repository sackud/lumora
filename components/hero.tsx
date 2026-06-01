"use client";

import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-accent/30 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8">
          <span className="text-accent text-sm font-medium">Nouveau</span>
          <span className="text-muted-foreground text-sm">Traduction multilingue automatique</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
          <span className="block">Une vidéo.</span>
          <span className="block text-accent">Des dizaines de contenus.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
          {"L'IA qui transforme vos vidéos brutes en contenu viral. Montage automatique, voix off, sous-titres et publication sur toutes les plateformes."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
          >
            Commencer gratuitement
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border hover:bg-secondary px-8 py-6 text-lg"
          >
            <Play className="mr-2 h-5 w-5" />
            Voir une démo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto pt-10 border-t border-border">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-foreground">10x</div>
            <div className="text-sm text-muted-foreground">Plus de contenu</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-foreground">10k+</div>
            <div className="text-sm text-muted-foreground">Créateurs actifs</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-foreground">2M+</div>
            <div className="text-sm text-muted-foreground">Vidéos générées</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-foreground">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}
