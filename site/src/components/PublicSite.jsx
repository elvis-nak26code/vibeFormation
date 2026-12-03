import { useVisit } from '../hooks/useVisit';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Program from './sections/Program';
import Schedule from './sections/Schedule';
import Trainers from './sections/Trainers';
import Technologies from './sections/Technologies';
import Pricing from './sections/Pricing';
import Outcomes from './sections/Outcomes';
import Registration from './sections/Registration';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

export default function PublicSite() {
  useVisit('/');
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Program />
        <Schedule />
        <Trainers />
        <Technologies />
        <Pricing />
        <Outcomes />
        <Registration />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
