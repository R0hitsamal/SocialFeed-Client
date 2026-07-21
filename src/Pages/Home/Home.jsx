import Navbar from "../../Components/Home/Navbar";
import Hero from "../../Components/Home/Hero";
import FeatureSteps from "../../Components/Home/FeatureSteps";
import StatsBand from "../../Components/Home/StatBand";
import CTASection from "../../Components/Home/Ctasection";
import Footer from "../../Components/Home/Footer";
// import "../../Components/Home/home.css";

const HomePage = () => {
  return (
    <div className="sf-page">
      <Navbar />
      <Hero />
      <FeatureSteps />
      <StatsBand />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HomePage;