"use client";

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { SectionHeading } from '@/components/site/flourish'

type GalleryItem = { src: string; alt: string }

const ITEMS: GalleryItem[] = [
  { src: '/gallery/wedding.png', alt: 'Wedding invitation with gold floral detail' },
  { src: '/gallery/suite.png', alt: 'Full wedding invitation suite with ribbon and wax seal' },
  { src: '/gallery/engagement.png', alt: 'Engagement announcement card' },
  { src: '/gallery/birthday.png', alt: 'Elegant birthday card design' },
  { src: '/gallery/baby-shower.png', alt: 'Soft baby shower invitation' },
  { src: '/gallery/anniversary.png', alt: 'Anniversary celebration card' },
  { src: '/gallery/detail.png', alt: 'Macro detail of foil and embossing on card' },
  { src: '/gallery/corporate.png', alt: 'Corporate event invitation card' },
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = useCallback(() => setActive(null), [])
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + ITEMS.length) % ITEMS.length)),
    [],
  )
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % ITEMS.length)),
    [],
  )

  // Keyboard navigation + lock scroll while lightbox is open
  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, close, prev, next])

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="A Glimpse of Our Designs"
          description="A selection of bespoke cards we&rsquo;ve crafted. Tap any design to view it up close."
        />

        {/* Masonry-style layout via CSS columns */}
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {ITEMS.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative block w-full overflow-hidden rounded-xl border border-border shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-label={`View ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={600}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/15" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground transition-colors hover:bg-background"
              aria-label="Close"
            >
              <HiX className="size-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              className="absolute left-4 inline-flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground transition-colors hover:bg-background sm:left-8"
              aria-label="Previous image"
            >
              <HiChevronLeft className="size-6" />
            </button>

            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={ITEMS[active].src}
                alt={ITEMS[active].alt}
                width={1000}
                height={1000}
                className="h-auto max-h-[85vh] w-full object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              className="absolute right-4 inline-flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground transition-colors hover:bg-background sm:right-8"
              aria-label="Next image"
            >
              <HiChevronRight className="size-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
