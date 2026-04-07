"use client";

import { GradientBorderCard } from "./GradientBorderCard";
import { PricingOfferCard } from "./PricingOfferCard";
import { PricingSummary } from "./PricingSummary";


export function PricingSection() {
  return (
    <section
      id="pricing"
      className="w-full bg-black py-12 md:py-16 lg:py-24 font-sans"
    >
      <div className="container mx-auto px-6 max-w-320">
        
        <GradientBorderCard innerClassName="bg-[#0d0d10] px-5 py-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <PricingSummary />
            <PricingOfferCard />
          </div>
        </GradientBorderCard>
      </div>
    </section>
  );
}
