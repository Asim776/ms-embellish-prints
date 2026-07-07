'use client'

import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'
import { Divider } from '@/components/site/flourish'

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Imagery */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/gallery/suite.png"
                alt="A beautifully arranged custom wedding invitation suite with envelopes and ribbon"
                width={800}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Floating detail card */}
            <div className="absolute -bottom-6 -right-2 hidden w-44 overflow-hidden rounded-xl border border-border bg-card shadow-lg sm:block">
              <Image
                src="/gallery/detail.png"
                alt="Close-up of gold foil and embossed lettering on a card"
                width={300}
                height={220}
                className="h-32 w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="tracking-label mb-4 text-xs font-medium text-accent sm:text-sm">
            Our Story
          </p>
          <h2 className="text-balance font-heading text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
            Stationery crafted with heart &amp; meticulous detail
          </h2>
          <Divider className="mt-6 justify-start [&>span:first-child]:hidden" />
          <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Ms. Embellish Prints was born from a love of beautiful paper and
              life&apos;s most cherished celebrations. We believe an invitation is
              the very first impression of your special day &mdash; so we treat
              every piece as a small work of art.
            </p>
            <p>
              From the first sketch to the final print, each design is created
              just for you. We obsess over typography, colour and finish, pairing
              premium papers with delicate foiling and refined detailing.
            </p>
            <p>
              Whatever the occasion, we work closely with you to personalise every
              element &mdash; because your story deserves to be told beautifully.
            </p>
          </div>

          {/* Mini stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8">
            {[
              { value: '500+', label: 'Happy Clients' },
              { value: '6', label: 'Card Categories' },
              { value: '100%', label: 'Custom Designed' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl text-primary sm:text-3xl">
                  {stat.value}
                </p>
                <p className="tracking-label mt-1 text-[10px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
