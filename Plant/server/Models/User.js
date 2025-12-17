const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        enum: ["Admin", "Gardener", "Supervisor", "Home Owner"]
    },
    location: {
        type: String,
    },
    soilType: {
        type: String,
    },
    climate: {
        type: String,
    },
    experience: {
        type: String,
    },
    sunlightAvailbility: {
        type: String,
    },
    preferredPlantType: {
        type: [String],
        enum: ["Vegetable", "Flower", "Fruit"],
        validate: {
            validator: function (value) {
                return Array.isArray(value) && value.length > 0;
            },
            message: 'At least one preferredPlantType is required.',
        },
    }

});

const UserModel = mongoose.model('users', UserSchema);
module.exports = UserModel;

