const { get } = require('mongoose');
const UserModel = require('../Models/User');

const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await UserModel.findById(id);
        if(!user) {
            return res.status(404).json({
                message: 'user does not exist',
                success: false,
            })
        }
        const {name, email, location, soilType, climate, experience, sunlightAvailbility, preferredPlantType} = req.body;
        
        user.name = name || user.name;
        user.email = email || user.email;
        user.location = location || user.location;
        user.soilType = soilType || user.soilType;
        user.climate = climate || user.climate;
        user.experience = experience || user.experience;
        user.sunlightAvailbility = sunlightAvailbility || user.sunlightAvailbility;
        user.preferredPlantType = preferredPlantType || user.preferredPlantType;

        await user.save();
        return res.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email,
            location: user.location,
            soilType: user.soilType,
            climate: user.climate,
            experience: user.experience, 
            sunlightAvailbility: user.sunlightAvailbility,
            preferredPlantType: user.preferredPlantType,
            message: 'user profile updated',
            success: true,
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}

const getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await UserModel.findById(id);
        if(!user) {
            return res.status(404).json({
                message: 'user does not exist',
                success: false,
            })
        }
        console.log(user);
        
        return res.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email,
            location: user.location,
            soilType: user.soilType,
            climate: user.climate,
            experience: user.experience, 
            sunlightAvailbility: user.sunlightAvailbility,
            preferredPlantType: user.preferredPlantType,
            success: true,
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}

const getAllUsers = async (req, res) => {
    try {
      const users = await UserModel.find(
        { role: { $ne: 'Admin' } },
        { name: 1, email: 1, location: 1 }
      );
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
 const deleteUser = async (req, res) => {
    try {
      const { id } = req.params;
      const user = await UserModel.findById(id);
      if (!user || user.role === 'Admin') {
        return res.status(404).json({ error: 'User not found or protected' });
      }
      await UserModel.findByIdAndDelete(id);
      res.status(204).end();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
module.exports = {
    updateProfile,
    getUser,
    getAllUsers,
    deleteUser
}