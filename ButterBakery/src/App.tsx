import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Products from './components/Products';
import Occasions from './components/Occasions';
import Testimonials from './components/Testimonials';
import HowToOrder from './components/HowToOrder';
import Gallery from './components/Gallery';
import OrderForm from './components/OrderForm';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bakery-bg">
      <Navbar />
      <Hero />
      <Story />
      <Products />
      <Occasions />
      <Testimonials />
      <HowToOrder />
      <Gallery />
      <OrderForm />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
