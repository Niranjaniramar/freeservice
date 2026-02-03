const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  type: String,
  name: String,
  description: String,
  address: String,
  phone: String,
  latitude: Number,
  longitude: Number,
  verified: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Service", serviceSchema);
