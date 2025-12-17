import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Preloader from './components/Preloader';
import Reveal from './components/Reveal'; // Import the new component
import Footer from './components/footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative antialiased bg-background text-text">
      {/* 1. Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {/* 2. Main Content */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <Navbar />
          
          {/* Hero generally doesn't need Reveal as it's visible on load */}
          <Hero />

          {/* Wrap subsequent sections in Reveal to animate them on scroll */}
          <Reveal>
            <About />
          </Reveal>

          <Reveal delay={200}>
            <Skills />
          </Reveal>

          <Reveal>
            <Projects />
          </Reveal>

          <Reveal>
            <Services />
          </Reveal>

          <Reveal>
            <Process />
          </Reveal>

          <Reveal>
            <Contact />
          </Reveal>
          <Footer/>
      </div>
    </main>
  );
}

export default App;