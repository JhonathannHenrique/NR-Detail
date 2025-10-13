import Header from "@/components/Header";
import Carousel from "@/components/Carousel";
import Services from "@/components/Services";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Carousel />
      <Services />
      <Location />
      <Footer />
    </div>
  );
};

export default Index;