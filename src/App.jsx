import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import AppStores from './components/sections/AppStores';
import TechMunicipal from './components/sections/TechMunicipal';
import CtaMunicipios from './components/sections/CtaMunicipios';
import Pricing from './components/sections/Pricing';

export default function App() {
  return (
    <div className="bg-white text-navy">
      <Navbar />
      <Hero />
      <Features />
      <AppStores />
      <TechMunicipal />
      <CtaMunicipios />
      <Pricing />
      <Footer />
    </div>
  );
}