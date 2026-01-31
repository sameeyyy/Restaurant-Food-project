import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Dishes from "./components/Dishes";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Starters from "./pages/Starters";
import FastFood from "./pages/FastFood"
import Desserts from "./pages/Desserts";
import Beverages from "./pages/Beverages";
import ChefSpecial from "./pages/ChefSpecial";
import { ToastContainer,Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Cart from "./components/Cart";
import { CartProvider } from "./Context/CartContext";

function App() {
  return (
  <CartProvider>
    <BrowserRouter>
      <Navbar />
      <ToastContainer position="top-right" autoClose={2000} theme="dark" transition={Slide}/>
      <Routes>
        <Route
        path="/"
        element={
          <>
          <Hero />
          <Dishes />
          </>
        }
        />
        <Route path="/starters" element={<Starters/>}/>
        <Route path="/fast-foods" element={<FastFood/>}/>
        <Route path="/desserts" element={<Desserts/>}/>
        <Route path="/beverages" element={<Beverages/>}/>
        <Route path="/specials" element={<ChefSpecial/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/cart" element={<Cart/>}/>

      </Routes>
        
    </BrowserRouter>

  </CartProvider>
    
  );
}

export default App;
