const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const notificationSchema = new Schema({
  userId: {
    type: String
  },
  type: {
    type: String
  },
  content:{
    type: String
  },
  status: { 
    type: String, 
    default: "unread" 
  },
  timestamp: { 
    type: Date, 
    default: Date.now 
  },
});

module.exports = mongoose.model("Notification", notificationSchema);
