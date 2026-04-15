"use client";
import { useState, useEffect, CSSProperties } from "react";

type Meal = {
  id: number;
  name: string;
  price: number;
  isAvailable: boolean;
};

export default function Home() {

  const meals: Meal[] = [
    { id: 1, name: "Paneer Butter Masala", price: 200, isAvailable: true },
    { id: 2, name: "Chicken Biryani", price: 250, isAvailable: true },
    { id: 3, name: "Veg Thali", price: 150, isAvailable: false },
    { id: 4, name: "Dal Tadka", price: 120, isAvailable: true },
    { id: 5, name: "Butter Naan", price: 40, isAvailable: true },
    { id: 6, name: "Masala Dosa", price: 90, isAvailable: false },
    { id: 7, name: "Idli Sambhar", price: 80, isAvailable: true },
    { id: 8, name: "Pav Bhaji", price: 120, isAvailable: true },
    { id: 9, name: "Chole Bhature", price: 140, isAvailable: false },
    { id: 10, name: "Rajma Chawal", price: 130, isAvailable: true },
    { id: 11, name: "Fried Rice", price: 160, isAvailable: true },
    { id: 12, name: "Hakka Noodles", price: 150, isAvailable: false },
    { id: 13, name: "Manchurian", price: 170, isAvailable: true },
    { id: 14, name: "Spring Rolls", price: 140, isAvailable: true },
    { id: 15, name: "Pizza", price: 300, isAvailable: true },
    { id: 16, name: "Burger", price: 180, isAvailable: true },
    { id: 17, name: "French Fries", price: 100, isAvailable: true },
    { id: 18, name: "Sandwich", price: 120, isAvailable: true },
    { id: 19, name: "Tandoori Chicken", price: 320, isAvailable: true },
    { id: 20, name: "Fish Curry", price: 280, isAvailable: true },
    { id: 21, name: "Mutton Curry", price: 350, isAvailable: true },
    { id: 22, name: "Egg Curry", price: 160, isAvailable: true },
    { id: 23, name: "Maggi", price: 70, isAvailable: true },
    { id: 24, name: "Ice Cream", price: 90, isAvailable: true },
    { id: 25, name: "Gulab Jamun", price: 80, isAvailable: false },
    { id: 26, name: "Brownie", price: 110, isAvailable: true },
    { id: 27, name: "Cold Coffee", price: 120, isAvailable: false },
    { id: 28, name: "Milkshake", price: 130, isAvailable: true },
    { id: 29, name: "Lassi", price: 60, isAvailable: true },
    { id: 30, name: "Mojito", price: 110, isAvailable: true },
  ];

  const [showAvailable, setShowAvailable] = useState<boolean>(true);
  const [selectedMeals, setSelectedMeals] = useState<Meal[]>([]);
  const [sortOrder, setSortOrder] = useState<"low" | "high">("low");
  const [showCart, setShowCart] = useState<boolean>(false);


  useEffect(() => {
    const stored = localStorage.getItem("meals");
    if (stored) {
      setSelectedMeals(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("meals", JSON.stringify(selectedMeals));
  }, [selectedMeals]);

  const filteredMeals = showAvailable
    ? meals.filter((m) => m.isAvailable)
    : meals;

  const sortedMeals = [...filteredMeals].sort((a, b) =>
    sortOrder === "low" ? a.price - b.price : b.price - a.price
  );

  const addMeal = (meal: Meal) => {
    if (!selectedMeals.some((m) => m.id === meal.id)) {
      setSelectedMeals([...selectedMeals, meal]);
    }
  };

  const removeMeal = (id: number) => {
    setSelectedMeals(selectedMeals.filter((m) => m.id !== id));
  };

  const total = selectedMeals.reduce((sum, m) => sum + m.price, 0);

  const prices = selectedMeals.map((m) => m.price);
  const max = prices.length ? Math.max(...prices) : 0;
  const min = prices.length ? Math.min(...prices) : 0;

  return (
    <div style={container}>
      {showCart ? (
        <div>
          <h2 style={heading}>🛒 Your Cart</h2>

          {selectedMeals.length === 0 && <p>No items</p>}

          {selectedMeals.map((meal) => (
            <div key={meal.id} style={card}>
              <div style={cardTop}>
                <h3 style={titleText}>{meal.name}</h3>
                <span style={price}>₹{meal.price}</span>
              </div>

              {meal.price === max && <p style={highlight}>🔥 Expensive</p>}
              {meal.price === min && <p style={highlight}>💰 Cheapest</p>}

              <button style={removeBtn} onClick={() => removeMeal(meal.id)}>
                Remove
              </button>
            </div>
          ))}

          <h2 style={totalText}>Total: ₹{total}</h2>

          <button style={btn} onClick={() => setSelectedMeals([])}>
            Reset Cart
          </button>

          <button style={btn} onClick={() => setShowCart(false)}>
            ← Back
          </button>
        </div>
      ) : (
        <>
          <div style={header}>
            <h1 style={mainTitle}>🍽️ Home Chef Meals</h1>

            <div>
              <button onClick={() => setShowAvailable(!showAvailable)} style={btn}>
                {showAvailable ? "Show All" : "Only Available"}
              </button>

              <button
                onClick={() =>
                  setSortOrder(sortOrder === "low" ? "high" : "low")
                }
                style={btn}
              >
                {sortOrder === "low" ? "Price ↑" : "Price ↓"}
              </button>
            </div>
          </div>

          <div style={grid}>
            {sortedMeals.map((meal) => {
              const isAdded = selectedMeals.some((m) => m.id === meal.id);

              return (
                <div key={meal.id} style={card}>
                  <div style={cardTop}>
                    <h3 style={titleText}>{meal.name}</h3>
                    <span style={price}>₹{meal.price}</span>
                  </div>

                  <p style={subText}>
                    {meal.isAvailable ? "Available" : "Not Available"}
                  </p>

                  {meal.isAvailable && (
                    <button
                      style={{
                        ...addBtn,
                        background: isAdded ? "#ccc" : "#2563eb",
                      }}
                      disabled={isAdded}
                      onClick={() => addMeal(meal)}
                    >
                      {isAdded ? "Added" : "Add"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {selectedMeals.length > 0 && (
            <div style={popup}>
              <span>{selectedMeals.length} items</span>
              <button style={cartBtn} onClick={() => setShowCart(true)}>
                Go to Cart →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}


const container: CSSProperties = { padding: "20px", background: "#fff", color: "#000" };

const header: CSSProperties = { textAlign: "center", marginBottom: "20px" };

const mainTitle: CSSProperties = { fontWeight: "bold", fontSize: "28px" };

const heading: CSSProperties = { fontWeight: "bold" };

const titleText: CSSProperties = { fontWeight: "600" };

const subText: CSSProperties = { color: "#555", fontStyle: "italic" };

const totalText: CSSProperties = { fontWeight: "bold", marginTop: "20px" };

const highlight: CSSProperties = { fontStyle: "italic", color: "#444" };

const btn: CSSProperties = {
  margin: "5px",
  padding: "10px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))",
  gap: "20px",
};

const card: CSSProperties = {
  border: "1px solid #ddd",
  padding: "15px",
  borderRadius: "10px",
};

const cardTop: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
};

const price: CSSProperties = { fontWeight: "bold" };

const addBtn: CSSProperties = {
  marginTop: "10px",
  padding: "6px",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
};

const removeBtn: CSSProperties = {
  marginTop: "10px",
  background: "#dc2626",
  color: "#fff",
  padding: "6px",
  border: "none",
  borderRadius: "5px",
};

const popup: CSSProperties = {
  position: "fixed",
  bottom: "20px",
  left: "50%",
  transform: "translateX(-50%)",
  background: "#000",
  color: "#fff",
  padding: "10px",
  borderRadius: "10px",
};

const cartBtn: CSSProperties = {
  marginLeft: "10px",
  background: "#2563eb",
  color: "#fff",
  padding: "6px",
  border: "none",
  borderRadius: "5px",
};