const PlantDatabase = require('../Models/PlantDatabase');
const Plant = require('../Models/Plant');

const getNewPlants = async (req, res) => {
  try {
    const existing = await PlantDatabase.find().distinct('name');
    const newPlants = await Plant.find({ name: { $nin: existing } })
      .select('name type')
      .lean();
    res.json({ success: true, plants: newPlants });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const addToDatabase = async (req, res) => {
  try {
    const pd = new PlantDatabase(req.body);
    await pd.save();
    res.status(201).json({ success: true, plantDatabase: pd });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, error: err.message });
  }
};
const updatePlant = async (req, res) => {
  try {
    const plant = await PlantDatabase.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, plant });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

module.exports = { getNewPlants, addToDatabase, updatePlant };
