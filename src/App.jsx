import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Metrics from './components/Metrics.jsx';
import Experience from './components/Experience.jsx';
import Work from './components/Work.jsx';
import Approach from './components/Approach.jsx';
import Toolkit from './components/Toolkit.jsx';
import Beyond from './components/Beyond.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main" className="container">
        <Hero />
        <Metrics />
        <Experience />
        <Work />
        <Approach />
        <Toolkit />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
