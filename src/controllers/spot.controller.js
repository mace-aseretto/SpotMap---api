import { HttpError } from "../utils/HttpError.js";
import { isOwnerOrAdmin } from "../utils/permissions.js";

import {
  getAllSpots,
  getSpotById,
  createSpot,
  saveSpot,
  deleteSpot
} from "../repositories/spot.repository.js";

// Campos que se pueden modificar
const EDITABLE_FIELDS = ["name", "description", "location", "category", "image"];

// Obtener todos los spots
const getAll = async (req, res) => {
  const spots = await getAllSpots();

  res.status(200).json({ data: spots });
};

// Obtener un spot por su ID
const getById = async (req, res) => {
  const spot = await getSpotById(req.params.id);

  if (!spot) {
    throw new HttpError(404, "Spot no encontrado");
  }

  res.status(200).json({ data: spot });
};

// Crear un nuevo spot
const create = async (req, res) => {
  const { name, description, location, category, image } = req.body ?? {};

  const spot = await createSpot({
    name,
    description,
    location,
    category,
    image,
    createdBy: req.user._id
  });

  res.status(201).json({ data: spot });
};

// Actualizar un spot
const update = async (req, res) => {
  // Buscamos el spot
  const spot = await getSpotById(req.params.id);

  if (!spot) {
    throw new HttpError(404, "Spot no encontrado");
  }

  // Comprobamos los permisos
  if (!isOwnerOrAdmin(req.user, spot.createdBy)) {
    throw new HttpError(403, "No tienes permisos para modificar este spot");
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
      spot.set(field, data[field]);
    }
  }

  // Guardamos los cambios en MongoDB
  const updatedSpot = await saveSpot(spot);

  res.status(200).json({ data: updatedSpot });
};

// Eliminar un spot
const remove = async (req, res) => {
  // Buscamos el spot
  const spot = await getSpotById(req.params.id);

  // Comprobamos que exista
  if (!spot) {
    throw new HttpError(404, "Spot no encontrado");
  }

  // Comprobamos los permisos
  if (!isOwnerOrAdmin(req.user, spot.createdBy)) {
    throw new HttpError(403, "No tienes permisos para eliminar este spot");
  }

  // Eliminamos el spot de MongoDB
  await deleteSpot(req.params.id);

  res.status(200).json({ message: "Spot eliminado correctamente" });
};

export default {
  getAll,
  getById,
  create,
  update,
  remove
};