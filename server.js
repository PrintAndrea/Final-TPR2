import dotenv from "dotenv"; 
import app from "./app.js";
import { connectMongo } from "./src/databases/mongo.cnx.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    await connectMongo();

    console.log(`Servidor corriendo en puerto ${PORT}`);
});
