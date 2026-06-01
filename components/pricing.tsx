"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "19",
    description: "Parfait pour débuter",
    features: [
      "5 vidéos par mois",
      "Montage automatique",
      "Sous-titres automatiques",
      "Export HD 1080p",
      "Support par email",
    ],
    popular: false,
  },
  {
    name: "Creator",
    price: "49",
    description: "Pour les créateurs actifs",
    features: [
      "30 vidéos par mois",
      "Montage automatique",
      "Voix off IA",
      "Sous-titres multilingues",
      "Export 4K",
      "Génération de Shorts/Reels",
      "Support prioritaire",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: "99",
    description: "Pour les équipes",
    features: [
      "Vidéos illimitées",
      "Toutes les fonctionnalités Creator",
      "Traduction 50+ langues",
      "API access",
      "Statistiques avancées",
      "Multi-utilisateurs",
      "Support dédié",
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="tarifs" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Des tarifs simples et transparents
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins. Annulez à tout moment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border ${
                plan.popular
                  ? "border-accent bg-card"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                  Populaire
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">€/mois</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                Commencer
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
