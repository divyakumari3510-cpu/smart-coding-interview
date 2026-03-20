const Company = require("../models/Company");
const Job = require("../models/Job");
const Interviewer = require("../models/Interviewer");
const Interview = require("../models/Interview");
const Test = require("../models/Test");
const Result = require("../models/Result");


/* ================= DASHBOARD ================= */

exports.dashboard = async (req, res) => {
              try {
                            const jobs = await Job.countDocuments();
                            const interviews = await Interview.countDocuments();
                            const tests = await Test.countDocuments();
                            const interviewers = await Interviewer.countDocuments();

                            res.json({
                                          success: true,
                                          data: { jobs, interviews, tests, interviewers }
                            });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


/* ================= PROFILE ================= */

exports.viewProfile = async (req, res) => {
              try {
                            let company = await Company.findOne();

                            if (!company) {
                                          company = await Company.create({
                                                        name: "",
                                                        email: "",
                                                        website: "",
                                                        location: "",
                                                        description: ""
                                          });
                            }

                            res.json({ success: true, data: company });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.updateProfile = async (req, res) => {
              try {
                            const company = await Company.findOneAndUpdate(
                                          {},
                                          req.body,
                                          { new: true, upsert: true }
                            );

                            res.json({ success: true, data: company });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


/* ================= JOB ================= */

exports.createJob = async (req, res) => {
              try {
                            const job = new Job(req.body);
                            await job.save();

                            res.json({ success: true, data: job });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.viewJobs = async (req, res) => {
              try {
                            const jobs = await Job.find().sort({ createdAt: -1 });

                            res.json({ success: true, data: jobs });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


/* ================= INTERVIEWERS ================= */

exports.addInterviewer = async (req, res) => {
              try {
                            const interviewer = new Interviewer(req.body);
                            await interviewer.save();

                            res.json({ success: true, data: interviewer });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.viewInterviewers = async (req, res) => {
              try {
                            const interviewers = await Interviewer.find();

                            res.json({ success: true, data: interviewers });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.deleteInterviewer = async (req, res) => {
              try {
                            await Interviewer.findByIdAndDelete(req.params.id);

                            res.json({ success: true, message: "Interviewer deleted" });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


/* ================= INTERVIEWS ================= */

exports.scheduleInterview = async (req, res) => {
              try {
                            const interview = new Interview(req.body);
                            await interview.save();

                            res.json({ success: true, data: interview });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.viewInterviews = async (req, res) => {
              try {
                            const interviews = await Interview.find().sort({ date: -1 });

                            res.json({ success: true, data: interviews });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.updateInterview = async (req, res) => {
              try {
                            const interview = await Interview.findByIdAndUpdate(
                                          req.params.id,
                                          req.body,
                                          { new: true }
                            );

                            if (!interview) {
                                          return res.status(404).json({ success: false, message: "Interview not found" });
                            }

                            res.json({ success: true, data: interview });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.deleteInterview = async (req, res) => {
              try {
                            const interview = await Interview.findByIdAndDelete(req.params.id);

                            if (!interview) {
                                          return res.status(404).json({ success: false, message: "Interview not found" });
                            }

                            res.json({ success: true, message: "Interview deleted" });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


/* ================= INTERVIEW FEEDBACK ================= */

exports.interviewFeedback = async (req, res) => {
              try {
                            const interview = await Interview.findByIdAndUpdate(
                                          req.params.id,
                                          {
                                                        feedback: req.body.feedback,
                                                        rating: req.body.rating
                                          },
                                          { new: true }
                            );

                            if (!interview) {
                                          return res.status(404).json({ success: false, message: "Interview not found" });
                            }

                            res.json({ success: true, data: interview });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


exports.createTest = async (req, res) => {
              try {

                            const { title, jobId } = req.body;

                            // validation
                            if (!title || !jobId) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Title and JobId are required"
                                          });
                            }

                            // check valid ObjectId
                            const mongoose = require("mongoose");
                            if (!mongoose.Types.ObjectId.isValid(jobId)) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Invalid Job ID"
                                          });
                            }

                            // check job exists
                            const job = await Job.findById(jobId);
                            if (!job) {
                                          return res.status(404).json({
                                                        success: false,
                                                        message: "Job not found"
                                          });
                            }

                            const test = new Test({
                                          title,
                                          jobId,
                                          questions: []
                            });

                            await test.save();

                            res.json({
                                          success: true,
                                          data: test
                            });

              } catch (err) {
                            res.status(500).json({ message: err.message });
              }
};


// ✅ ADD QUESTION
exports.addTestQuestion = async (req, res) => {
              try {
                            const { question, options, correctAnswer } = req.body;

                            if (!question || !options || !correctAnswer) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "Question, options and correctAnswer required"
                                          });
                            }

                            const test = await Test.findById(req.params.id);

                            if (!test) {
                                          return res.status(404).json({
                                                        success: false,
                                                        message: "Test not found"
                                          });
                            }

                            test.questions.push({
                                          question,
                                          options,
                                          correctAnswer
                            });

                            await test.save();

                            res.json({
                                          success: true,
                                          message: "Question added successfully",
                                          data: test
                            });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


// ✅ GET TEST
exports.getTestById = async (req, res) => {
              try {
                            const test = await Test.findById(req.params.id).populate("jobId");

                            if (!test) {
                                          return res.status(404).json({
                                                        success: false,
                                                        message: "Test not found"
                                          });
                            }

                            res.json({ success: true, data: test });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


// ✅ GET ALL TESTS
exports.getAllTests = async (req, res) => {
              try {
                            const tests = await Test.find().populate("jobId").sort({ createdAt: -1 });

                            res.json({ success: true, data: tests });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};


// ✅ DELETE TEST
exports.deleteTest = async (req, res) => {
              try {
                            const test = await Test.findByIdAndDelete(req.params.id);

                            if (!test) {
                                          return res.status(404).json({
                                                        success: false,
                                                        message: "Test not found"
                                          });
                            }

                            res.json({ success: true, message: "Test deleted successfully" });

              } catch (err) {
                            res.status(500).json({ success: false, message: err.message });
              }
};
// ✅ ASSIGN TEST
exports.assignTest = async (req, res) => {
              try {
                            const { id } = req.params; // testId
                            const { candidateId } = req.body;

                            if (!candidateId) {
                                          return res.status(400).json({
                                                        success: false,
                                                        message: "candidateId is required"
                                          });
                            }

                            const test = await Test.findById(id);

                            if (!test) {
                                          return res.status(404).json({
                                                        success: false,
                                                        message: "Test not found"
                                          });
                            }

                            // 👉 simple response (abhi DB logic nahi)
                            res.json({
                                          success: true,
                                          message: "Test assigned successfully",
                                          testId: id,
                                          candidateId
                            });

              } catch (err) {
                            res.status(500).json({
                                          success: false,
                                          message: err.message
                            });
              }
};


/* ================= RESULT ================= */
/* ================= RESULT ================= */

exports.submitTest = async (req, res) => {
              try {

                            const { candidateId, testId, answers, score } = req.body;

                            const result = new Result({
                                          candidateId,
                                          testId,
                                          answers,
                                          score
                            });

                            await result.save();

                            res.json({
                                          success: true,
                                          data: result
                            });

              } catch (err) {
                            res.status(500).json({ message: err.message });
              }
};


exports.viewCandidateResult = async (req, res) => {
              try {

                            const result = await Result.find({
                                          candidateId: req.params.id
                            });

                            res.json({
                                          success: true,
                                          data: result
                            });

              } catch (err) {
                            res.status(500).json({ message: err.message });
              }
};