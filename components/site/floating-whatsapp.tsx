'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { whatsappLink, DEFAULT_ENQUIRY } from '@/lib/site'

/**
 * FloatingWhatsApp — a persistent WhatsApp button fixed at the bottom-right.
 * Appears after the user scrolls a little, with a gentle pulse to draw the eye.
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(DEFAULT_ENQUIRY)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-lg transition-shadow hover:shadow-xl sm:bottom-6 sm:right-6"
        >
          {/* Pulse ring */}
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40" />
          <FaWhatsapp className="size-7" aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[140px] group-hover:pr-1 group-hover:opacity-100">
            Order Now
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
