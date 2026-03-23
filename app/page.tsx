import { CategoriesShowcase } from "@/components/sections/CategoriesShowcase";
import { FeaturedProducts } from "@/components/sections/Featured";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";

import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <CategoriesShowcase />
      <HowItWorks />
      <Testimonials />
      <WhyChooseUs />
    </>
  );
}
