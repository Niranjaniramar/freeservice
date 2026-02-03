import { useEffect, useState } from "react";

function FoodPage() {
  const [foods, setFoods] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("FoodPage mounted");

    fetch("http://localhost:5000/api/food")
      .then((res) => {
        console.log("Response status:", res.status);
        if (!res.ok) {
          throw new Error("API error");
        }
        return res.json();
      })
      .then((data) => {
        setFoods(data);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError("Failed to load food services");
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>🍛 Free Food Services (Kodungaiyur)</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {foods.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#f4f4f4",
            margin: "15px 0",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <h3>{item.name}</h3>
          <p><b>Address:</b> {item.address}</p>
          <p><b>Notes:</b> {item.notes}</p>
          <p><b>Status:</b> {item.verification}</p>
        </div>
      ))}
    </div>
  );
}

export default FoodPage;
