const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const eventSchema = new Schema({
  type: {
    type: String
  },
  sourceUserId: {
    type: String
  },
  targetUserId: {
    type: String
  },
  data: {
    type: Object
  },
  timestamp: { 
    type: Date, 
    default: Date.now 
  },
});

module.exports = mongoose.model("Event", eventSchema);
