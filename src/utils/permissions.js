// Comprueba si el usuario es propietario del recurso
export const isOwner = (user, authorId) => {
  return user._id.toString() === authorId.toString();
};

// Comprueba si es propietario o administrador
export const isOwnerOrAdmin = (user, authorId) => {
  return user.role === "admin" || isOwner(user, authorId);
};