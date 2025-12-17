// models/Resource.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const resourceSchema = new Schema({
  type: {
    type: String,
    enum: ['article', 'video', 'guide'],
    required: true,
  },
  title: { 
    type: String, 
    required: true
 },
  description: String,
  url: { 
    type: String, 
    required: true
 },
});

const resourcesModel = mongoose.model('Resources', resourceSchema);
module.exports = resourcesModel;
