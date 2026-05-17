import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Blog from './components/Blog';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-cyber-black min-h-screen text-white selection:bg-cyber-cyan selection:text-black">
      {/* CRT Overlay Effect */}
      <div className="scanline" />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Blog />
      </main>

      <Footer />

      {/* Background decoration elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]">
        <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-cyber-cyan/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-cyber-purple/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}

export default App;
