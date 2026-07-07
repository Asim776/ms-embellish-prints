'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { Divider } from '@/components/site/flourish'
import { whatsappLink, DEFAULT_ENQUIRY } from '@/lib/site'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-16"
    >
      {/* Soft layered background */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary via-background to-background"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, var(--primary) 0, transparent 40%), radial-gradient(circle at 80% 30%, var(--accent) 0, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 w-fit"
        >
          <img
            src="/logo.jpg"
            alt="Ms. Embellish Prints logo"
            width={160}
            height={160}
            className="size-28 rounded-full object-cover shadow-lg ring-4 ring-background sm:size-36"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="tracking-label mb-5 text-xs font-medium text-accent sm:text-sm"
        >
          Bespoke Card Printing Studio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance font-heading text-4xl leading-[1.1] text-foreground sm:text-5xl md:text-6xl"
        >
          Exquisite Cards for Life&apos;s Beautiful Moments
        </motion.h1>

        <Divider className="mt-8" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-8 max-w-xl text-pretty leading-relaxed text-muted-foreground"
        >
          From dreamy wedding invitations to joyful celebrations, every card is
          custom designed and lovingly printed to make your moment unforgettable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={whatsappLink(DEFAULT_ENQUIRY)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-accent hover:shadow-lg"
          >
            <FaWhatsapp className="size-5" aria-hidden="true" />
            <span className="tracking-label">Order on WhatsApp</span>
          </a>
          <a
            href="#gallery"
            className="tracking-label inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-8 py-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            View Our Work
          </a>
        </motion.div>
      </div>
    </section>
  )
}
