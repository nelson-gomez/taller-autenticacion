const express = require("express");
const router = express.Router();

const { register, login} = require("../controllers/auth.controller");
const auth = require("../middleware/auth.middleware");


router.post("/register", register);
router.post("/login", login);
router.get("/perfil",auth,(req,res)=>{
    res.json({message: "acceso permitido", user: req.user});
}); 


module.exports = router;
