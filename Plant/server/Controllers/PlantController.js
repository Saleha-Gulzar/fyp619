const PlantDatabase = require('../Models/PlantDatabase');
const UserModel = require('../Models/User');
const PlantModel = require('../Models/Plant');
const mongoose = require('mongoose');
const GrowthModel = require('../Models/Growth');
const { OpenAI } = require('openai');
const axios = require('axios'); 


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY 
});

const Diagnose = async (req, res) => {
  const { prompt } = req.body;
  console.log(prompt);
  
  try {
    const result = await axios.post(
      'https://api-inference.huggingface.co/models/gpt2',
      {
        inputs: `Plant care question: ${prompt}\nShort answer:`,
        parameters: {
          max_new_tokens: 80,
          temperature: 0.7
        }
      },
      { headers: { Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}` } }
    ); 

    // Extract and clean response
    const answer = result.data[0]?.generated_text || "No diagnosis available.";
    res.json({ result: answer.replace(/<\/?s>/g, '').trim() });

  } catch (err) {
    console.error(err);
    res.status(500).json({ result: 'Failed to analyze. Please try again.' });
  }
}

const getPlantDatabase = async (req, res) => {
    try {
        const { typeFilter } = req.params;
        const {search = '', page = 1, limit = 10} = req.query;
        const filter = {}
        if(typeFilter !== 'All') {
            filter.type = typeFilter;
        }

        if(search) {
            filter.name = { $regex: search, $options: 'i'} // 'i' makes it case-insensitive
        }
        const pageNumber = parseInt(page, 10) || 1;
        const pageSize = parseInt(limit, 10) || 10;
        const skip = (pageNumber - 1) * pageSize;

        const plants = await PlantDatabase.find(filter).skip(skip).limit(pageSize);

        const totalRecords = await PlantDatabase.countDocuments();
        return res.status(200).json({
            success: true,
            currentPage: pageNumber,
            totalPages: Math.ceil(totalRecords / pageSize),
            totalRecords,
            plants,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}

const addPlant = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await UserModel.findById(id);
        if(!user) {
            return res.status(404).json({
                message: 'user does not exist',
                success: false,
            })
        }
        const {name, type, age, soil, growthStage, wateringInterval, fertilizationInterval, lastWateredAt, lastFertilizedAt} = req.body;
        const waterDate = lastWateredAt ? new Date(lastWateredAt) : new Date();
        
        const newPlant = new PlantModel({
            user: id,
            name, 
            type,
            age, 
            soil,
            growthStage, 
            wateringInterval, 
            fertilizationInterval: fertilizationInterval || 0, 
            lastWateredAt: waterDate, 
            lastFertilizedAt: lastFertilizedAt || null,
        })
        await newPlant.save();
        const plantGrowth = new GrowthModel({
          user: id,
          plant: newPlant.id,
        })
        console.log(newPlant);
        
        await plantGrowth.save();
        return res.status(200).json({
            message: "Plant added successfully",
            success: true,
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}

const editPlant = async (req, res) => {
  try {
      const { id } = req.params;
      const plant = await PlantModel.findById(id);
      if(!plant) {
          return res.status(404).json({
              message: 'plant does not exist',
              success: false,
          })
      }
      const {soil, growthStage, wateringInterval, fertilizationInterval, lastWateredAt, lastFertilizedAt} = req.body;
      plant.soil = soil || plant.soil;
      plant.growthStage = growthStage || plant.growthStage;
      plant.wateringInterval = wateringInterval || plant.wateringInterval;
      plant.fertilizationInterval = fertilizationInterval || plant.fertilizationInterval;
      plant.lastWateredAt = lastWateredAt || plant.lastWateredAt;
      plant.lastFertilizedAt = lastFertilizedAt || plant.lastFertilizedAt;

      await plant.save();
      return res.status(200).json({
          message: "Plant updated successfully",
          success: true,
      })
  } catch (error) {
      return res.status(500).json({
          message: "Internal server error",
          success: false,
          error: error.message,
      })
  }
}

const suggestRecommendations = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({
          message: 'Invalid plant id format',
          success: false,
        });
      }
    
      try {
        const { id } = req.params;
        const plant = await PlantModel.findById(id);
    
        if (!plant) {
          return res.status(404).json({
            message: 'Plant does not exist',
            success: false,
          });
        }
    
        let recommendation = await PlantDatabase.findOne({
          name: plant.name,
          preferredSoil: plant.soil,
          "careInstructions.growthStage": plant.growthStage,
        });
    
        if (!recommendation) {
          recommendation = await PlantDatabase.findOne({
            name: plant.name,
            "careInstructions.growthStage": plant.growthStage,
          });
        }
    
        if (!recommendation) {
          return res.status(200).json({
            recommendations: [],
            success: true,
          });
        }
    
        const filteredCareInstructions = recommendation.careInstructions.filter(
          (instruction) => instruction.growthStage === plant.growthStage
        );
    
        const recommendationResponse = {
          name: recommendation.name,
          type: recommendation.type,
          characteristics: recommendation.characteristics,
          preferredSoil: recommendation.preferredSoil,
          careInstructions: filteredCareInstructions,
        };
    
        return res.status(200).json({
          recommendations: recommendationResponse,
          success: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}

function addDays(date, days) {
    return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
}



const getNextCareDates = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({
      message: 'Invalid user id format',
      success: false,
    });
  }

  try {
    const userId = req.params.id;
    const { search = '', page = 1, limit = 10 } = req.query;
    const pageNumber = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * pageSize;

    const query = { user: userId };
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const totalRecords = await PlantModel.countDocuments(query);
    const totalPages = Math.ceil(totalRecords / pageSize);

    if (totalRecords === 0) {
      return res.status(200).json({
        plants: [],
        totalPages,
        currentPage: pageNumber,
        totalRecords,
      });
    }

    const plants = await PlantModel.find(query).skip(skip).limit(pageSize);

    const plantsWithNextDates = await Promise.all(plants.map(async (plant) => {
      let recommendation = await PlantDatabase.findOne({
        name: plant.name,
        preferredSoil: plant.soil,
        "careInstructions.growthStage": plant.growthStage,
      });
      
      if (!recommendation) {
        recommendation = await PlantDatabase.findOne({
          name: plant.name,
          "careInstructions.growthStage": plant.growthStage,
        });
      }

      if (!recommendation) {
        recommendation = await PlantDatabase.findOne({
          name: plant.name,
        });
      }

      const baseWateringDate = plant.lastWateredAt ? new Date(plant.lastWateredAt) : new Date(plant.createdAt);
      const nextWateringDate = addDays(baseWateringDate, plant.wateringInterval);

      let nextFertilizationDate;
      if (plant.fertilizationInterval !== 0) {
        const baseFertilizationDate = plant.lastFertilizedAt ? new Date(plant.lastFertilizedAt) : new Date(plant.createdAt);
        nextFertilizationDate = addDays(baseFertilizationDate, plant.fertilizationInterval);
      }

      let nextPruningDate ;
      
      if (recommendation && recommendation.pruning) {
        const basePruningDate = new Date(plant.age);
        
        nextPruningDate = addDays(basePruningDate, recommendation.pruning);
      }

      return {
        plantId: plant._id,
        name: plant.name,
        type: plant.type,
        nextWateringDate,
        nextFertilizationDate,
        nextPruningDate,
      };
    }));

    return res.status(200).json({
      plants: plantsWithNextDates,
      totalPages,
      currentPage: pageNumber,
      totalRecords,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};


const plantFertilized = async (req, res) => {
  try {
    const { userId, plantId } = req.params;

    // Find the plant by plantId and userId
    const plant = await PlantModel.findOne({ _id: plantId, user: userId });

    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    // Update the lastFertilizedAt field to current date
    plant.lastFertilizedAt = new Date();

    // Save the updated plant
    await plant.save();

    return res.status(200).json({ message: "Plant fertilized successfully", plant });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

const plantWatered = async (req, res) => {
  try {
    const { userId, plantId } = req.params;

    // Find the plant by plantId and userId
    const plant = await PlantModel.findOne({ _id: plantId, user: userId });
console.log(plant);

    if (!plant) {
      return res.status(404).json({ message: "Plant not found" });
    }

    // Update the lastFertilizedAt field to current date
    plant.lastWateredAt = new Date();

    // Save the updated plant
    await plant.save();

    return res.status(200).json({ message: "Plant watered successfully", plant });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};


const getPlants = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ message: 'Invalid user id format', success: false });
  }

  try {
    const userId = req.params.id;
    const now = new Date();
    const { typeFilter = 'All', search = '', page = 1, limit = 10 } = req.query;

    // Build query filter
    const filter = { user: userId };
    if (typeFilter !== 'All') filter.type = typeFilter;
    if (search) filter.name = { $regex: search, $options: 'i' };

    // Pagination
    const pageNumber = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * pageSize;

    // Fetch plants
    const plants = await PlantModel.find(filter).skip(skip).limit(pageSize);

    // Prepare response
    const computedPlants = [];
    const needsWater = [];
    const needsFertilization = [];

    plants.forEach((plant) => {
      const obj = plant.toObject();

      // Calculate display age
      const ageDays = Math.floor((now - new Date(obj.age)) / (1000 * 60 * 60 * 24));
      obj.calculatedAge = ageDays < 30
        ? `${ageDays} day${ageDays !== 1 ? 's' : ''}`
        : `${Math.floor(ageDays / 30)} month${Math.floor(ageDays / 30) !== 1 ? 's' : ''}`;

      // Determine watering need
      const daysSinceWater = Math.floor((now - new Date(obj.lastWateredAt)) / (1000 * 60 * 60 * 24));
      if (daysSinceWater >= obj.wateringInterval) {
        needsWater.push({
          needsWater: true,
          _id: obj._id,
          user: obj.user,
          name: obj.name,
          type: obj.type,
          soil: obj.soil,
          growthStage: obj.growthStage,
        });
      }

      // Determine fertilization need
      const daysSinceFertilize = Math.floor((now - new Date(obj.lastFertilizedAt)) / (1000 * 60 * 60 * 24));
      if (daysSinceFertilize >= obj.fertilizationInterval) {
        needsFertilization.push({
          needsFertilization: true,
          _id: obj._id,
          user: obj.user,
          name: obj.name,
          type: obj.type,
          soil: obj.soil,
          growthStage: obj.growthStage,
        });
      }

    
      computedPlants.push(obj);
    });

    const [vegCount, flowerCount, fruitCount, totalRecords] = await Promise.all([
      PlantModel.countDocuments({ user: userId, type: 'Vegetable' }),
      PlantModel.countDocuments({ user: userId, type: 'Flower' }),
      PlantModel.countDocuments({ user: userId, type: 'Fruit' }),
      PlantModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalRecords / pageSize),
      totalRecords,
      data: computedPlants,
      counts: { total: totalRecords, vegetable: vegCount, flower: flowerCount, fruit: fruitCount },
      needs: {
        watering: needsWater,
        fertilization: needsFertilization,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error', success: false, error: error.message });
  }
};
const getPlantDetailFromPlantDatabse = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({
      message: 'Invalid user id format',
      success: false,
    });
  }

  try {
    const plantId = req.params.id;
    
    const plant = await PlantDatabase.findById(plantId);


    return res.status(200).json({
      success: true,
      plant,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
      success: false,
      error: error.message,
    });
  }
};


module.exports = {
    getPlantDatabase,
    addPlant,
    suggestRecommendations,
    getNextCareDates,
    getPlants,
    editPlant,
    getPlantDetailFromPlantDatabse,
    plantFertilized,
    plantWatered,
    Diagnose
}
