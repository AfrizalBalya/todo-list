const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next ) => {
    try{
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer")) {
            const Error = new Error ("Akses ditolak! Token tidak ditemukan");
            error.statusCode = 401;
            next(error)
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, "KUNCIRAHASIA123");
        req.user = decoded;
        next();
    }catch (error) {
        const err = new Error ("Akses ditolak! Anda harus login terlebih dahulu");
        err.statusCode = 401;
        next(err);
    }
}

module.exports = verifyToken;