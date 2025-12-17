const mongoose = require('mongoose');
const Joi = require('joi');

const createGroupValidation = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    link: Joi.string().uri().required(),
    location: Joi.string().required(),
    type: Joi.string().required(),
    description: Joi.string().optional()
  });

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      message: 'Validation error',
      details: error.details.map(d => d.message)
    });
  }
  next();
};

module.exports = {
  createGroupValidation
};
