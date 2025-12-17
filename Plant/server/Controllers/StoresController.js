
const PartnerStore = require('../Models/PartnerStore');

// Create
const createStore = async (req, res) => {
  try {
    
    const store = new PartnerStore(req.body);
    await store.save();
    res.status(201).json({ store });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Read All
const getStores = async (req, res) => {
  try {
    const stores = await PartnerStore.find();
    res.json({ stores });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
const updateStore = async (req, res) => {
  try {
    const { id } = req.params;
    const store = await PartnerStore.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ store });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
const deleteStore = async (req, res) => {
  try {
    await PartnerStore.findByIdAndDelete(req.params.id);
    res.json({ message: 'Store deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
    createStore,
    getStores,
    updateStore,
    deleteStore
}