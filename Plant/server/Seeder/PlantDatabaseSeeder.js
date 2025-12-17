const mongoose = require('mongoose');
const Plant = require('../Models/PlantDatabase');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Updated connection (without deprecated options)
mongoose.connect(process.env.MONGO_CONN)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));

// Load plant data from JSON
const plantDataPath = path.join(__dirname, '../Data/PlantsDatabase_dataset.json');
const plants = JSON.parse(fs.readFileSync(plantDataPath, 'utf-8'));

// Seed function
const seedPlants = async () => {
    try {
        await Plant.deleteMany(); // Clear existing data (optional)
        console.log("Existing plants deleted.");

        await Plant.insertMany(plants); // Insert new data
        console.log(`${plants.length} plants seeded successfully.`);

        mongoose.connection.close(); // Close connection after completion
    } catch (error) {
        console.error("Seeding error:", error);
        mongoose.connection.close();
    }
};

seedPlants();
