import frenchFries from "../assets/french fry.jpg";
import loadedFries from "../assets/loaded fries.jpg";
import springRoll from "../assets/spring roll.jpg";
import onionRing from "../assets/onion ring.jpg";
import cheeseBall from "../assets/cheese ball.jpg";
import garlicBread from "../assets/garlic bread.jpg";
import vegNuggets from "../assets/nuggets.jpg";
import chickenNuggets from "../assets/chicken nuggets.jpg";
import chickenWings from "../assets/chicken wings.jpg";
import chickenSpringRoll from "../assets/chicken spring roll.jpg";
import chickenStrip from "../assets/chicken strips.jpg";
import chickenPopcorn from "../assets/chicken popcorn.webp";
import friedChicken from "../assets/fried chicken.jpg";
import seekhKbab from "../assets/seekh kbab.jpg";
import shamiKbab from "../assets/shami kbab.jpg";
import fishFinger from "../assets/fish finger.jpg";
import fishTempura from "../assets/fish tempura.jpg";
import loadedNachos from "../assets/loaded nachos.jpg";
import cheeseJalapeno from "../assets/cheese jalapeno.jpg";
import mozarelaSticks from "../assets/mozarela stickes.jpg";
import { toast } from "react-toastify";
import "../Styling/starter.css";
import { useState, useEffect } from "react";
import { useCart } from "../Context/CartContext";
import StartersSkeleton from "../components/Skeleton/StarterSkeleton";
const starters = [
  {
    id: 1,
    name: "French Fries",
    category: "Veg",
    price: 250,
    image: frenchFries,
  },
  {
    id: 2,
    name: "Loaded Fries",
    category: "Veg",
    price: 350,
    image: loadedFries,
  },
  {
    id: 3,
    name: "Veg Spring Rolls",
    category: "Veg",
    price: 300,
    image: springRoll,
  },
  { id: 4, name: "Onion Rings", category: "Veg", price: 280, image: onionRing },
  {
    id: 5,
    name: "Cheese Balls",
    category: "Veg",
    price: 320,
    image: cheeseBall,
  },
  {
    id: 6,
    name: "Garlic Bread",
    category: "Veg",
    price: 260,
    image: garlicBread,
  },
  {
    id: 7,
    name: "Veg Nuggets",
    category: "Veg",
    price: 300,
    image: vegNuggets,
  },

  {
    id: 8,
    name: "Chicken Nuggets",
    category: "Chicken",
    price: 380,
    image: chickenNuggets,
  },
  {
    id: 9,
    name: "Chicken Wings",
    category: "Chicken",
    price: 450,
    image: chickenWings,
  },
  {
    id: 10,
    name: "Chicken Spring Rolls",
    category: "Chicken",
    price: 400,
    image: chickenSpringRoll,
  },
  {
    id: 11,
    name: "Chicken Strips",
    category: "Chicken",
    price: 420,
    image: chickenStrip,
  },
  {
    id: 12,
    name: "Chicken Popcorn",
    category: "Chicken",
    price: 390,
    image: chickenPopcorn,
  },
  {
    id: 13,
    name: "Crispy Fried Chicken",
    category: "Chicken",
    price: 480,
    image: friedChicken,
  },

  {
    id: 14,
    name: "Beef Seekh Kebab",
    category: "Beef",
    price: 500,
    image: seekhKbab,
  },
  {
    id: 15,
    name: "Beef Shami Kebab",
    category: "Beef",
    price: 520,
    image: shamiKbab,
  },

  {
    id: 16,
    name: "Fish Fingers",
    category: "Seafood",
    price: 480,
    image: fishFinger,
  },
  {
    id: 17,
    name: "Fish Tempura",
    category: "Seafood",
    price: 500,
    image: fishTempura,
  },

  {
    id: 18,
    name: "Loaded Nachos",
    category: "Special",
    price: 450,
    image: loadedNachos,
  },
  {
    id: 19,
    name: "Cheese Jalapeño Bites",
    category: "Special",
    price: 420,
    image: cheeseJalapeno,
  },
  {
    id: 20,
    name: "Spicy Mozzarella Sticks",
    category: "Special",
    price: 430,
    image: mozarelaSticks,
  },
];

function Starters() {
  const [search, setSearch] = useState("");
  const { cart, addToCart } = useCart();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  const handleAddToCart = (item) => {
    const exists = cart.find((i) => i.id === item.id);
    if (exists) {
      toast.info(`${item.name}  already in cart 🛒`);
    } else {
      addToCart(item);
      toast.success(`${item.name} added to Cart ✅`);
    }
  };
  const filteredStarter = starters.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  if (loading) return <StartersSkeleton />;
  return (
    <div className="container">
      <div className="dishes-container">
        <input
          type="text"
          placeholder="Search Starter..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="row">
          {filteredStarter.length > 0 ? (
            filteredStarter.map((item) => (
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

export default Starters;
