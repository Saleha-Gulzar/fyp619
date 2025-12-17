const joi = require('joi');
const mongoose = require('mongoose');

const plantGrowthValidation = (req, res, next) => {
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
    plantGrowthValidation,
}