"use client"

import { motion } from "framer-motion"
import { Users, Award, Clock, Heart } from "lucide-react"
import Image from "next/image"

const stats = [
  {
    icon: Users,
    number: "50+",
    label: "Experts techniques",
    color: "teal",
  },
  {
    icon: Award,
    number: "5+",
    label: "Années d'expérience",
    color: "purple",
  },
  {
    icon: Clock,
    number: "24/7",
    label: "Support disponible",
    color: "blue",
  },
  {
    icon: Heart,
    number: "50+",
    label: "Clients satisfaits",
    color: "green",
  },
]

const values = [
  {
    title: "Innovation",
    description: "Nous restons à la pointe des technologies pour offrir des solutions modernes et efficaces.",
  },
  {
    title: "Qualité",
    description: "Chaque projet est réalisé avec le plus grand soin et selon les meilleures pratiques du secteur.",
  },
  {
    title: "Proximité",
    description: "Nous accompagnons nos clients à chaque étape, de la conception à la maintenance.",
  },
  {
    title: "Transparence",
    description: "Communication claire, délais respectés et tarification transparente pour tous nos projets.",
  },
]

export default function AboutSection() {
  return (
    <section id="apropos" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">À Propos de Samedinous</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Une équipe passionnée de développeurs et consultants techniques dédiée à votre réussite digitale.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="samedinous.jpg"
                alt="Équipe Lynx au travail"
                width={600}
                height={500}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-6 max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 mb-1">98%</div>
                <div className="text-sm text-slate-600">Taux de satisfaction client</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-6">Votre partenaire technologique de confiance</h3>
            <div className="space-y-4 text-slate-600 mb-8">
              <p>
                Fondée par une équipe d'experts passionnés, Samedinous accompagne les entreprises, organisations et
                particuliers dans leur transformation digitale depuis plus de 5 ans.
              </p>
              <p>
                Notre approche personnalisée nous permet de comprendre vos enjeux spécifiques et de créer des solutions
                sur mesure qui répondent parfaitement à vos besoins.
              </p>
              <p>
                De la startup innovante à la grande entreprise, nous adaptons notre expertise à votre contexte pour vous
                garantir des résultats concrets et durables.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="p-4 bg-white rounded-lg shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 className="font-semibold text-slate-800 mb-2">{value.title}</h4>
                  <p className="text-sm text-slate-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center bg-white rounded-xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div
                className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center bg-${stat.color}-100`}
              >
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-2">{stat.number}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
