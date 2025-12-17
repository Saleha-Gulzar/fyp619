const joi = require('joi');
const mongoose = require('mongoose');


const signupValidation = (req, res, next) => {
    const schema = joi.object({
        name: joi.string().required(),
        email: joi.string().email().required(), 
        password: joi.string().required(), 
        role: joi.string().valid("Admin", "Gardener", "Supervisor", "Home Owner").required(),
        
        // Optional fields
        location: joi.string().optional(),
        soilType: joi.string().optional(),
        climate: joi.string().optional(),
        experience: joi.string().optional(),
        sunlightAvailbility: joi.string().optional(),
        preferredPlantType: joi.array().items(joi.string().valid("Vegetable", "Flower", "Fruit")).optional(),

    });

    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
        return res.status(400).json({ error });
    }
    next();
};


const logininValidation = (req, res, next) => {
    const schema = joi.object({
        email: joi.string().email().required(), 
        password: joi.string().required(),
    });

    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
        return res.status(400).json({ error });
    }
    next();
};

const changePasswordValidation = (req, res, next) => {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({message: "Invalid user id format"})
    }
    const schema = joi.object({
        oldPassword: joi.string().required(),
        newPassword: joi.string().required(),
    })
    const {error} = schema.validate(req.body, {abortEarly: false})
    if(error) {
        return res.status(400).json({ error })
    }
    next();
}

const fotgotPasswordValidation = (req, res, next) => {
    
    const schema = joi.object({
        email: joi.string().required(),
    })
    const {error} = schema.validate(req.body, {abortEarly: false})
    if(error) {
        return res.status(400).json({ error })
    }
    next();
}
const resetPasswordValidation = (req, res, next) => {
    const schema = joi.object({
      password: joi.string().min(6).required()
    });
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) return res.status(400).json({ error: error.details });
    next();
  };
module.exports = {
    signupValidation,
    logininValidation,
    changePasswordValidation,
    fotgotPasswordValidation,
    resetPasswordValidation
};
