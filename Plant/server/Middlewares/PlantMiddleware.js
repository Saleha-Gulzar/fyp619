const joi = require('joi');
const mongoose = require('mongoose');

const addPlantValidation = (req, res, next) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({
                message: 'invalid user id format',
                success: false,
            })
    }
    const schema = joi.object({
        name: joi.string().required(),
        type: joi.string().valid("Vegetable", "Flower", "Fruit").required(),
        soil: joi.string().required(),
        age: joi.date().required(),
        growthStage: joi.string().required(),
        wateringInterval: joi.number().required(),
        fertilizationInterval: joi.optional(),
        lastWateredAt: joi.date().optional(),
        lastFertilizedAt: joi.optional(),
    })

    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if(error) {
        return res.status(400).json({ error })
    }
    next();
}

const editPlantValidation = (req, res, next) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(404).json({
                message: 'invalid plant id format',
                success: false,
            })
    }
    const schema = joi.object({
        soil: joi.string().optional(),
        growthStage: joi.string().optional(),
        wateringInterval: joi.number().optional(),
        fertilizationInterval: joi.number().optional(),
        lastWateredAt: joi.date().optional(),
        lastFertilizedAt: joi.date().optional(),
    })
    const { error } = schema.validate(req.body, { abortEarly: false });
    if(error) {
        return res.status(400).json({ error })
    }
    next();
}

const plantCareValidation = (req, res, next) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.userId)) {
            return res.status(404).json({
                message: 'invalid user id format',
                success: false,
            })
    }
    if(!mongoose.Types.ObjectId.isValid(req.params.plantId)) {
        return res.status(404).json({
            message: 'invalid plant id format',
            success: false,
        })
}
    next();
}

module.exports = {
    addPlantValidation,
    editPlantValidation,
    plantCareValidation,
}