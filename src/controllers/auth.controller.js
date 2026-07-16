import { login } from "../services/auth.service.js";

export const loginController = async (req, res) => {
try {
    const { username, password } = req.body;

    const { token, user } = await login(username, password);
    res.json({ token, user });

} catch (error) {
     if (error.message === "Datos incorrectos" || error.message === "Faltan datos") {
      return res.status(401).json({ message: error.message });
    }
    res.status(500).json({error: error.message });
  }
}
