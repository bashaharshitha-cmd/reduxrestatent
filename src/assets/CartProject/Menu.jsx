import React, { useState } from "react";
import Menumodel from "./MenuModel";
import { useDispatch } from "react-redux";

import "./Menu.css";

const MenuData = [
  { id: 1, name: "Burger", price: 50, image: "/Images/b1.png" },
  { id: 2, name: "Burger", price: 80, image: "/Images/b2.png" },
  { id: 3, name: "Burger", price: 70, image: "/Images/b3.png" },
  { id: 4, name: "Pizza", price: 30, image: "/Images/p1.png" },
  { id: 5, name: "Pizza", price: 40, image: "/Images/p2.png" },
  { id: 6, name: "Pizza", price: 120, image: "/Images/p3.png" },
  { id: 7, name: "Noodles", price: 60, image: "/Images/n1.png" },
  { id: 8, name: "Noodles", price: 70, image: "/Images/n2.png" },
  { id: 9, name: "Noodles", price: 50, image: "/Images/n3.png" },
  { id: 10, name: "Ice Cream", price: 150, image: "/Images/i1.png" },
  { id: 11, name: "Ice Cream", price: 40, image: "/Images/i2.png" },
  { id: 12, name: "Tea", price: 30, image: "/Images/t1.png" },
  { id: 13, name: "Tea", price: 20, image: "/Images/t2.png" },
  { id: 14, name: "Momos", price: 58, image: "/Images/m1.png" },
  { id: 15, name: "Tea", price: 20, image: "/Images/t3.png" },
  { id: 16, name: "Chicken Wings", price: 90, image: "/Images/c1.png" },
  { id: 17, name: "Chicken Wings", price: 60, image: "/Images/c2.png" },
  { id: 18, name: "Chicken Wings", price: 140, image: "/Images/c3.png" },
  { id: 19, name: "Momos", price: 60, image: "/Images/m2.png" },
  { id: 20, name: "Paneer", price: 80, image: "/Images/pa1.png" },
  { id: 21, name: "Chicken Wings", price: 60, image: "/Images/c3.png" },
  { id: 22, name: "Chicken Wings", price: 50, image: "/Images/c1.png" },
  { id: 23, name: "Paneer", price: 40, image: "/Images/pa1.png" },
  { id: 24, name: "Paneer", price: 40, image: "/Images/pa2.png" },
  { id: 25, name: "Momos", price: 30, image: "/Images/m2.png" },
  { id: 26, name: "Cheesecake", price: 58, image: "/Images/ck1.png" },
  { id: 27, name: "Fruit Salad", price: 40, image: "/Images/f1.png" },
  { id: 28, name: "Fruit Salad", price: 50, image: "/Images/f2.png" },
  { id: 29, name: "Biryani", price: 60, image: "/Images/bi.png" },
  { id: 30, name: "Biryani", price: 100, image: "/Images/bi1.png" },
];


function Menu() {
  const dispatch=useDispatch();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const uniqueCategories = ["All", ...new Set(MenuData.map((item) => item.name))];

  const filteredItems = MenuData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.name === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="menu-page">
      <h2>🍽️ Our Menu</h2>

      <input
        type="text"
        className="search-input"
        placeholder="🔍 Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="buttons">
        {uniqueCategories.map((category) => (
          <button
            key={category}
            className={filter === category ? "active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-items">
        {filteredItems.map((item) => (
          <Menumodel key={item.id} item={item} dispatch={dispatch}/>
        ))}
      </div>
    </div>
  );
}

export default Menu;
