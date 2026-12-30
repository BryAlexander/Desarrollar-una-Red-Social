const express = require("express");
const router = express.Router();
const UserPublication = require("../controllers/publication");

// definir rutas
router.get("/prueba-publication", UserPublication.pruebaPublication);

//exportar el router
module.exports = router;
