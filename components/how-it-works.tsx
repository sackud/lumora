import { Upload, Sparkles, Share2 } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Importez votre vidéo",
    description:
      "Téléchargez votre vidéo brute directement depuis votre ordinateur ou votre téléphone.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "L'IA fait le travail",
    description:
      "Notre IA monte automatiquement votre vlog, génère des clips viraux, ajoute une voix off et des sous-titres.",
  },
  {
    icon: Share2,
    step: "03",
    title: "Publiez partout",
    description:
      "Publiez vos contenus sur YouTube, TikTok, Instagram et toutes vos plateformes en un clic.",
  },
];

export function HowItWorks() {
  return (
    <section id="demo" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Comment ça marche
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Filmez aujourd&apos;hui. Publiez partout demain.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <step.icon className="w-10 h-10 text-accent" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
