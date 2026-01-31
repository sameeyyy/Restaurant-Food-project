import { useState, useEffect } from "react";
import chickenHurbSauce from "../assets/chicken hurbsauce.webp";
import butterChicken from "../assets/butter chicken.jpg";
import bbqPlatter from "../assets/bbq platter.jpg";
import chickenSteak from "../assets/chicken steak.jpg";
import muttonHandi from "../assets/mutton handi.jpg";
import stuffedChicken from "../assets/stuffed chicken.jpg";
import alfredoPasta from "../assets/alfredo pasta.jpg";
import thaiChicken from "../assets/thai chicken.jpg";
import beefSteak from "../assets/beef steak.jpg";
import chickenTikka from "../assets/chicken tikka.jpg";
import seafoodRice from "../assets/seafood rice.jpg";
import zingerChef from "../assets/zinger chef.jpg";
import loadedGrilled from "../assets/loaded grilled.jpg";
import honeyGarlic from "../assets/honey garlic.jpg";
import chickenParmesan from "../assets/chicken parmesan.jpg";
import garlicPrawns from "../assets/garlic prawn.jpg";
import chefPizza from "../assets/chef pizza.jpg";
import lambChops from "../assets/lamb chop.jpg";
import shwarmaPlatter from "../assets/chicken platter.jpg";
import riceBowl from "../assets/rice bowl.jpg";
import { toast } from "react-toastify";
import { useCart } from "../Context/CartContext";
import "../Styling/starter.css";
import ChefSpecialSkeleton from "../components/Skeleton/ChefSkeleton";
const chefSpecials = [
  {
    id: 1,
    name: "Grilled Chicken with Herb Sauce",
    category: "Chef Special",
    price: 1899,
    image: chickenHurbSauce,
  },
  {
    id: 2,
    name: "Butter Chicken Supreme",
    category: "Chef Special",
    price: 1799,
    image: butterChicken,
  },
  {
    id: 3,
    name: "Smoked BBQ Platter",
    category: "Chef Special",
    price: 2499,
    image: bbqPlatter,
  },
  {
    id: 4,
    name: "Mutton Handi Special",
    category: "Chef Special",
    price: 2699,
    image: muttonHandi,
  },
  {
    id: 5,
    name: "Chicken Steak with Mushroom Sauce",
    category: "Chef Special",
    price: 1999,
    image: chickenSteak,
  },
  {
    id: 6,
    name: "Stuffed Chicken Breast",
    category: "Chef Special",
    price: 1899,
    image: stuffedChicken,
  },
  {
    id: 7,
    name: "Alfredo Pasta Special",
    category: "Chef Special",
    price: 1599,
    image: alfredoPasta,
  },
  {
    id: 8,
    name: "Spicy Thai Chicken",
    category: "Chef Special",
    price: 1699,
    image: thaiChicken,
  },
  {
    id: 9,
    name: "Beef Steak with Pepper Sauce",
    category: "Chef Special",
    price: 2799,
    image: beefSteak,
  },
  {
    id: 10,
    name: "Chicken Tikka Masala Deluxe",
    category: "Chef Special",
    price: 1899,
    image: chickenTikka,
  },
  {
    id: 11,
    name: "Seafood Fried Rice Special",
    category: "Chef Special",
    price: 1999,
    image: seafoodRice,
  },
  {
    id: 12,
    name: "Zinger Burger – Chef’s Edition",
    category: "Chef Special",
    price: 1299,
    image: zingerChef,
  },
  {
    id: 13,
    name: "Loaded Grilled Sandwich Special",
    category: "Chef Special",
    price: 1199,
    image: loadedGrilled,
  },
  {
    id: 14,
    name: "Honey Garlic Chicken",
    category: "Chef Special",
    price: 1699,
    image: honeyGarlic,
  },
  {
    id: 15,
    name: "Chicken Parmesan",
    category: "Chef Special",
    price: 2099,
    image: chickenParmesan,
  },
  {
    id: 16,
    name: "Creamy Garlic Prawns",
    category: "Chef Special",
    price: 2599,
    image: garlicPrawns,
  },
  {
    id: 17,
    name: "Chef’s Special Pizza",
    category: "Chef Special",
    price: 1899,
    image: chefPizza,
  },
  {
    id: 18,
    name: "Lamb Chops with Mint Sauce",
    category: "Chef Special",
    price: 2999,
    image: lambChops,
  },
  {
    id: 19,
    name: "Chicken Shawarma Platter",
    category: "Chef Special",
    price: 1799,
    image: shwarmaPlatter,
  },
  {
    id: 20,
    name: "Mixed BBQ Rice Bowl",
    category: "Chef Special",
    price: 1599,
    image: riceBowl,
  },
];

function ChefSpecial() {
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
  const filteredSpecials = chefSpecials.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) return <ChefSpecialSkeleton />;
  return (
    <div className="container">
      <div className="dishes-container">
        <input
          type="text"
          placeholder="Search Chef Special..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="row">
          {filteredSpecials.length > 0 ? (
            filteredSpecials.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="dish-card">
                  <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <p>Rs {item.price}</p>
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

export default ChefSpecial;
