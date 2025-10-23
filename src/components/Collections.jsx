import React from "react";
import item1 from "../assets/item1.jpg";
import item2 from "../assets/item2.png";
import item3 from "../assets/item3.png";
import item4 from "../assets/item4.jpg";

import "./style.css";


const Collections = () => {
  const items = [
    { id: 1, name: "Stylish Shoes", img: item1, price: "$50" },
    { id: 2, name: "Casual T-Shirt", img: item2, price: "$20" },
    { id: 3, name: "Trendy Watch", img: item3, price: "$80" },
  ];

  return (
    <section className="collections">
      <h2>Our Collections</h2>
      <div className="items">
        {items.map((item) => (
          <div key={item.id} className="card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Collections;