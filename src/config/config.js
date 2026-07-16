const config = {
    mongoUri: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET, 
    authUser: process.env.AUTH_USER,
    authPassword: process.env.AUTH_PASSWORD,
    expiresIn: process.env.JWT_EXPIRES_IN,
    respository: process.env.REPOSITORY
}

export default config;