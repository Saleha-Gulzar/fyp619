const express = require('express');
const { getUser, updateProfile, getAllUsers, deleteUser } = require('../Controllers/UserController');
const router = express.Router();

router.post('/updateProfile/:id', updateProfile);
router.get('/getUser/:id', getUser);
router.get('/getAllUsers', getAllUsers)
router.delete('/:id', deleteUser);

module.exports = router;