import Review from "../models/review.model.js";

// Obtener todas las reseñas de un spot
export const getReviewsBySpot = async (spotId) => {
  return await Review.find({ spot: spotId });
};

// Obtener una reseña por su ID
export const getReviewById = async (id) => {
  return await Review.findById(id);
};

// Crear una reseña
export const createReview = async (reviewData) => {
  return await Review.create(reviewData);
};

// Guardar los cambios de una reseña
export const saveReview = async (review) => {
  return await review.save();
};

// Eliminar una reseña
export const deleteReview = async (id) => {
  return await Review.findByIdAndDelete(id);
};