import { Hero } from '@/sections/Hero';
import { Marquee } from '@/sections/Marquee';
import { Services } from '@/sections/Services';
import { Hyperbaric } from '@/sections/Hyperbaric';
import { About } from '@/sections/About';
import { Gallery } from '@/sections/Gallery';
import { Visit } from '@/sections/Visit';
import { Testimonials } from '@/sections/Testimonials';
import { Faq } from '@/sections/Faq';
import { Contact } from '@/sections/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Hyperbaric />
      <About />
      <Gallery featured />
      <Visit />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
