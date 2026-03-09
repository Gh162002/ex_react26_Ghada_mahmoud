import { create } from "zustand";

export const useEvaluationStore = create((set, get) => ({
  // { propertyId: [rating1, rating2, ...] }
  ratings: {},

  // Ajouter une note pour une propriété
  addRating: (propertyId, rating) => {
    set((state) => {
      const existing = state.ratings[propertyId] || [];
      return {
        ratings: {
          ...state.ratings,
          [propertyId]: [...existing, rating],
        },
      };
    });
  },

  // Calculer la moyenne pour une propriété
  getAverage: (propertyId) => {
    const ratings = get().ratings[propertyId];
    if (!ratings || ratings.length === 0) return null;
    const sum = ratings.reduce((acc, r) => acc + r, 0);
    return parseFloat((sum / ratings.length).toFixed(1));
  },
}));