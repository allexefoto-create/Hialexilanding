import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import MotionSnapshots from './components/MotionSnapshots';
import SelectedWorksStrip from './components/SelectedWorksStrip';
import ServicesSection from './components/ServicesSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page-shell" id="top" data-theme={theme}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <MotionSnapshots />
        <ServicesSection />
        <AboutSection />
        <SelectedWorksStrip />
      </main>
      <Footer />
    </div>
  );
}
