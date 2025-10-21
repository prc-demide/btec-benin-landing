"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react"

const jobs = [
  {
    title: "Développeur Web",
    category: "Informatique",
    location: "Cotonou, Bénin",
    type: "Temps plein",
    description: "Rejoignez notre équipe pour développer des solutions web innovantes.",
  },
  {
    title: "Hôtesses Événementielles",
    category: "Événementiel",
    location: "Cotonou, Bénin",
    type: "Temps partiel",
    description: "Représentez des marques lors d'événements professionnels.",
  },
  {
    title: "Réceptionniste",
    category: "Administration",
    location: "Cotonou, Bénin",
    type: "Temps plein",
    description: "Accueillez et orientez les visiteurs avec professionnalisme.",
  },
  {
    title: "Agent d'Entretien",
    category: "Services",
    location: "Cotonou, Bénin",
    type: "Temps plein",
    description: "Assurez la propreté et l'entretien des locaux.",
  },
]

export function JobsSection() {
  return (
    <section id="offres" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance tracking-tight">
            Offres d'Emploi en Vedette
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Trouvez un emploi à la hauteur de vos ambitions. Consultez nos offres et postulez en quelques clics.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 bg-card/80 backdrop-blur-sm group">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="h-14 w-14 rounded-xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300 group-hover:scale-110">
                      <Briefcase className="h-7 w-7 text-primary" strokeWidth={2.5} />
                    </div>
                    <Badge variant="secondary" className="font-semibold px-3 py-1">
                      {job.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors tracking-tight">
                    {job.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{job.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{job.type}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full gap-2 group/btn h-11 font-semibold border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all bg-transparent"
                  >
                    Postuler maintenant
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
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="gap-2 group h-12 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Voir toutes les offres
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
