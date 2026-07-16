import mongoRepository from "./mongo.repository.js";
import config from "../config/config.js";

class RepositoryFactory {
    static create() {
        return new mongoRepository();
    }

    // Acá habría más lógica si hubiesen otros repositorios
}

export default RepositoryFactory.create();