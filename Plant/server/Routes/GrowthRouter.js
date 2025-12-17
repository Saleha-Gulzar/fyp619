const express = require('express');
const { plantGrowthValidation } = require('../Middlewares/GrowthMiddleware');
const { plantGrowth, getPlantGrowth } = require('../Controllers/GrowthController');
const router = express.Router();


router.post('/:userId/:plantId', plantGrowthValidation, plantGrowth);
router.get('/:userId', getPlantGrowth);


module.exports = router;