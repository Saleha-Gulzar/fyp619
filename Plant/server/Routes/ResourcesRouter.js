const express = require('express');
const router = express.Router();
const addUpdateResourceValidation = require('../Middlewares/ResourcesMiddleware');
const { createResource, getAllResources, updateResource, deleteResource } = require('../Controllers/ResourcesController');

router.post('/addResource', addUpdateResourceValidation, createResource);
router.get('/getResources', getAllResources);
router.put('/:id', addUpdateResourceValidation, updateResource);
router.delete('/:id', deleteResource);

module.exports = router; 