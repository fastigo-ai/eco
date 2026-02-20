import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import ProductSlider from '@/components/ProductSlider';
import BrandFeatures from '@/components/BrandFeatures';
import CategoryCards from '@/components/CategoryCards';
import FeaturedProducts from '@/components/FeaturedProducts';
import InstagramReels from '@/components/InstagramReels';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroBanner />
      <ProductSlider />
      <BrandFeatures />
      <CategoryCards />
      <FeaturedProducts />
      <InstagramReels />
      <Footer />
    </div>
  );
};

export default Index;
