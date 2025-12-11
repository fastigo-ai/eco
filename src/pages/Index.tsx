import Navbar from '@/components/Navbar';
import ProductSlider from '@/components/ProductSlider';
import BrandFeatures from '@/components/BrandFeatures';
import CategoryCards from '@/components/CategoryCards';
import FeaturedProducts from '@/components/FeaturedProducts';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero spacer for fixed navbar */}
      <div className="h-24 lg:h-28" />
      
      <ProductSlider />
      <BrandFeatures />
      <CategoryCards />
      <FeaturedProducts />
      <Footer />
    </div>
  );
};

export default Index;
