const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CareInstructionSchema = new Schema({
    growthStage: {
        type: String,
        required: true,
        enum: ["Seeding", "Germination", "Vegetative", "Budding", "Flowering", "Fruiting", "Mature"],
    },
    wateringSchedule: {
        type: String,
        required: true,
    },
    fertilizationPlan: {
        type: String,
        required: true,
    },
    pestControl: {
        type: String,
        required: true,
    }
});

const PlantDatabaseSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ["Vegetable", "Flower", "Fruit"],
    },
    characteristics: {
        type: String,
        required: true,
    },
    preferredSoil: {
        type: String,
        required: true,
    },
    pruning: {
        type: Number,
        required: true
    },
    careInstructions: [CareInstructionSchema],
});

const PlantDatabase = mongoose.model('PlantsDatabase', PlantDatabaseSchema);
module.exports = PlantDatabase;
