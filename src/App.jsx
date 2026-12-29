import About from './components/About';
import Contact from './components/Contact';
import Hero from './components/Hero';
import Process from './components/Process';
import ProjectTypes from './components/ProjectTypes';
import Services from './components/Services';
import Technologies from './components/Technologies';
import Layout from './components/layout/Layout';

function App() {
  return (
    <Layout>
      <Hero />
      <ProjectTypes />
      <About />
      <Technologies />
      <Services />
      <Process />
      <Contact />
    </Layout>
  );
}

export default App;
