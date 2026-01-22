import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export const Reszletes = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://192.168.50.49:3005/items/${id}`);
        if (!res.ok) {
          throw new Error("Hiba az adatok lekérésekor");
        }
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message ?? "Ismeretlen hiba");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading)
    return <div className="text-center mt-4 fs-4">Betöltés...</div>;

  if (error)
    return <div className="text-center text-danger mt-4">{error}</div>;

  if (!data) return null;

  return (
    <div className="container mt-4">
      <Link to="/" className="btn btn-link mb-3">
        &laquo; Vissza az adatok listához
      </Link>

      <div className="row justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
                <h5 className="card-title">Név: {data.name}</h5>
                <h5>Ár: {data.price}</h5>
              <p className="card-text">ID: {data.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
