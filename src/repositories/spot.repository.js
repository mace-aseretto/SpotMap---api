import Spot from "../models/spot.model.js"; 

// Obtener todos los spots
export const getAllSpots = async () => {
    return await Spot.find();
};

// Obtener un Spot por su id

export const getSpotById = async (id) => {
    return await Spot.findById(id);
};


// Crear un spot
export const createSpot = async (spotData) => {
  return await Spot.create(spotData);
};

// Guardar los cambios de un spot
export const saveSpot = async (spot) => {
  return await spot.save();
};

// Eliminar un spot
export const deleteSpot = async (id) => {
  return await Spot.findByIdAndDelete(id);
};

