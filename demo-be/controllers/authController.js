const User = require("../models/story_tbl");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "mysecretkey123";

/* ================= REGISTER ================= */
exports.register = async (req, res) => {
              try {

                            const { name, email, password, role } = req.body;

                            if (!name || !email || !password || !role) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "All fields are required",
                                          });
                            }

                            const existingUser = await User.findOne({ email });

                            if (existingUser) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Email already exists",
                                          });
                            }

                            const hashedPassword = await bcrypt.hash(password, 10);

                            const newUser = await User.create({
                                          name,
                                          email,
                                          password: hashedPassword,
                                          role,
                            });

                            const token = jwt.sign(
                                          { id: newUser._id, role: newUser.role },
                                          JWT_SECRET,
                                          { expiresIn: "1d" }
                            );

                            res.status(201).json({
                                          success: true,
                                          message: "User registered successfully",
                                          token,
                                          user: {
                                                        name: newUser.name,
                                                        email: newUser.email,
                                                        role: newUser.role,
                                          },
                            });

              } catch (error) {

                            console.log("REGISTER ERROR:", error);

                            res.status(500).json({
                                          success: false,
                                          message: "Server Error",
                            });

              }
};


/* ================= LOGIN ================= */

exports.login = async (req, res) => {

              try {

                            const { email, password } = req.body;

                            if (!email || !password) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Email and password required",
                                          });
                            }

                            const user = await User.findOne({ email });

                            if (!user) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Invalid email or password",
                                          });
                            }

                            const isMatch = await bcrypt.compare(password, user.password);

                            if (!isMatch) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Invalid email or password",
                                          });
                            }

                            const token = jwt.sign(
                                          { id: user._id, role: user.role },
                                          JWT_SECRET,
                                          { expiresIn: "1d" }
                            );

                            res.json({
                                          success: true,
                                          message: "Login successful",
                                          token,
                                          user: {
                                                        name: user.name,
                                                        email: user.email,
                                                        role: user.role,
                                          },
                            });

              } catch (error) {

                            console.log("LOGIN ERROR:", error);

                            res.status(500).json({
                                          success: false,
                                          message: "Server Error",
                            });

              }

};


/* ================= FORGOT PASSWORD ================= */

exports.forgotPassword = async (req, res) => {

              try {

                            const { email } = req.body;

                            const user = await User.findOne({ email });

                            if (!user) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "User not found",
                                          });
                            }

                            res.json({
                                          success: true,
                                          message: "OTP sent to email (Demo OTP: 123456)",
                                          otp: "123456"
                            });

              } catch (error) {

                            res.status(500).json({
                                          success: false,
                                          message: "Server Error",
                            });

              }

};


/* ================= RESET PASSWORD ================= */

exports.resetPassword = async (req, res) => {

              try {

                            const { email, password } = req.body;

                            const user = await User.findOne({ email });

                            if (!user) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "User not found",
                                          });
                            }

                            const hashedPassword = await bcrypt.hash(password, 10);

                            user.password = hashedPassword;

                            await user.save();

                            res.json({
                                          success: true,
                                          message: "Password updated successfully",
                            });

              } catch (error) {

                            console.log("RESET PASSWORD ERROR:", error);

                            res.status(500).json({
                                          success: false,
                                          message: "Server Error",
                            });

              }

};


/* ================= LOGOUT ================= */

exports.logout = async (req, res) => {

              res.json({
                            success: true,
                            message: "Logout successful",
              });

};