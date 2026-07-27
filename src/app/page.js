import Hero from '@/components/home/Hero';
import Manifesto from '@/components/home/Manifesto';
import CategoriesGrid from '@/components/home/CategoriesGrid';
import BestSellers from '@/components/home/BestSellers';
import FeaturedShowcase from '@/components/home/FeaturedShowcase';
import LimitedEdition from '@/components/home/LimitedEdition';
import CraftTeaser from '@/components/home/CraftTeaser';
import LifestyleBanner from '@/components/home/LifestyleBanner';
import Testimonials from '@/components/home/Testimonials';
import InstagramGallery from '@/components/home/InstagramGallery';
import AppointmentCTA from '@/components/home/AppointmentCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <CategoriesGrid />
      <BestSellers />
      <FeaturedShowcase />
      <LimitedEdition />
      <CraftTeaser />
      <LifestyleBanner />
      <Testimonials />
      <InstagramGallery />
      <AppointmentCTA />
    </>
  );
}
