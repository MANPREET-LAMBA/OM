import logo from './logo.svg';
import './App.css';
import Brief from './components/Brief';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import About from './components/About';
import Service from './components/Service';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Trusted from './components/Trusted';

function App() {
  return (
    <div className="App">
   <Brief/>
   <Navbar/>
   <HeroSection/>
   <Trusted/>
   <About/>
   <Service/>
   <Testimonials/>
   <Footer/>
    </div>
  );
}

export default App;
