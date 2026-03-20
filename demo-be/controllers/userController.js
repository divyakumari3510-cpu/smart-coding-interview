const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ================= REGISTER ================= */
exports.register = async (req, res) => {
              try {
                            const { name, email, password, role } = req.body;

                            const exist = await User.findOne({ email });
                            if (exist) {
                                          return res.json({
                                                        success: false,
                                                        message: "User already exists"
                                          });
                            }

                            const hash = await bcrypt.hash(password, 10);

                            const user = await User.create({
                                          name,
                                          email,
                                          password: hash,
                                          role
                            });

                            const token = jwt.sign(
                                          { id: user._id, role: user.role },
                                          "SECRET_KEY",
                                          { expiresIn: "1d" }
                            );

                            res.json({
                                          success: true,
                                          message: "Registered Successfully",
                                          token,
                                          user: {
                                                        id: user._id,
                                                        name: user.name,
                                                        email: user.email,
                                                        role: user.role
                                          }
                            });

              } catch (err) {
                            res.json({ success: false, message: "Server error" });
              }
};


/* ================= LOGIN ================= */
exports.login = async (req, res) => {
              try {
                            const { email, password } = req.body;

                            const user = await User.findOne({ email });

                            if (!user) {
                                          return res.json({
                                                        success: false,
                                                        message: "User not found"
                                          });
                            }

                            const match = await bcrypt.compare(password, user.password);

                            if (!match) {
                                          return res.json({
                                                        success: false,
                                                        message: "Wrong password"
                                          });
                            }

                            const token = jwt.sign(
                                          { id: user._id, role: user.role },
                                          "SECRET_KEY",
                                          { expiresIn: "1d" }
                            );

                            res.json({
                                          success: true,
                                          message: "Login Successful",
                                          token,
                                          user: {
                                                        id: user._id,
                                                        name: user.name,
                                                        email: user.email,
                                                        role: user.role
                                          }
                            });

              } catch (err) {
                            res.json({ success: false, message: "Server error" });
              }
};


/* ================= FORGOT PASSWORD ================= */
exports.forgotPassword = async (req, res) => {
              try {

                            const { email } = req.body;

                            const user = await User.findOne({ email });

                            if (!user) {
                                          return res.json({
                                                        success: false,
                                                        message: "User not found"
                                          });
                            }

                            res.json({
                                          success: true,
                                          message: "OTP generated",
                                          email: email,
                                          otp: "123456"
                            });

              } catch (err) {
                            res.json({ success: false, message: "Server error" });
              }
};


/* ================= VERIFY OTP ================= */
exports.verifyOtp = async (req, res) => {
              try {

                            const { otp } = req.body;

                            if (otp !== "123456") {
                                          return res.json({
                                                        success: false,
                                                        message: "Invalid OTP"
                                          });
                            }

                            res.json({
                                          success: true,
                                          message: "OTP verified"
                            });

              } catch (err) {
                            res.json({ success: false, message: "Server error" });
              }
};

exports.resetPassword = async (req, res) => {
              try {

                            const { email, password } = req.body;

                            const user = await User.findOne({ email });

                            if (!user) {
                                          return res.json({
                                                        success: false,
                                                        message: "User not found"
                                          });
                            }

                            // password hash
                            const hashedPassword = await bcrypt.hash(password, 10);

                            // update password
                            user.password = hashedPassword;

                            await user.save();

                            res.json({
                                          success: true,
                                          message: "Password reset successful"
                            });

              } catch (error) {
                            console.log(error);
                            res.json({
                                          success: false,
                                          message: "Server error"
                            });
              }
};
