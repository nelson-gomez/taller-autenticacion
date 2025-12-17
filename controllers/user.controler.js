const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.usuarios = async (req, res) => {

  try {
    const usuarios = await prisma.usuario.findMany({

      select: { id:true, nombre:true, email: true, creadoEn: true }
    });
    res.json(usuarios);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.usuariosPorID = async (req, res) => {
  const { id } = req.params;
  try{
    const usuario = await prisma.usuario.findUnique({
      where: { id: parseInt(id) },
      select: { id:true, nombre:true, email: true, creadoEn: true }
    });
    if(!usuario){
      return res.status(404).json({msg:"Usuario no encontrado"});
    }else{
      res.json(usuario);
    }
  }catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nombre, email } = req.body;

  try {
    const usuario = await prisma.usuario.update({
      where: { id: parseInt(id) },
      data: { nombre, email },
      select: { id: true, nombre: true, email: true, creadoEn: true }
    });
    res.json({ message: "Usuario actualizado", usuario });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.eliminarUsuario = async (req, res) => {
  const { id } = req.params;

  try {
    const usuario = await prisma.usuario.delete({
      where: { id: parseInt(id) },
      select: { id: true, nombre: true, email: true }
    });
    res.json({ message: "Usuario eliminado", usuario });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};