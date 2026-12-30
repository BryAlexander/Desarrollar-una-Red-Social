const express = require("express");
const router = express.Router();
const UserFollow = require("../controllers/follow");

// definir rutas
router.get("/prueba-follow", UserFollow.pruebaFollow);

//exportar el router
module.exports = router;
