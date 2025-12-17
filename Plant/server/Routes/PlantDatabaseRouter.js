const express = require('express');
const { getNewPlants, addToDatabase, updatePlant } = require('../Controllers/PlantDatabaseController');
const router = express.Router();


router.get('/new', getNewPlants);
router.post('/add', addToDatabase);
router.put('/:id', updatePlant);


module.exports = router;
