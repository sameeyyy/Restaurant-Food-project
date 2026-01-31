import "../Styling/dishes.css";
import cheeseBurger from "../assets/cheese burger.jpg";
import chickenBurger from "../assets/chicken burger.jpg";
import zingerBurget from "../assets/zinger burger.jpg";
import beefBurger from "../assets/beef burger.jpg";
import doublePatty from "../assets/double patty.jpg";
import frenchFries from "../assets/french fries.jpg";
import loadedFries from "../assets/loaded fries.jpg";
import chickenNuggets from "../assets/chicken nuggets.jpg";
import chickenWings from "../assets/chicken wings.jpg";
import hotDog from "../assets/hot dog.jpg";
import clubSandwich from "../assets/club Sandwich.jpg";
import grilledSandwich from "../assets/grilled Sandwich.jpg";
import chickenShwarma from "../assets/chicken shwarma.jpg";
import beefShwarma from "../assets/beef shwarma.jpg";
import chickenRoll from "../assets/chicken roll.jpg";
import prathaRoll from "../assets/pratha roll.jpg";
import pizzaSlice from "../assets/pizza slice.jpg";
import cheesePizza from "../assets/cheese pizza.webp";
import peperoniPizza from "../assets/peperoni pizza.jpg";
import bbqPizza from "../assets/bbq pizza.jpg";
//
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
//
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

import { useState, useEffect } from "react";
import { useCart } from "../Context/CartContext";
import DishesSkeleton from "./Skeleton/DishesSkeleton";
const dishes = [
  //   🍔 FAST FOOD (20)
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
    image: zingerBurget,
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

  // 🍰 DESSERTS (20)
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

  // 🥤 BEVERAGES (20)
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

function Dishes() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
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
  const filteredDIshes = dishes.filter((item) =>
    item.name.toLocaleLowerCase().includes(search.toLowerCase()),
  );
  if (loading) {
    return <DishesSkeleton />;
  }
  return (
    <div className="container">
      <div className="dishes-container">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Serach any dish..."
        />
        <div className="row">
          {filteredDIshes.length > 0 ? (
            filteredDIshes.map((item) => (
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

export default Dishes;
