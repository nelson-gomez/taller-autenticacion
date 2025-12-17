require("dotenv").config();
const express = require("express");
const cors = require("cors");   
const app = express();

app.use(cors());
app.use(express.json());


// Rutas
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/use.rotes");

app.use("/api/auth", authRoutes);
app.use("/api", userRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});

