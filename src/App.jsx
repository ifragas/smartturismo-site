import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import TechMunicipal from './components/sections/TechMunicipal';
import CtaMunicipios from './components/sections/CtaMunicipios';

export default function App() {
  return (
    <div className="bg-white text-navy">
      <Navbar />
      <Hero />
      <Features />
      <TechMunicipal />
      <CtaMunicipios />
      <Footer />
    </div>
  );
}