const express = require("express");
const router = express.Router();
const {usuarios, usuariosPorID, actualizarUsuario, eliminarUsuario} = require("../controllers/user.controler");

const auth=require("../middleware/auth.middleware");

router.get("/usuarios", auth, usuarios);
router.get("/usuarios/:id", auth, usuariosPorID);
router.put("/usuarios/:id", auth, actualizarUsuario);
router.delete("/usuarios/:id", auth, eliminarUsuario);

module.exports = router;
