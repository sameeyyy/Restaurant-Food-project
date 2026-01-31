import cheeseBurger from "../assets/cheese burger.jpg";
import chickenBurger from "../assets/chicken burger.jpg";
import zingerBurger from "../assets/zinger burger.jpg";
import beefBurger from "../assets/beef burger.jpg";
import doublePatty from "../assets/double patty.jpg";
import frenchFries from "../assets/french fries.jpg";
import loadedFries from "../assets/loaded fries.jpg";
import chickenNuggets from "../assets/chicken nuggets.jpg";
import chickenWings from "../assets/chicken wings.jpg";
import hotDog from "../assets/hot dog.jpg";
import clubSandwich from "../assets/club sandwich.jpg";
import grilledSandwich from "../assets/grilled sandwich.jpg";
import chickenShwarma from "../assets/chicken Shwarma.jpg";
import beefShwarma from "../assets/beef Shwarma.jpg";
import chickenRoll from "../assets/chicken roll.jpg";
import prathaRoll from "../assets/pratha roll.jpg";
import pizzaSlice from "../assets/pizza slice.jpg";
import cheesePizza from "../assets/cheese pizza.webp";
import peperoniPizza from "../assets/peperoni pizza.jpg";
import bbqPizza from "../assets/bbq pizza.jpg";
import { toast } from "react-toastify";
const fastFood = [
  {
    id: 1,
    name: "Cheese Burger",
    price: 450,
    category: "Fast Food",
    image: cheeseBurger,
  },
  {
    id: 2,
    name: "Chicken Burger",
    price: 300,
    category: "Fast Food",
    image: chickenBurger,
  },
  {
    id: 3,
    name: "Zinger Burger",
    price: 350,
    category: "Fast Food",
    image: zingerBurger,
  },
  {
    id: 4,
    name: "Beef Burger",
    price: 550,
    category: "Fast Food",
    image: beefBurger,
  },
  {
    id: 5,
    name: "Double Patty Burger",
    price: 500,
    category: "Fast Food",
    image: doublePatty,
  },
  {
    id: 6,
    name: "French Fries",
    price: 300,
    category: "Fast Food",
    image: frenchFries,
  },
  {
    id: 7,
    name: "Loaded Fries",
    price: 450,
    category: "Fast Food",
    image: loadedFries,
  },
  {
    id: 8,
    name: "Chicken Nuggets",
    price: 600,
    category: "Fast Food",
    image: chickenNuggets,
  },
  {
    id: 9,
    name: "Chicken Wings",
    price: 800,
    category: "Fast Food",
    image: chickenWings,
  },
  {
    id: 10,
    name: "Hot Dog",
    price: 600,
    category: "Fast Food",
    image: hotDog,
  },
  {
    id: 11,
    name: "Club Sandwich",
    price: 200,
    category: "Fast Food",
    image: clubSandwich,
  },
  {
    id: 12,
    name: "Grilled Sandwich",
    price: 300,
    category: "Fast Food",
    image: grilledSandwich,
  },
  {
    id: 13,
    name: "Chicken Shawarma",
    price: 280,
    category: "Fast Food",
    image: chickenShwarma,
  },
  {
    id: 14,
    name: "Beef Shawarma",
    price: 400,
    category: "Fast Food",
    image: beefShwarma,
  },
  {
    id: 15,
    name: "Chicken Roll",
    price: 150,
    category: "Fast Food",
    image: chickenRoll,
  },
  {
    id: 16,
    name: "Paratha Roll",
    price: 250,
    category: "Fast Food",
    image: prathaRoll,
  },
  {
    id: 17,
    name: "Pizza Slice",
    price: 200,
    category: "Fast Food",
    image: pizzaSlice,
  },
  {
    id: 18,
    name: "Cheese Pizza",
    price: 1600,
    category: "Fast Food",
    image: cheesePizza,
  },
  {
    id: 19,
    name: "Pepperoni Pizza",
    price: 2000,
    category: "Fast Food",
    image: peperoniPizza,
  },
  {
    id: 20,
    name: "BBQ Chicken Pizza",
    price: 1800,
    category: "Fast Food",
    image: bbqPizza,
  },
];
import "../Styling/starter.css";
import { useState, useEffect } from "react";
import { useCart } from "../Context/CartContext";
import FastFoodSkeleton from "../components/Skeleton/FastFoodSkeleton";

function FastFood() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { cart, addToCart } = useCart();
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  const handleAddToCart = (item) => {
    const exist = cart.find((i) => i.id === item.id);
    if (exist) {
      toast.info(`${item.name} already in cart 🛒`);
    } else {
      addToCart(item);
      toast.success(`${item.name} added to Cart ✅`);
    }
  };
  const filteredFood = fastFood.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  if (loading) return <FastFoodSkeleton />;
  return (
    <div className="container">
      <div className="dishes-container">
        <input
          type="text"
          placeholder="Search Fast Food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="row">
          {filteredFood.length > 0 ? (
            filteredFood.map((item) => (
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

export default FastFood;
