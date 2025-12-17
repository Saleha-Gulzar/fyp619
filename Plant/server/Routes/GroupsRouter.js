const express = require('express');
const router = express.Router();
const { createGroup, getCommonGroups, getGroupsByLocation, getLocations, deleteGroup } = require('../Controllers/GroupsController');
const { createGroupValidation} = require('../Middlewares/GroupsMiddleware');

router.post('/addGroup/:id', createGroupValidation, createGroup);
router.get('/common', getCommonGroups);
router.get('/location/:location', getGroupsByLocation);
router.get('/getLocations', getLocations);
router.delete('/:id', deleteGroup);

module.exports = router;
