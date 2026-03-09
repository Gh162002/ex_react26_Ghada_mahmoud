import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useLocation } from "react-router-dom";
import { updateProperty } from "../api";
import { useState } from "react";

// Schéma de validation Zod
const schema = z.object({
  nom: z.string().min(2, "Nom requis"),
  telephone: z.string().min(8, "Numéro requis"),
  dateDebut: z.string().min(1, "Date début requise"),
  dateFin: z.string().min(1, "Date fin requise"),
  civilite: z.enum(["Mr", "Mme"]),
});

export default function ReservationForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const property = location.state?.property;
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { civilite: "Mr" },
  });

  const onSubmit = async (data) => {
    // Calculer la durée
    const duree = Math.ceil(
      (new Date(data.dateFin) - new Date(data.dateDebut)) /
        (1000 * 60 * 60 * 24)
    );
    const prixTotal = duree * property.price;

    // a. Réinitialiser le formulaire
    reset();

    // b. Marquer la propriété comme non disponible
    await updateProperty(property.id, { available: false });

    // c. Afficher le message de confirmation
    setMessage(
      `${data.civilite} ${data.nom} votre réservation pour la propriété ${property.title} est confirmée pour un prix de ${prixTotal} DT.`
    );

    // d. Rediriger après 5 secondes
    setTimeout(() => {
      navigate("/");
    }, 5000);
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h4 className="text-center fw-bold mb-4">
        Réserver la propriété avec ID: {property?.id}
      </h4>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Civilité */}
        <div className="mb-3">
          <label className="form-label">Civilité :</label>
          <select className="form-select" {...register("civilite")}>
            <option value="Mr">Mr</option>
            <option value="Mme">Mme</option>
          </select>
        </div>

        {/* Nom */}
        <div className="mb-3">
          <label className="form-label text-center w-100">Nom du locataire :</label>
          <input
            className="form-control"
            placeholder="Foulen Ben Foulen"
            {...register("nom")}
          />
          {errors.nom && <p className="text-danger">{errors.nom.message}</p>}
        </div>

        {/* Téléphone */}
        <div className="mb-3">
          <label className="form-label text-center w-100">Numéro de téléphone :</label>
          <input
            className="form-control"
            placeholder="+21600000000"
            {...register("telephone")}
          />
          {errors.telephone && (
            <p className="text-danger">{errors.telephone.message}</p>
          )}
        </div>

        {/* Date début */}
        <div className="mb-3">
          <label className="form-label text-center w-100">Date de début de la location :</label>
          <input
            type="date"
            className="form-control"
            {...register("dateDebut")}
          />
          {errors.dateDebut && (
            <p className="text-danger">{errors.dateDebut.message}</p>
          )}
        </div>

        {/* Date fin */}
        <div className="mb-3">
          <label className="form-label text-center w-100">Date du fin de la location :</label>
          <input
            type="date"
            className="form-control"
            {...register("dateFin")}
          />
          {errors.dateFin && (
            <p className="text-danger">{errors.dateFin.message}</p>
          )}
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-primary px-4">
            Valider
          </button>
        </div>
      </form>

      {/* Message de confirmation */}
      {message && (
        <div className="mt-4 alert alert-success text-center">
          <strong>Récapitulatif de Simulation du prix totale :</strong>
          <p>{message}</p>
        </div>
      )}
    </div>
  );
}