import { useEffect, useState } from "react";
import { getProperties, updateProperty } from "../api";
import { useNavigate } from "react-router-dom";
import Property from "./Property";

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const navigate = useNavigate();

  // Charger les propriétés depuis l'API
  const fetchProperties = async () => {
    const res = await getProperties();
    setProperties(res.data);
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Filtrer par prix en temps réel
  const filtered = properties.filter((p) => {
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);
    return p.price >= min && p.price <= max;
  });

  // Clic sur "Réserver" → incrémenter views + redirection
  const handleReserve = async (property) => {
    const newViews = property.views + 1;
    await updateProperty(property.id, { views: newViews });
    // Passer la propriété via navigate state
    navigate("/reserve", { state: { property: { ...property, views: newViews } } });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4">Liste des propriétés</h2>

      {/* Formulaire de recherche par prix */}
      <div className="d-flex justify-content-center gap-2 mb-4">
        <input
          type="number"
          className="form-control w-auto"
          placeholder="Prix minimum"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          className="form-control w-auto"
          placeholder="Prix maximum"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {/* Liste des propriétés */}
      <div className="d-flex flex-column align-items-center gap-3">
        {filtered.map((property) => (
          <Property
            key={property.id}
            property={property}
            onReserve={handleReserve}
            onRatingUpdate={fetchProperties}
          />
        ))}
      </div>
    </div>
  );
}