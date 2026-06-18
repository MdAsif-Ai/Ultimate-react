import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>welcome to pizza </h1>
    </header>
  );
}

function Menu() {
  const pizza = pizzaData;
  const numpizza = pizza.length;
  return (
    <main className="menu">
      <h2 className="h2">Our Menu</h2>
      {numpizza > 0 ? (
        <>
          <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        "we are Currently Closed Now"
      )}
    </main>
  );
}
function Pizza({ pizzaObj }) {
  if (pizzaObj.soldOut)
    return (
      <li className="sold-out">
        <img src={pizzaObj.photoName} alt={pizzaObj.name} />
        <div>
          <h2>{pizzaObj.name}</h2>
          <h1>Currently Sold Out</h1>
        </div>
      </li>
    );

  return (
    <li className="pizza">
      <img src={pizzaObj.photoName} alt={pizzaObj.name} />
      <div>
        <h2>{pizzaObj.name}</h2>
        <h3>{pizzaObj.ingredients}</h3>
        <span>${pizzaObj.price}</span>
      </div>
    </li>
  );
}
function Footer() {
  const hr = new Date().getHours();
  const openHour = 12;
  const closeHour = 24;
  const isopen = hr >= openHour && hr <= closeHour ? 1 : 0;
  return (
    <footer className="footer">
      {isopen ? (
        <Order closeHour={closeHour} />
      ) : (
        <p>
          We welcome you Between {closeHour}:00 and {openHour}:00
        </p>
      )}
    </footer>
  );
  // return React.createElement("footer", null, "welcome you!");
}

function Order(props) {
  return (
    <div className="order">
      <p>we are Open Until {props.closeHour}:00.Hurry and Order Now</p>
      <button className="btn">Order Now</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
