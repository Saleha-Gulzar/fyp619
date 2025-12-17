const joi = require('joi');
const mongoose = require('mongoose');

const updateProfileValidation = (req, res, next) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({
            message: 'invalid user id format',
            success: false,
        })
    }
    const schema = joi.object({
        name: joi.string().optional(),
        email: joi.email().optional(),
        location: joi.string().optional(),
        soilType: joi.string().optional(),
        climate: joi.string().optional(),
        experience: joi.string().optional(),
        sunlightAvailbility: joi.string().optional(),
        preferredPlantType: joi.string().valid("Vegetable", "Flower", "Fruit").optional(),
    })
    const { error } = schema.validate(req.body, { abortEarly: false });
    if(error) {
        return res.status(400).json({ error })
    }
    next();
}

module.exports = {
    updateProfileValidation,
}