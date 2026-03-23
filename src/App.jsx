import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodingActivity from './components/CodingActivity';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Admin from './components/Admin';

// Simple route check: show admin page if URL path is /admin
const isAdminRoute = window.location.pathname === '/admin';

function App() {
  if (isAdminRoute) {
    return (
      <ThemeProvider>
        <Admin />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
          <CodingActivity />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
