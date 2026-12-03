import { LandingAnalyticsSection } from "@/components/landing/landing-analytics-section";
import { LandingCalendarSection } from "@/components/landing/landing-calendar-section";
import { LandingCta } from "@/components/landing/landing-cta";
import { LandingCvSection } from "@/components/landing/landing-cv-section";
import { LandingFaq } from "@/components/landing/landing-faq";
import { LandingFeatures } from "@/components/landing/landing-features";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingTestimonials } from "@/components/landing/landing-testimonials";

export function LandingPage() {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col overflow-x-clip">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingCvSection />
        <LandingCalendarSection />
        <LandingAnalyticsSection />
        <LandingTestimonials />
        <LandingFaq />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
