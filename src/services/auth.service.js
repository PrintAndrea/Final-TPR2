import jwt from "jsonwebtoken";
import config from "../config/config.js";

const usuarioEsperado = { username: config.authUser, password: config.authPassword };

export const login = async (username, password) => {
  if (!username || !password) {
    throw new Error('Faltan datos');
  }
  if (username !== usuarioEsperado.username || password !== usuarioEsperado.password) {
    throw new Error('Datos incorrectos');
  }
  const token = jwt.sign(
    { username },
    config.jwtSecret,
    { expiresIn: config.expiresIn }
  );

  return {
    token,
    user: { username }
  };
}