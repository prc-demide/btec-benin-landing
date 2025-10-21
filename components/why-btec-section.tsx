"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Globe, Briefcase, GraduationCap, Lightbulb, ArrowRight } from "lucide-react"

const reasons = [
  {
    icon: Globe,
    title: "10+ ans d'expérience",
    description: "Une expertise locale reconnue au Bénin",
  },
  {
    icon: Briefcase,
    title: "100+ candidats placés",
    description: "Des carrières lancées avec succès",
  },
  {
    icon: GraduationCap,
    title: "200+ apprenants formés",
    description: "Des compétences développées et certifiées",
  },
  {
    icon: Lightbulb,
    title: "Innovation & accompagnement",
    description: "Solutions digitales sur mesure",
  },
]

export function WhyBtecSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance tracking-tight">Pourquoi choisir BTEC ?</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Une entreprise béninoise engagée pour votre réussite professionnelle.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full text-center border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 bg-card/80 backdrop-blur-sm group">
                <CardContent className="pt-8 pb-8 px-6">
                  <div className="h-20 w-20 rounded-2xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300 group-hover:scale-110">
                    <reason.icon className="h-10 w-10 text-primary" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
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
            variant="outline"
            className="gap-2 group h-12 px-8 text-base font-semibold border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all bg-transparent"
            asChild
          >
            <a href="#contact">
              Nous contacter
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
