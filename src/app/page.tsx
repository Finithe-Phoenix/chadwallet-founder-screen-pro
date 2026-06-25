import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { AppShowcase } from '@/components/landing/app-showcase';
import { FounderProof } from '@/components/landing/founder-proof';
import { AlphaLoop } from '@/components/landing/alpha-loop';
import { ConversionSection } from '@/components/landing/conversion-section';
import { DeliverySection } from '@/components/landing/delivery-section';
import { Footer } from '@/components/landing/footer';
import { WaitlistForm } from '@/components/landing/waitlist-form';
import { TokenBanner } from '@/components/token-banner';
import { LandingTour } from '@/components/tour/site-tours';
import { Reveal } from '@/components/ui/reveal';
import { bannerTokens } from '@/lib/mock-data';

export default function HomePage() {
  return (
    <main id="top" className="relative min-h-screen overflow-hidden bg-chad-black noise">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-glow bg-[length:58px_58px] opacity-20" />
      <div className="pointer-events-none absolute left-[-10%] top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-chad-green/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-8%] top-[28rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-chad-mint/10 blur-[140px]" />
      <TokenBanner tokens={bannerTokens} direction="left" />
      <Header />
      <Hero />
      <Reveal>
        <AppShowcase />
      </Reveal>
      <Reveal>
        <FounderProof />
      </Reveal>
      <Reveal>
        <AlphaLoop />
      </Reveal>
      <Reveal>
        <ConversionSection />
      </Reveal>
      <Reveal>
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8" id="waitlist">
          <WaitlistForm />
        </section>
      </Reveal>
      <Reveal>
        <DeliverySection />
      </Reveal>
      <TokenBanner tokens={bannerTokens} direction="right" />
      <Footer />
      <LandingTour />
    </main>
  );
}
