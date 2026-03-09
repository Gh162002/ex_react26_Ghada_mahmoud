import { useState } from "react";
import { useEvaluationStore } from "../store/useEvaluationStore";

export default function Property({ property, onReserve, onRatingUpdate }) {
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [selectedRating, setSelectedRating] = useState(1);

  const { addRating, getAverage } = useEvaluationStore();
  const average = getAverage(property.id);

  const handleAddRating = () => {
    addRating(property.id, selectedRating);
    console.log("Rating:", selectedRating);

    const newAvg = getAverage(property.id);
    if (newAvg > 4.5) {
      alert("Propriété excellente !");
    }
  };

  return (
    <div className="card text-center shadow-sm" style={{ width: "400px" }}>
      <div className="card-body">
        {/* Moyenne des notes */}
        {average !== null && (
          <p className="fw-bold text-primary">Moyenne des notes: {average}</p>
        )}

        <h5 className="card-title fw-bold">{property.title}</h5>
        <p className="card-text">
          <strong>Adresse:</strong> {property.address}
        </p>
        <p className="card-text">
          <strong>Prix:</strong> {property.price} DT
        </p>
        <p className="card-text">
          <strong>Nombre de Vue:</strong> {property.views}
        </p>

        {/* Bouton Réserver (seulement si disponible) */}
        {property.available && (
          <button
            className="btn btn-link text-primary"
            onClick={() => onReserve(property)}
          >
            Réserver la propriété
          </button>
        )}

        {/* Partie B — Évaluation */}
        <div className="mt-2">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowRatingForm(!showRatingForm)}
          >
            Ajouter une évaluation
          </button>

          {showRatingForm && (
            <div className="mt-2">
              <label>Note: </label>
              <select
                className="form-select form-select-sm d-inline w-auto ms-2"
                value={selectedRating}
                onChange={(e) => setSelectedRating(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <button
                className="btn btn-primary btn-sm ms-2"
                onClick={handleAddRating}
              >
                Ajouter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}