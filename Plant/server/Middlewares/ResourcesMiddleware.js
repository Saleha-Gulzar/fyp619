const joi = require('joi');


const addUpdateResourceValidation = (req, res, next) => {
    const schema = joi.object({
        type: joi.string().valid('article', 'video', 'guide').required(),
        title: joi.string().required(), 
        url: joi.string().required(),
        
        // Optional field
        description: joi.string().optional(),
    });

    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
        return res.status(400).json({ error });
    }
    next();
};

module.exports = addUpdateResourceValidation;
