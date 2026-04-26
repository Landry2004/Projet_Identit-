require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// 🔹 Initialisation app
const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Import routes
const authRoutes = require("./routes/auth");

// 🔹 Routes
app.get("/", (req, res) => {
    res.json({ message: "API Documents OK " });
});

app.use("/api/auth", authRoutes);

// 🔹 Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connecté "))
    .catch((err) => console.log("Erreur MongoDB :", err));

// 🔹 Port
const PORT = process.env.PORT || 5000;

// 🔹 Lancer serveur
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});