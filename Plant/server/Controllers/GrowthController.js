const GrowthModel = require('../Models/Growth');
const PlantModel = require('../Models/Plant');


const plantGrowth = async (req, res) => {
  try {
    const { userId, plantId } = req.params;
    const { increased, decreased, dead } = req.body;

    if (dead) {
      await PlantModel.deleteOne({ _id: plantId });
      await GrowthModel.deleteOne({ user: userId, plant: plantId });
      return res.status(200).json({
        message: "Plant removed successfully as it was marked dead.",
        success: true,
      });
    }

    let record = await GrowthModel.findOne({ user: userId, plant: plantId });

    if (record) {
      if (increased !== undefined) {
        record.increased = (record.increased || 0) + 1;
      }
      if (decreased !== undefined) {
        record.decreased = (record.decreased || 0) + 1;
      }
      await record.save();
      return res.status(200).json({
        message: "Plant growth updated successfully.",
        success: true,
      });
    } else {
      let newRecord = new GrowthModel({
        user: userId,
        plant: plantId,
        increased: increased !== undefined ? 1 : 0,
        decreased: decreased !== undefined ? 1 : 0,
      });
      await newRecord.save();
      return res.status(200).json({
        message: "Plant growth added successfully.",
        success: true,
      });
    }
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};


const getPlantGrowth = async (req, res) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const pageNumber = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * pageSize;

    // Get the total number of records for this user
    const totalRecords = await GrowthModel.countDocuments({ user: userId });

    // If no records exist, return early with pagination metadata.
    if (totalRecords === 0) {
      return res.status(200).json({
        plants: [],
        success: true,
        totalRecords,
        totalPages: 0,
        currentPage: pageNumber,
      });
    }

    // Retrieve paginated growth records for the user and populate the plant field.
    const records = await GrowthModel.find({ user: userId })
      .populate("plant")
      .skip(skip)
      .limit(pageSize);

    // Process the records to calculate growth status for each plant.
    const growth = records
      .filter(record => record.plant)
      .map(record => {
        let status;
        if ((record.increased || 0) > (record.decreased || 0)) {
          status = "Increasing";
        } else if ((record.decreased || 0) > (record.increased || 0)) {
          status = "Decreasing";
        } else {
          status = "Stable";
        }
    
        return {
          plantId: record.plant.id,
          plant: record.plant.name,
          type: record.plant.type,
          status,
        };
      });
    
    // Calculate the total number of pages.
    const totalPages = Math.ceil(totalRecords / pageSize);

    return res.status(200).json({
      plants: growth,
      totalRecords,
      totalPages,
      currentPage: pageNumber,
      success: true,
    });
    
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message,
    });
  }
};


module.exports = {
  plantGrowth,
  getPlantGrowth,
};
