import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MediaGallery from './components/MediaGallery';
import Footer from './components/Footer'
import { ThemeProvider } from './ThemeContext';


function App() {
  return (
    <ThemeProvider>
    <div className="min-h-screen bg-white">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <MediaGallery />
      <Footer />
    </div>
    </ThemeProvider>
  );
}

export default App;