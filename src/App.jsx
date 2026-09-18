import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home     from './pages/Home';
import Projects from './pages/Projects';
import About    from './pages/About';
import Contact  from './pages/Contact';

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-bg-base text-text-primary font-inter">
      <Navbar />
      <main>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"         element={<Home />}     />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about"    element={<About />}    />
            <Route path="/contact"  element={<Contact />}  />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
