'use client'

import { motion } from 'framer-motion'
import { FaRegImages, FaWhatsapp, FaGift } from 'react-icons/fa'
import type { IconType } from 'react-icons'
import { SectionHeading } from '@/components/site/flourish'

type Step = { number: string; icon: IconType; title: string; description: string }

const STEPS: Step[] = [
  {
    number: '01',
    icon: FaRegImages,
    title: 'Choose Your Design',
    description:
      'Browse our categories and gallery for inspiration, then pick a style you love as a starting point.',
  },
  {
    number: '02',
    icon: FaWhatsapp,
    title: 'Customise via WhatsApp',
    description:
      'Message us your details, colours and ideas. We\u2019ll personalise the design and share proofs for approval.',
  },
  {
    number: '03',
    icon: FaGift,
    title: 'Receive Your Cards',
    description:
      'Once you\u2019re thrilled with the design, we print and deliver your beautiful cards right to you.',
  },
]

export function HowToOrder() {
  return (
    <section id="how-to-order" className="bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Process"
          title="How to Order"
          description="Ordering your custom cards is simple, personal and stress-free &mdash; just three easy steps."
        />

        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          {/* Connecting line on desktop */}
          <div
            className="absolute left-0 right-0 top-9 hidden h-px bg-border md:block"
            aria-hidden="true"
          />

          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto inline-flex size-16 items-center justify-center">
                  <span className="inline-flex size-16 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <span className="absolute -right-1 -top-1 inline-flex size-7 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl text-foreground">
                  {step.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
