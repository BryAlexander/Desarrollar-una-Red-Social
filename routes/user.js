const express = require("express");
const router = express.Router();
const UserController = require("../controllers/user");

// definir rutas
router.get("/prueba-usuario", UserController.pruebaUser);
router.post("/register", UserController.register);

//exportar el router
module.exports = router;
