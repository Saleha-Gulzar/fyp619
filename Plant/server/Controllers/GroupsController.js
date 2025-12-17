const Group = require('../Models/Groups');

const createGroup = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, link, location, type, description } = req.body;
    const group = new Group({
      name,
      link,
      location,
      type,
      description,
      createdBy: id
    });
    await group.save();
    res.status(201).json({ success: true, group });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


const getCommonGroups = async (req, res) => {
  try {
    const groups = await Group.find()
      .sort({ members: -1 })    // sort by member count desc
      .limit(3)
      .lean();
    res.json({ success: true, groups });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getGroupsByLocation = async (req, res) => {
  try {
    const { location } = req.params;
    const groups = await Group.find({ location })
      .lean();
    res.json({ success: true, groups });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getLocations = async (req, res) => {
  try {
    const locations = await Group.distinct('location');
    res.json({ success: true, locations });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteGroup = async (req, res) => {
  try {
    const { id: groupId } = req.params;
    await Group.findByIdAndDelete(groupId);
    return res.json({ success: true });
  } catch (err) {
    console.error('deleteGroup error:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getCommonGroups,
  getGroupsByLocation,
  createGroup,
  getLocations,
  deleteGroup
}