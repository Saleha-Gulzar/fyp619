const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const GrowthSchema = new Schema({
    user: { 
        type: Schema.Types.ObjectId, 
        ref: "users", 
        required: true 
    },
    plant: { 
        type: Schema.Types.ObjectId, 
        ref: "Plant", 
        required: true 
    },
    increased: { 
        type: Number,
        default: 0,
    },
    decreased: {
        type: Number,
        default: 0,
    },
});

const GrowthModel = mongoose.model("Growth", GrowthSchema);
module.exports = GrowthModel;

