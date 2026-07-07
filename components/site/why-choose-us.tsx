'use client'

import { motion } from 'framer-motion'
import { FaPenNib, FaAward, FaShippingFast, FaTags } from 'react-icons/fa'
import type { IconType } from 'react-icons'
import { SectionHeading } from '@/components/site/flourish'

type Feature = { icon: IconType; title: string; description: string }

const FEATURES: Feature[] = [
  {
    icon: FaPenNib,
    title: 'Custom Design',
    description:
      'Every card is designed from scratch to match your theme, colours and personal style.',
  },
  {
    icon: FaAward,
    title: 'Premium Printing',
    description:
      'High-quality papers, crisp printing and elegant finishes that look and feel luxurious.',
  },
  {
    icon: FaShippingFast,
    title: 'Fast Turnaround',
    description:
      'Efficient, reliable production so your cards arrive beautifully and right on time.',
  },
  {
    icon: FaTags,
    title: 'Affordable Pricing',
    description:
      'Boutique quality at fair, transparent prices to suit a range of budgets.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Ms. Embellish Difference"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-shadow hover:shadow-lg"
              >
                <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-xl text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
