//Importar dependencias y modulos
const bcrypt = require("bcrypt");
const User = require("../models/user");
//acciones de prueba
const pruebaUser = (req, res) => {
  return res.status(200).send({
    message: "Mensaje enviado desde: controllers/user.js",
  });
};
//Registro de usuarios
const register = async (req, res) => {
  //recoger datos de la peticion
  let params = req.body;
  //comprobar que llegan los datos + validacion
  if (!params.name || !params.email || !params.password || !params.nick) {
    console.log("validacion incorrecta");
    return res.status(500).json({
      message: "Faltan datos por enviar",
      status: "error",
    });
  }
  // control usuarios duplicados
  try {
    const users = await User.find({
      $or: [
        { email: params.email.toLowerCase() },
        { nick: params.nick.toLowerCase() },
      ],
    });

    if (users && users.length >= 1) {
      return res.status(200).send({
        status: "success",
        message: "El usuario ya existe",
      });
    }
    //cifrar la contraseña
    let pwd = await bcrypt.hash(params.password, 10);
    params.password = pwd;
    //crear objeto de usuario
    let user_toSave = new User(params);
    //Guardar usuario en la base de datos
    try {
      const userStored = await user_toSave.save();
      //devolver el resultado
      return res.status(200).json({
        status: "success",
        message: "Usuario registrado correctamente",
        user: userStored,
      });
    } catch (error) {
      return res
        .status(500)
        .send({ status: "error", message: "Error al guardar el usuario" });
    }
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Error en la consulta de usuarios",
    });
  }
};
//Exportar acciones
module.exports = {
  pruebaUser,
  register,
};
