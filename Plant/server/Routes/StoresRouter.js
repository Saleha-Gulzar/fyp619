const express = require('express');
const router = express.Router();
const { createStore, getStores, updateStore, deleteStore } = require('../Controllers/StoresController');
const validatePartnerStore = require('../Middlewares/StoresMiddlerware');

router.post('/addStore', validatePartnerStore, createStore);
router.get('/getStores', getStores);
router.put('/:id', validatePartnerStore, updateStore);
router.delete('/:id', deleteStore);

module.exports = router; 