'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { FaWhatsapp } from 'react-icons/fa'
import { HiMenuAlt4, HiX } from 'react-icons/hi'
import { cn } from '@/lib/utils'
import { whatsappLink, DEFAULT_ENQUIRY } from '@/lib/site'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'How to Order', href: '#how-to-order' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Add a soft background + shadow once the user scrolls past the hero top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border/70 bg-background/85 backdrop-blur-md shadow-sm'
          : 'bg-transparent',
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3" aria-label="Ms. Embellish Prints home">
          <Image
            src="/logo.jpg"
            alt="Ms. Embellish Prints logo"
            width={44}
            height={44}
            className="size-10 rounded-full object-cover ring-1 ring-border"
            priority
          />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-heading text-lg text-foreground">Ms.</span>
            <span className="tracking-label text-[10px] text-muted-foreground">
              Embellish Prints
            </span>
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="tracking-label text-xs font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={whatsappLink(DEFAULT_ENQUIRY)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-accent hover:shadow-md lg:inline-flex"
        >
          <FaWhatsapp className="size-4" aria-hidden="true" />
          <span className="tracking-label">Order on WhatsApp</span>
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <HiX className="size-6" /> : <HiMenuAlt4 className="size-6" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={cn(
          'overflow-hidden border-border bg-background/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden',
          open ? 'max-h-96 border-b' : 'max-h-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-sm font-medium text-foreground/90 transition-colors hover:bg-secondary hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 px-3">
            <a
              href={whatsappLink(DEFAULT_ENQUIRY)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <FaWhatsapp className="size-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
