import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from "./context/CartContext";



import Header from './Components/Header';
import Home from './Pages/Home';
import Menu from './Pages/Menu';
import Reservation from './Pages/Reservation';
import Blog from './Pages/Blog';
import Contact from './Pages/Contact';
import Cart from './Pages/Cart';
import Footer from './Components/Footer';
import Starters from './Pages/Starters';
import ComboDeals from './Pages/ComboDeals';
import ChickenBiryani from './Pages/Chickenbiryani/ChickenBiryani';
import TandooriChickenbiryani from './Pages/Tandoori/TandooriChickenbiryani';
import LollipopBiryani from './Pages/Lollipop/LollipopBiryani';
import SearchResults from './context/SearchResults';




function App() {
  return (

        <div className="App font-sans">
          <CartProvider>
          <Router>
            <Header />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/reservation" element={<Reservation />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/menu/starters" element={<Starters />} />
              <Route path="/combo" element={<ComboDeals />} />
              <Route path="/menu/chicken-biryani" element={<ChickenBiryani />} />
              <Route path="/menu/tandoori" element={<TandooriChickenbiryani />} />
              <Route path="/menu/lollipop" element={<LollipopBiryani />} />
              <Route path="/search" element={<SearchResults />} />
              {/* <Route path="/starters/:id" element={<StartersDetails />} /> */}
            </Routes>

            <Footer />
          </Router>
          </CartProvider>
        </div>
  
    
  );
}

export default App;

