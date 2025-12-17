const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

// Registrar usuario
exports.register = async (req, res) => {
    const { nombre, email, password } = req.body;

    try {
        const existe = await prisma.usuario.findUnique({ where: { email } });
        if (existe) return res.status(400).json({ message: "El email ya está registrado" });

        const hashed = await bcrypt.hash(password, 8);

        const usuario = await prisma.usuario.create({
            data: { nombre, email, password: hashed },
        });

        res.json({ message: "Usuario Registrado", usuario });

    } catch (error) {
        res.status(500).json({ message: "Error del servidor", error: error.message });
    }
};

// Login
exports.login = async (req, res) => {  
    const { email, password } = req.body;

    try {
        const usuario = await prisma.usuario.findUnique({ where: { email } });
        if (!usuario) return res.status(400).json({ message: "Credenciales inválidas" });

        
        const valid = await bcrypt.compare(password, usuario.password);
        if (!valid) return res.status(400).json({ message: "Contraseña incorrecta" });

        // Crear token
        const token = jwt.sign(
            { userId: usuario.id }, 
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ message: "Login exitoso", token });

    } catch (error) {
        res.status(500).json({ message: "Error del servidor", error: error.message });
    }
};
