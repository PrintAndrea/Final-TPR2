import express from "express";
import morgan from "morgan"; // para el monitoreo
import cors from "cors"; // para el control del origen de las peticiones http
import authRoutes from "./src/routes/auth.routes.js";
import habitacionRoutes from "./src/routes/habitacion.routes.js";

const app = express();
const morganType = 'dev'

app.use(express.json());
app.use(morgan(morganType));
app.use(cors());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/habitaciones", habitacionRoutes);

export default app;
