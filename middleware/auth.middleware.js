const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

module.exports = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) 
        return res.status(401).json({ message: 'Acceso denegado. No se proporcionó token.' });
    else {
        try {
            const decoded = jwt.verify (token.split(' ')[1], JWT_SECRET);
            req.user = decoded;
            next();
        }catch (error) {
            res.status(401).json({ message: 'Token inválido.' });
        }
    }
}