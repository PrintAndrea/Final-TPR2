import jwt from "jsonwebtoken";
import config from "../config/config.js";

const authMiddleware = (request, response, next) => {
    const { authorization } = request.headers;

    if (!authorization) {
        return response.status(401).json({ msg: "Sin autorización" });
    }

    if (!authorization.startsWith("Bearer ")) {
        return response.status(401).json({ msg: "Sin autorización" });
    }

    const token = authorization.split(" ")[1];

    try {
        const decoded = jwt.verify(token, config.jwtSecret);

        request.user = decoded;

        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return response.status(401).json({ msg: "El token expiró" });
        }

        if (error.name === "JsonWebTokenError") {
            return response.status(401).json({ msg: "Token inválido" });
        }

        console.error(error);
        return response.status(401).json({ msg: "Sin autorización" });
    }
};

export { authMiddleware };
