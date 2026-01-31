import { useState, useEffect } from "react";
import chocolateCake from "../assets/chocolate cake.png";
import vanillaCake from "../assets/vanilla cake.jpg";
import strawberryCake from "../assets/strawberry cake.jpg";
import chocolateBrownie from "../assets/chocolate brownie.jpg";
import vanillaIcecream from "../assets/vanilla icecream.jpg";
import chocolateIcecream from "../assets/chocolate icecream.avif";
import strawberryIcecream from "../assets/strawberry icecream.jpg";
import waffle from "../assets/waffle.jpg";
import chocolateWaffle from "../assets/chocolate waffle.jpg";
import panCake from "../assets/pancake.jpg";
import honeyCake from "../assets/honey pancake.jpg";
import cupCake from "../assets/cupcake.jpg";
import donut from "../assets/donut.jpg";
import chocolateDonut from "../assets/chocolate donut.jpg";
import cheeseCake from "../assets/cheese cake.jpg";
import blueberryCake from "../assets/bulbery cake.jpg";
import applePie from "../assets/apple pie.jpg";
import chocolateMousse from "../assets/chocolate mousse.jpg";
import custard from "../assets/custard.jpg";
import fruitTriffle from "../assets/fruit triffle.jpg";
import { toast } from "react-toastify";
import { useCart } from "../Context/CartContext";
import "../Styling/starter.css";
import DessertSkeleton from "../components/Skeleton/DessertSkeleton";
const desserts = [
  {
    id: 21,
    name: "Chocolate Cake",
    price: 700,
    category: "Dessert",
    image: chocolateCake,
  },
  {
    id: 22,
    name: "Vanilla Cake",
    price: 600,
    category: "Dessert",
    image: vanillaCake,
  },
  {
    id: 23,
    name: "Strawberry Cake",
    price: 600,
    category: "Dessert",
    image: strawberryCake,
  },
  {
    id: 24,
    name: "Chocolate Brownie",
    price: 350,
    category: "Dessert",
    image: chocolateBrownie,
  },
  {
    id: 25,
    name: "Ice Cream Vanilla",
    price: 300,
    category: "Dessert",
    image: vanillaIcecream,
  },
  {
    id: 26,
    name: "Ice Cream Chocolate",
    price: 300,
    category: "Dessert",
    image: chocolateIcecream,
  },
  {
    id: 27,
    name: "Ice Cream Strawberry",
    price: 300,
    category: "Dessert",
    image: strawberryIcecream,
  },
  {
    id: 28,
    name: "Waffle",
    price: 500,
    category: "Dessert",
    image: waffle,
  },
  {
    id: 29,
    name: "Chocolate Waffle",
    price: 800,
    category: "Dessert",
    image: chocolateWaffle,
  },
  {
    id: 30,
    name: "Pancakes",
    price: 1000,
    category: "Dessert",
    image: panCake,
  },
  {
    id: 31,
    name: "Honey Pancakes",
    price: 1500,
    category: "Dessert",
    image: honeyCake,
  },
  {
    id: 32,
    name: "Cup Cake",
    price: 200,
    category: "Dessert",
    image: cupCake,
  },
  { id: 33, name: "Donut", price: 250, category: "Dessert", image: donut },
  {
    id: 34,
    name: "Chocolate Donut",
    price: 350,
    category: "Dessert",
    image: chocolateDonut,
  },
  {
    id: 35,
    name: "Cheese Cake",
    price: 1200,
    category: "Dessert",
    image: cheeseCake,
  },
  {
    id: 36,
    name: "Blueberry Cheese Cake",
    price: 1500,
    category: "Dessert",
    image: blueberryCake,
  },
  {
    id: 37,
    name: "Apple Pie",
    price: 700,
    category: "Dessert",
    image: applePie,
  },
  {
    id: 38,
    name: "Chocolate Mousse",
    price: 2000,
    category: "Dessert",
    image: chocolateMousse,
  },
  {
    id: 39,
    name: "Custard",
    price: 500,
    category: "Dessert",
    image: custard,
  },
  {
    id: 40,
    name: "Fruit Trifle",
    price: 1000,
    category: "Dessert",
    image: fruitTriffle,
  },
];

function Desserts() {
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
  const filteredDesserts = desserts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  if (loading) return <DessertSkeleton />;
  return (
    <div>
      <div className="container">
        <div className="dishes-container">
          <input
            type="text"
            placeholder="Search Dessert..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="row">
            {filteredDesserts.length > 0 ? (
              filteredDesserts.map((item) => (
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
    </div>
  );
}

export default Desserts;
