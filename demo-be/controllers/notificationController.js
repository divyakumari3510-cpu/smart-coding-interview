/* ================= SEND NOTIFICATION ================= */
exports.sendNotification = async (req, res) => {

              const { message } = req.body;

              const notification = {
                            message,
                            createdAt: new Date()
              };

              // realtime emit
              if (global.io) {
                            global.io.emit("new-notification", notification);
              }

              res.json({
                            success: true,
                            message: "Notification sent successfully"
              });

};


/* ================= VIEW NOTIFICATIONS ================= */
exports.viewNotifications = async (req, res) => {

              res.json({
                            success: true,
                            notifications: [
                                          { message: "Interview scheduled" },
                                          { message: "Test assigned" }
                            ]
              });

};