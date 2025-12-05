import Navbar from './sections/Navbar.jsx'; 
import Hero from './sections/Hero.jsx'; 
import About from './sections/About.jsx'; 
import Projects from './sections/Projects.jsx'; 
import Clients from './sections/Clients.jsx'; 
import Contact from './sections/Contact.jsx'; 
import Footer from './sections/Footer.jsx'; 
import Work from './sections/Work.jsx'; 
import Me from './sections/Me.jsx'; 

const App = () => {


  return (

    <main className='max-w-7xl mx-auto'>

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Clients />
      <Work />
      <Contact />
      <Me />
      <Footer />

    </main>

  );

};

export default App;
