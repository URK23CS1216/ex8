const express = require("express");
const cors = require("cors");
const mongoose = require('mongoose');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // for parsing JSON data

// --- Mongoose Connection ---
// Change: Connect to your new 'petAdoptionDB' database
mongoose.connect("mongodb://127.0.0.1:27017/petAdoptionDB")
 .then(() => console.log("MongoDB connected"))
 .catch(err => console.log("MongoDB connection error:", err));

// --- Mongoose Schema ---
// Change: Define a schema for 'pets' instead of 'students'
const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  breed: { type: String, required: true },
  age: { type: Number, required: true },
  status: { type: String, required: true, default: "Available" } // e.g., Available, Adopted
});

// --- Mongoose Model ---
// Change: Create a 'Pet' model linked to the 'pets' collection
const Pet = mongoose.model("Pet", petSchema, 'pets');

// --- API Endpoints ---

// Test Route
app.get("/", (req, res) => {
  res.send("Hello from Pet Adoption Server!");
});

// Change: API to view all pets
app.get("/api/viewAllPets", async (req, res) => {
  const pets = await Pet.find();
  res.send(pets);
});

// Change: API to add a new pet
app.post("/api/addPet", async (req, res) => {
  try {
    const newPet = new Pet({
      name: req.body.name.trim(),
      breed: req.body.breed.trim(),
      age: Number(req.body.age),
      status: req.body.status.trim()
    });
    await newPet.save();
    res.json({ status: "Data Saved Successfully" });
  } catch (err) {
    res.json({ status: err.message });
  }
});

// Change: API to delete a pet
app.post("/api/deletePet", async (req, res) => {
  const { id } = req.body;
  try {
    await Pet.findByIdAndDelete(id);
    res.json({ status: "Pet deleted successfully" });
  } catch (err) {
    res.json({ status: "Error deleting pet" });
  }
});

// --- Start Server ---
// FIX: Changed "70+ 00" to "7000"
const PORT = 7000; // Using port 7000 as in the PDF example
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});