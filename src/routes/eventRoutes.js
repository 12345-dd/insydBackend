const express = require("express");
const router = express.Router();
const { createEvent, getNotifications } = require("../controllers/eventController");

router.post("/", createEvent);
router.get("/:userId", getNotifications);

module.exports = router;
