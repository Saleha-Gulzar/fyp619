const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PlantSchema = new Schema({
    user: { 
        type: Schema.Types.ObjectId, 
        ref: "users", 
        required: true 
    },
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ["Vegetable", "Flower", "Fruit"],
    },
    age: {
        type: Date,
        required: true,
    },
    soil: {  
        type: String,
        required: true,
    },
    growthStage: {
        type: String,
        required: true,
        enum: ["Seeding", "Germination", "Vegetative", "Budding", "Flowering", "Fruiting", "Mature"],
    },
    wateringInterval: { 
        type: Number,
        default: 0,
    },
    fertilizationInterval: {
        type: Number,
        default: 0,
    },
    lastWateredAt: {
        type: Date,
        default: Date.now,
    },
    lastFertilizedAt: {
        type: Date,
        default: null,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

const PlantModel = mongoose.model("Plant", PlantSchema);
module.exports = PlantModel;