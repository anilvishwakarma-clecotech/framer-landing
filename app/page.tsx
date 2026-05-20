import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <WhyUs />
      <Testimonials />
      <CTA />
      <FAQ />
    </>
  );
}
