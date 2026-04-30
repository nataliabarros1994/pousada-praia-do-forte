import { Hero } from "@/components/hero";
import { FeaturesSection } from "@/components/sections/features-section";
import { FeaturedRooms } from "@/components/sections/featured-rooms";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { BookingBanner } from "@/components/sections/booking-banner";
import { LocationSection } from "@/components/sections/location-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <FeaturedRooms />
      <TestimonialsSection />
      <BookingBanner />
      <LocationSection />
    </>
  );
}
