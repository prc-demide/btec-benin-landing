"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Users, Megaphone, GraduationCap, PartyPopper, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Users,
    title: "Recrutement & RH",
    description: "Trouver le bon talent ou l'emploi idéal.",
    details: [
      "Accompagnement dans la recherche d'emploi",
      "Recrutement et placement du personnel",
      "Conseils RH et solutions de gestion humaine",
    ],
  },
  {
    icon: Megaphone,
    title: "Communication & Digital",
    description: "Faites briller votre entreprise grâce à nos solutions numériques.",
    details: ["Gestion de campagnes publicitaires", "Création d'identités visuelles", "Développement de solutions web"],
  },
  {
    icon: GraduationCap,
    title: "Formations",
    description: "Apprenez, pratiquez et progressez.",
    details: [
      "Formations en comptabilité et fiscalité",
      "Graphisme et bureautique",
      "Stages pratiques pour insertion professionnelle",
    ],
  },
  {
    icon: PartyPopper,
    title: "Événementiel",
    description: "Créez des événements marquants avec notre équipe.",
    details: [
      "Organisation d'événements professionnels",
      "Gestion d'hôtesses et agents d'accueil",
      "Coordination logistique complète",
    ],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance tracking-tight">Nos Services</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Découvrez comment BTEC Bénin vous accompagne dans votre réussite.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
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
                    <service.icon className="h-7 w-7 text-primary" strokeWidth={2.5} />
                  </div>
                  <CardTitle className="text-2xl font-bold tracking-tight">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                        <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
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
            Découvrir nos services
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
