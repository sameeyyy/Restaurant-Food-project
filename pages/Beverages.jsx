import { useState, useEffect } from "react";
import coke from "../assets/coke.jpg";
import pepsi from "../assets/pepsi.jpg";
import sprite from "../assets/sprite.jpg";
import fanta from "../assets/fanta.webp";
import lemonade from "../assets/lemonade.jpg";
import mintLemonade from "../assets/mint lemonade.jpg";
import orangeJuice from "../assets/orange juice.jpg";
import appleJuice from "../assets/apple juice.jpg";
import mangoJuice from "../assets/mango juice.jpg";
import pineappleJuice from "../assets/pineapple juice.jpg";
import coldCofee from "../assets/cold cofee.jpg";
import hotCofee from "../assets/hot cofee.jpg";
import capucino from "../assets/capucino.jpg";
import latte from "../assets/latte cofee.jpeg";
import greenTea from "../assets/green tea.jpg";
import blackTea from "../assets/black tea.jpg";
import vanillaMilkshake from "../assets/vanilla milkshake.jpg";
import chocolateMilkshake from "../assets/chocolate milkshake.webp";
import strawberryMilkshake from "../assets/strawberry milkshake.webp";
import smoothie from "../assets/smoothie.avif";
import { toast } from "react-toastify";
import { useCart } from "../Context/CartContext";
import "../Styling/starter.css";
import BeverageSkeleton from "../components/Skeleton/BeveragesSkeleton";
const beverages = [
  { id: 41, name: "Coke", price: 150, category: "Beverage", image: coke },
  {
    id: 42,
    name: "Pepsi",
    price: 150,
    category: "Beverage",
    image: pepsi,
  },
  {
    id: 43,
    name: "Sprite",
    price: 150,
    category: "Beverage",
    image: sprite,
  },
  {
    id: 44,
    name: "Fanta",
    price: 150,
    category: "Beverage",
    image: fanta,
  },
  {
    id: 45,
    name: "Lemonade",
    price: 250,
    category: "Beverage",
    image: lemonade,
  },
  {
    id: 46,
    name: "Mint Lemonade",
    price: 300,
    category: "Beverage",
    image: mintLemonade,
  },
  {
    id: 47,
    name: "Orange Juice",
    price: 400,
    category: "Beverage",
    image: orangeJuice,
  },
  {
    id: 48,
    name: "Apple Juice",
    price: 400,
    category: "Beverage",
    image: appleJuice,
  },
  {
    id: 49,
    name: "Mango Juice",
    price: 400,
    category: "Beverage",
    image: mangoJuice,
  },
  {
    id: 50,
    name: "Pineapple Juice",
    price: 400,
    category: "Beverage",
    image: pineappleJuice,
  },
  {
    id: 51,
    name: "Cold Coffee",
    price: 600,
    category: "Beverage",
    image: coldCofee,
  },
  {
    id: 52,
    name: "Hot Coffee",
    price: 700,
    category: "Beverage",
    image: hotCofee,
  },
  {
    id: 53,
    name: "Cappuccino",
    price: 800,
    category: "Beverage",
    image: capucino,
  },
  {
    id: 54,
    name: "Latte",
    price: 400,
    category: "Beverage",
    image: latte,
  },
  {
    id: 55,
    name: "Green Tea",
    price: 250,
    category: "Beverage",
    image: greenTea,
  },
  {
    id: 56,
    name: "Black Tea",
    price: 250,
    category: "Beverage",
    image: blackTea,
  },
  {
    id: 57,
    name: "Milk Shake Vanilla",
    price: 450,
    category: "Beverage",
    image: vanillaMilkshake,
  },
  {
    id: 58,
    name: "Milk Shake Chocolate",
    price: 450,
    category: "Beverage",
    image: chocolateMilkshake,
  },
  {
    id: 59,
    name: "Milk Shake Strawberry",
    price: 450,
    category: "Beverage",
    image: strawberryMilkshake,
  },
  {
    id: 60,
    name: "Smoothie",
    price: 500,
    category: "Beverage",
    image: smoothie,
  },
];

function Beverages() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  const { cart, addToCart } = useCart();
  const handleAddToCart = (item) => {
    const exist = cart.find((i) => i.id === item.id);
    if (exist) {
      toast.info(`${item.name} already in cart 🛒`);
    } else {
      addToCart(item);
      toast.success(`${item.name} added to Cart ✅`);
    }
  };
  const filteredBeverages = beverages.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  if (loading) return <BeverageSkeleton />;
  return (
    <div className="container">
      <div className="dishes-container">
        <input
          type="text"
          placeholder="Search Beverages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="row">
          {filteredBeverages.length > 0 ? (
            filteredBeverages.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="dish-card">
                  <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <p>{item.price}</p>
                  <div className="btn-div">
                    <button className="order-btn">Order Now</button>
                    <button
                      className="add-btn"
                      onClick={() => handleAddToCart(item)}
                      style={{ zIndex: 9999 }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: "#555", fontSize: "18px", marginTop: "20px" }}>
              No dishes found 😔
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Beverages;
