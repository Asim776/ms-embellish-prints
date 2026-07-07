import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { About } from '@/components/site/about'
import { Services } from '@/components/site/services'
import { Gallery } from '@/components/site/gallery'
import { WhyChooseUs } from '@/components/site/why-choose-us'
import { Testimonials } from '@/components/site/testimonials'
import { HowToOrder } from '@/components/site/how-to-order'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { FloatingWhatsApp } from '@/components/site/floating-whatsapp'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <WhyChooseUs />
        <Testimonials />
        <HowToOrder />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
