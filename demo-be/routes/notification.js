var express = require("express");
var router = express.Router();

const notificationController = require("../controllers/notificationController");

/* Send Notification */
router.post("/send", notificationController.sendNotification);

/* View Notifications */
router.get("/", notificationController.viewNotifications);

module.exports = router;