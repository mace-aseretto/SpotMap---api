import { HttpError } from "../utils/HttpError.js";
import { isOwnerOrAdmin } from "../utils/permissions.js";

import { getSpotById } from "../repositories/spot.repository.js";

import {
  getReviewsBySpot,
  getReviewById,
  createReview,
  saveReview,
  deleteReview
} from "../repositories/review.repository.js";

// Campos que se pueden modificar
const EDITABLE_FIELDS = ["rating", "comment"];

// Obtener todas las reseñas de un spot
const getBySpot = async (req, res) => {
  const spot = await getSpotById(req.params.spotId);

  if (!spot) {
    throw new HttpError(404, "Spot no encontrado");
  }

  const reviews = await getReviewsBySpot(req.params.spotId);

  res.status(200).json({ data: reviews });
};

// Crear una reseña
const create = async (req, res) => {
  // Comprobamos que el spot exista
  const spot = await getSpotById(req.params.spotId);

  if (!spot) {
    throw new HttpError(404, "Spot no encontrado");
  }

  // Obtenemos los datos enviados
  const { rating, comment } = req.body ?? {};

  // Creamos la reseña
  const review = await createReview({
    spot: spot._id,
    author: req.user._id,
    rating,
    comment
  });

  res.status(201).json({ data: review });
};

// Actualizar una reseña
const update = async (req, res) => {
  // Buscamos la reseña
  const review = await getReviewById(req.params.id);

  if (!review) {
    throw new HttpError(404, "Reseña no encontrada");
  }

  // Comprobamos que la reseña pertenezca al spot indicado
  if (review.spot.toString() !== req.params.spotId) {
    throw new HttpError(404, "Reseña no encontrada en este spot");
  }

  // Comprobamos los permisos
  if (!isOwnerOrAdmin(req.user, review.author)) {
    throw new HttpError(403, "No tienes permisos para modificar esta reseña");
  }

  // Obtenemos los datos enviados
  const data = req.body ?? {};

  // Comprobamos que se haya enviado algún campo modificable
  const fieldsToUpdate = EDITABLE_FIELDS.filter(
    (field) => data[field] !== undefined
  );

  if (fieldsToUpdate.length === 0) {
    throw new HttpError(400, "No se han enviado datos para actualizar");
  }

  // Modificamos únicamente los campos permitidos
  for (const field of EDITABLE_FIELDS) {
    if (data[field] !== undefined) {
      review.set(field, data[field]);
    }
  }

  // Guardamos los cambios en MongoDB
  const updatedReview = await saveReview(review);

  res.status(200).json({ data: updatedReview });
};

// Eliminar una reseña
const remove = async (req, res) => {
  // Buscamos la reseña
  const review = await getReviewById(req.params.id);

  if (!review) {
    throw new HttpError(404, "Reseña no encontrada");
  }

  // Comprobamos que la reseña pertenezca al spot indicado
  if (review.spot.toString() !== req.params.spotId) {
    throw new HttpError(404, "Reseña no encontrada en este spot");
  }

  // Comprobamos los permisos
  if (!isOwnerOrAdmin(req.user, review.author)) {
    throw new HttpError(403, "No tienes permisos para eliminar esta reseña");
  }

  // Eliminamos la reseña
  await deleteReview(req.params.id);

  res.status(200).json({
    message: "Reseña eliminada correctamente"
  });
};

export default {
  getBySpot,
  create,
  update,
  remove
};