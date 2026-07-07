'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  FaRing,
  FaBirthdayCake,
  FaHeart,
  FaBabyCarriage,
  FaGlassCheers,
  FaBuilding,
} from 'react-icons/fa'
import type { IconType } from 'react-icons'
import { SectionHeading } from '@/components/site/flourish'
import { whatsappLink } from '@/lib/site'

type Service = {
  title: string
  description: string
  image: string
  icon: IconType
  enquiry: string
}

const SERVICES: Service[] = [
  {
    title: 'Wedding Invitations',
    description:
      'Timeless invitation suites, save-the-dates and RSVP cards designed around your love story.',
    image: '/gallery/wedding.png',
    icon: FaRing,
    enquiry: "Hi, I'm interested in Wedding Invitation Cards.",
  },
  {
    title: 'Birthday Cards',
    description:
      'Playful or elegant birthday cards and invites for every age and every kind of celebration.',
    image: '/gallery/birthday.png',
    icon: FaBirthdayCake,
    enquiry: "Hi, I'm interested in Birthday Cards.",
  },
  {
    title: 'Engagement',
    description:
      'Romantic engagement and "she said yes" announcements to share your happy news in style.',
    image: '/gallery/engagement.png',
    icon: FaHeart,
    enquiry: "Hi, I'm interested in Engagement Cards.",
  },
  {
    title: 'Baby Shower',
    description:
      'Sweet, soft and charming baby shower invitations to welcome your little one.',
    image: '/gallery/baby-shower.png',
    icon: FaBabyCarriage,
    enquiry: "Hi, I'm interested in Baby Shower Cards.",
  },
  {
    title: 'Anniversary',
    description:
      'Heartfelt anniversary cards and invitations to celebrate years of love and togetherness.',
    image: '/gallery/anniversary.png',
    icon: FaGlassCheers,
    enquiry: "Hi, I'm interested in Anniversary Cards.",
  },
  {
    title: 'Corporate & Custom',
    description:
      'Polished invitations for corporate events, launches and any bespoke occasion you imagine.',
    image: '/gallery/corporate.png',
    icon: FaBuilding,
    enquiry: "Hi, I'm interested in Corporate / Custom Event Cards.",
  },
]

export function Services() {
  return (
    <section id="services" className="bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Create"
          title="Cards for Every Occasion"
          description="Each design is fully customisable. Pick a category, then tell us your vision over WhatsApp."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: (i % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={`${service.title} sample design`}
                    width={500}
                    height={375}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-background/90 text-primary shadow-sm backdrop-blur">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <a
                    href={whatsappLink(service.enquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tracking-label mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-accent"
                  >
                    Enquire Now
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
