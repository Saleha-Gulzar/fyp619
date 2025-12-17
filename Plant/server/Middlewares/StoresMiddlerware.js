const Joi = require('joi');

const validatePartnerStore = (req, res, next) => {
  
  const schema = Joi.object({
    name: Joi.string().min(2).required(),
    location: Joi.string().min(2).required(),
    products: Joi.array().items(Joi.string()).required(),
    contact: Joi.string().min(2).required(),
  });
  
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({ error });
  }
  
  next();
};


module.exports = validatePartnerStore;