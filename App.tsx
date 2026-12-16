import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experiments } from './components/Experiments';
import { GitHubRepos } from './components/GitHubRepos';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InteractiveEffects } from './components/InteractiveEffects';
import { GitHubReposProvider } from './hooks/GitHubReposContext';

export default function App() {
  return (
    <GitHubReposProvider>
      <div className="site-shell">
        <InteractiveEffects />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <Ticker />
          <About />
          <Projects />
          <Skills />
          <Experiments />
          <GitHubRepos />
          <Contact />
        </main>
        <Footer />
      </div>
    </GitHubReposProvider>
  );
}
