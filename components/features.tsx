import {
  Video,
  Mic,
  Scissors,
  Smartphone,
  Globe,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Montage automatique",
    description:
      "Notre IA analyse votre vidéo et crée un montage professionnel en quelques minutes.",
  },
  {
    icon: Mic,
    title: "Voix off IA naturelle",
    description:
      "Générez des voix off réalistes dans plusieurs langues avec notre technologie avancée.",
  },
  {
    icon: Scissors,
    title: "Génération de clips viraux",
    description:
      "Extrayez automatiquement les meilleurs moments pour créer des Shorts, Reels et TikToks.",
  },
  {
    icon: Smartphone,
    title: "Optimisation multi-plateformes",
    description:
      "Formats optimisés pour TikTok, Instagram, YouTube et toutes les plateformes sociales.",
  },
  {
    icon: Globe,
    title: "Traduction multilingue",
    description:
      "Traduisez vos vidéos dans plus de 50 langues pour toucher une audience mondiale.",
  },
  {
    icon: BarChart3,
    title: "Statistiques de performance",
    description:
      "Suivez les performances de vos vidéos et optimisez votre stratégie de contenu.",
  },
];

export function Features() {
  return (
    <section id="fonctionnalites" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des outils puissants pour transformer votre workflow vidéo et créer du contenu viral en quelques clics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
