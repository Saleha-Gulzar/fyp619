const express = require('express');
const { getPlantDatabase, addPlant, suggestRecommendations, getNextCareDates, getPlants, editPlant, getPlantDetailFromPlantDatabse, plantFertilized, plantWatered, Diagnose} = require('../Controllers/PlantController');
const { JWTAuthentication } = require('../Middlewares/JWTAuth');
const { addPlantValidation, editPlantValidation, plantCareValidation } = require('../Middlewares/PlantMiddleware');
const router = express.Router();

router.get('/database/:typeFilter', getPlantDatabase);
router.post('/addPlant/:id', addPlantValidation, addPlant);
router.get('/getPlants/:id', getPlants);
router.post('/fertilized/:userId/:plantId', plantCareValidation, plantFertilized);
router.post('/watered/:userId/:plantId', plantCareValidation, plantWatered);
router.get('/getPlant/:id', getPlantDetailFromPlantDatabse);
router.put('/editPlant/:id', editPlantValidation, editPlant);
router.get('/recommendations/:id', suggestRecommendations);
router.get('/nextCareDates/:id', getNextCareDates);
router.post('/diagnosis', Diagnose);


module.exports = router;