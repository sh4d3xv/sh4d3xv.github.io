import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { GitHubRepos } from './components/GitHubRepos';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
  <div className="min-h-screen bg-[#0c0d12] text-zinc-200 font-sans antialiased selection:bg-zinc-700 selection:text-white">
  <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:left-4 focus:top-4 focus:px-4 focus:py-2 focus:rounded-md focus:bg-zinc-100 focus:text-zinc-950">
  Skip to content
  </a>
  <Navbar />
  <main id="main-content">
  <Hero />
  <About />
  <Projects />
  <Skills />
  <GitHubRepos />
  <Contact />
  </main>
  <Footer />
  </div>
  );
};

export default App;
