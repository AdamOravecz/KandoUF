import { Routes, Route, Link } from "react-router-dom";
import { Reszletes } from "./pages/reszletes";
import { useEffect, useState } from "react";
import "./App.css";

// EBBEN a komponensben marad a mostani lista-logika
const List = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch("http://192.168.50.49:3005/items");
        if (!res.ok) throw new Error("Hiba az adatok lekérésekor");

        const data = await res.json();
        setItems(data);
      } catch (err) {
        setError(err.message ?? "Ismeretlen hiba");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  if (loading) return <div className="text-center mt-4 fs-4">Betöltés...</div>;
  if (error) return <div className="text-center text-danger mt-4">{error}</div>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Adatok</h1>

      <div className="row g-4">
        {items.map(item => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Név: {item.name}</h5>
                <h5>Ár: {item.price}</h5>
                <p className="card-text">
                  <Link to={`/items/${item.id}`}>ID: {item.id}</Link>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export const App = () => {
  return (
    <Routes>
      {/* Főoldal – marad a jelenlegi lista oldal */}
      <Route path="/" element={<List />} />

      {/* Dinamikus route egy pizzához */}
      <Route path="/items/:id" element={<Reszletes />} />
    </Routes>
  );
};

export default App;