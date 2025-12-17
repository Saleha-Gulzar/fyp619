const { required } = require('joi');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const partnerStoresSchema = new Schema({
  name: { 
    type: String, 
    required: true 
},
  location: { 
    type: String, 
    required: true 
},
  products: [{ 
    type: String 
}],
contact: { 
  type: String,
  required: true  
},
  createdAt: { 
    type: Date, 
    default: Date.now 
},
});  

const partnerStoresModel = mongoose.model("PartnerStores", partnerStoresSchema);
module.exports = partnerStoresModel;
