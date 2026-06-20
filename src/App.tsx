import AboutSection from './components/AboutSection';
import Header from './components/Header';
import Hero from './components/Hero';
import MotionSnapshots from './components/MotionSnapshots';
import SelectedWorksStrip from './components/SelectedWorksStrip';
import ServicesSection from './components/ServicesSection';

export default function App() {
  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <SelectedWorksStrip />
        <AboutSection />
        <ServicesSection />
        <MotionSnapshots />
      </main>
    </div>
  );
}
