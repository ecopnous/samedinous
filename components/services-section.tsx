"use client"

import { motion } from "framer-motion"
import { Code, Smartphone, Cloud, Database, Shield, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Code,
    title: "Développement Web",
    description: "Applications web modernes et performantes avec les dernières technologies React, Next.js et Node.js.",
    features: ["Sites web responsives", "Applications SPA", "E-commerce", "CMS personnalisés"],
    color: "teal",
  },
  {
    icon: Smartphone,
    title: "Logiciel & Mobile",
    description: "Applications natives et cross-platform pour iOS et Android avec React Native et Flutter.",
    features: ["Apps natives", "Cross-platform", "UI/UX optimisée", "Intégrations API"],
    color: "purple",
  },
  {
    icon: Cloud,
    title: "Solutions Cloud",
    description: "Migration et optimisation cloud avec AWS, Azure et Google Cloud Platform.",
    features: ["Migration cloud", "Architecture scalable", "DevOps", "Monitoring"],
    color: "blue",
  },
  {
    icon: Database,
    title: "Gestion de Données",
    description: "Solutions de base de données, analytics et intelligence artificielle pour vos données.",
    features: ["Bases de données", "Analytics", "IA/ML", "Data visualization"],
    color: "green",
  },
  {
    icon: Shield,
    title: "Cybersécurité",
    description: "Audit de sécurité, protection des données et mise en conformité RGPD.",
    features: ["Audit sécurité", "Protection données", "RGPD", "Monitoring"],
    color: "red",
  },
  {
    icon: Zap,
    title: "Automatisation",
    description: "Automatisation des processus métier et intégration de systèmes existants.",
    features: ["Processus métier", "Intégrations", "Workflows", "API"],
    color: "orange",
  },
]

const colorClasses = {
  teal: "bg-teal-100 text-teal-600",
  purple: "bg-purple-100 text-purple-600",
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  red: "bg-red-100 text-red-600",
  orange: "bg-orange-100 text-orange-600",
}

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Nos Services</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Des solutions technologiques complètes pour répondre à tous vos besoins digitaux, de la conception à la mise
            en production.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${colorClasses[service.color as keyof typeof colorClasses]}`}
                  >
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl text-slate-800">{service.title}</CardTitle>
                  <CardDescription className="text-slate-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Besoin d'une solution personnalisée ?</h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Chaque projet est unique. Contactez-nous pour discuter de vos besoins spécifiques et obtenir un devis
              personnalisé.
            </p>
            <motion.button
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.getElementById("contact")
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Demander un devis
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
