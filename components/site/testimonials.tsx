'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { SectionHeading } from '@/components/site/flourish'

type Testimonial = { quote: string; name: string; role: string }

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Our wedding invitations were beyond anything we imagined. Every guest commented on how elegant and personal they felt. Thank you for making our day even more special!',
    name: 'Aarohi & Veer',
    role: 'Wedding Invitations',
  },
  {
    quote:
      'The attention to detail is incredible. From the colours to the tiny gold accents, everything was perfect. The whole process over WhatsApp was so easy and friendly.',
    name: 'Priya Sharma',
    role: "Baby Shower",
  },
  {
    quote:
      'Stunning designs and such fast turnaround. My daughter\u2019s birthday cards were the talk of the party. I\u2019ll definitely be ordering again!',
    name: 'Neha Kapoor',
    role: 'Birthday Cards',
  },
  {
    quote:
      'Professional, creative and genuinely lovely to work with. Our corporate event invites looked premium and represented our brand beautifully.',
    name: 'Rohan Mehta',
    role: 'Corporate Event',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length),
    [],
  )
  const next = useCallback(
    () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
    [],
  )

  // Gentle auto-advance
  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [next])

  const active = TESTIMONIALS[index]

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Kind Words" title="Loved by Our Clients" />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <FaQuoteLeft
            className="mx-auto mb-6 size-8 text-primary/30"
            aria-hidden="true"
          />

          <div className="min-h-[200px] text-center sm:min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className="mb-5 flex justify-center gap-1 text-[var(--gold)]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} className="size-4" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-balance font-heading text-xl leading-relaxed text-foreground sm:text-2xl">
                  {`\u201C${active.quote}\u201D`}
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-foreground">
                    {active.name}
                  </span>
                  <span className="tracking-label mt-1 block text-[10px] text-muted-foreground">
                    {active.role}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Previous testimonial"
            >
              <HiChevronLeft className="size-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-primary' : 'w-2 bg-border'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Next testimonial"
            >
              <HiChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
