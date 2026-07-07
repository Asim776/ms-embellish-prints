import Image from 'next/image'
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa'
import { Divider } from '@/components/site/flourish'
import { whatsappLink, SOCIALS, DEFAULT_ENQUIRY } from '@/lib/site'

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'How to Order', href: '#how-to-order' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/logo.jpg"
            alt="Ms. Embellish Prints logo"
            width={72}
            height={72}
            className="size-16 rounded-full object-cover ring-2 ring-background/20"
          />
          <p className="mt-4 font-heading text-2xl">Ms. Embellish Prints</p>
          <p className="tracking-label mt-2 text-[10px] text-background/60">
            Exquisite Cards for Life&apos;s Beautiful Moments
          </p>

          <Divider className="mt-6 [&_span]:!bg-background/40 [&>span]:from-transparent" />

          {/* Nav links */}
          <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="tracking-label text-[11px] text-background/70 transition-colors hover:text-background"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="mt-8 flex items-center gap-3">
            <a
              href={whatsappLink(DEFAULT_ENQUIRY)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex size-10 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary"
            >
              <FaWhatsapp className="size-5" />
            </a>
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex size-10 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary"
            >
              <FaInstagram className="size-5" />
            </a>
            <a
              href={SOCIALS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex size-10 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary"
            >
              <FaFacebookF className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-6 text-center">
          <p className="text-xs text-background/50">
            &copy; {new Date().getFullYear()} Ms. Embellish Prints. All rights
            reserved. Crafted with love.
          </p>
        </div>
      </div>
    </footer>
  )
}
