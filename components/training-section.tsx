"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { GraduationCap, Calendar, Award, ArrowRight } from "lucide-react"

const trainings = [
  {
    title: "Comptabilité & Fiscalité",
    duration: "2 mois + 3 mois de stage",
    level: "Débutant à Intermédiaire",
    description: "Maîtrisez les fondamentaux de la comptabilité et de la fiscalité avec des outils professionnels.",
    highlights: ["Perfecto", "Sage", "Hypersoft"],
  },
  {
    title: "Graphisme",
    duration: "6 mois + stage pratique",
    level: "Tous niveaux",
    description: "Développez votre créativité et apprenez les outils de design graphique professionnels.",
    highlights: ["Adobe Suite", "Identité visuelle", "Portfolio"],
  },
  {
    title: "Secrétariat de Direction",
    duration: "3 mois + stage",
    level: "Débutant",
    description: "Devenez un professionnel de l'administration et de la gestion de bureau.",
    highlights: ["Bureautique", "Communication", "Organisation"],
  },
]

export function TrainingSection() {
  return (
    <section id="formations" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance tracking-tight">Nos Formations</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Formez-vous aujourd'hui pour transformer votre avenir.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {trainings.map((training, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 bg-card/80 backdrop-blur-sm group">
                <CardHeader className="space-y-4">
                  <div className="h-14 w-14 rounded-xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300 group-hover:scale-110">
                    <GraduationCap className="h-7 w-7 text-primary" strokeWidth={2.5} />
                  </div>
                  <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors tracking-tight">
                    {training.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{training.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                        <Calendar className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium text-foreground/80">{training.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                        <Award className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium text-foreground/80">{training.level}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {training.highlights.map((highlight, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs font-semibold px-3 py-1">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full gap-2 group/btn h-11 font-semibold border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all bg-transparent"
                  >
                    S'inscrire
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="gap-2 group h-12 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Découvrir toutes les formations
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
