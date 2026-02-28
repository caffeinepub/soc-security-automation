import Hero from './components/Hero';
import ProjectStructure from './components/ProjectStructure';
import ModulesOverview from './components/ModulesOverview';
import Features from './components/Features';
import Documentation from './components/Documentation';
import GettingStarted from './components/GettingStarted';
import Footer from './components/Footer';
import NavBar from './components/NavBar';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-dark font-sans">
      <NavBar />
      <main>
        <Hero />
        <ProjectStructure />
        <ModulesOverview />
        <Features />
        <Documentation />
        <GettingStarted />
      </main>
      <Footer />
    </div>
  );
}
