'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaFacebookF } from 'react-icons/fa'
import { Divider } from '@/components/site/flourish'
import { whatsappLink, SOCIALS, DEFAULT_ENQUIRY } from '@/lib/site'

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      {/* Mauve feature band */}
      <div className="absolute inset-0 -z-10 bg-primary" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 25%, #fff 0, transparent 35%), radial-gradient(circle at 85% 75%, #fff 0, transparent 35%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl px-4 text-center sm:px-6"
      >
        <p className="tracking-label mb-4 text-xs font-medium text-accent sm:text-sm">
          Let&apos;s Create Together
        </p>
        <h2 className="text-balance font-heading text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
          Ready to Design Something Beautiful?
        </h2>

        <Divider className="mt-6" />

        <p className="mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
          Tell us about your occasion and we&apos;ll bring your vision to life.
          Tap below to start a conversation on WhatsApp &mdash; we&apos;d love to
          hear from you.
        </p>

        <div className="mt-10 flex flex-col items-center gap-6">
          <a
            href={whatsappLink(DEFAULT_ENQUIRY)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-background px-8 py-4 text-sm font-semibold text-primary shadow-lg transition-all hover:bg-secondary hover:shadow-xl"
          >
            <FaWhatsapp className="size-6" aria-hidden="true" />
            <span className="tracking-label">Chat on WhatsApp</span>
          </a>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition-colors hover:bg-secondary hover:shadow-xl"
            >
              <FaInstagram className="size-5" />
            </a>
            <a
              href={SOCIALS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition-colors hover:bg-secondary hover:shadow-xl"
            >
              <FaFacebookF className="size-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
