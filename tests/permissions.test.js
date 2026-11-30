import { Types } from "mongoose";
import { isOwnerOrAdmin } from "../src/utils/permissions.js";

// Usuarios de prueba
const cecilia = {
  _id: new Types.ObjectId(),
  role: "user"
};

const otroUsuario = {
  _id: new Types.ObjectId(),
  role: "user"
};

const admin = {
  _id: new Types.ObjectId(),
  role: "admin"
};

// Un spot cuyo propietario es Cecilia
const ceciliaId = new Types.ObjectId(cecilia._id);

describe("isOwnerOrAdmin", () => {
  it("el propietario puede", () => {
    expect(isOwnerOrAdmin(cecilia, ceciliaId)).toBe(true);
  });

  it("otro usuario no puede", () => {
    expect(isOwnerOrAdmin(otroUsuario, ceciliaId)).toBe(false);
  });

  it("un admin puede aunque no sea el propietario", () => {
    expect(isOwnerOrAdmin(admin, ceciliaId)).toBe(true);
  });

  it("funciona también si el id del propietario llega como string", () => {
    expect(isOwnerOrAdmin(cecilia, cecilia._id.toString())).toBe(true);
    expect(isOwnerOrAdmin(otroUsuario, cecilia._id.toString())).toBe(false);
  });
});