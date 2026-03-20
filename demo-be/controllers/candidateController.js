const Candidate = require("../models/Candidate");
const Question = require("../models/Question");
const Submission = require("../models/Submission");
const MockTest = require("../models/mockTestModel");


/* ================= DASHBOARD ================= */

exports.dashboard = async (req, res) => {

              try {

                            const solved = await Submission.countDocuments({ status: "accepted" });

                            const mockTests = await MockTest.countDocuments({ status: "completed" });

                            const latestMock = await MockTest.findOne({ status: "completed" })
                                          .sort({ createdAt: -1 });

                            res.json({
                                          success: true,
                                          solved,
                                          mockTests,
                                          avgScore: latestMock ? latestMock.score : 0,
                                          correct: latestMock ? latestMock.correct : 0,
                                          wrong: latestMock ? latestMock.wrong : 0,
                                          streak: 3
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Dashboard error"
                            });

              }

};


/* ================= PROFILE ================= */

exports.getProfile = async (req, res) => {

              try {

                            let candidate = await Candidate.findOne();

                            // agar profile nahi hai to create karo
                            if (!candidate) {

                                          candidate = await Candidate.create({
                                                        name: "",
                                                        email: "",
                                                        phone: "",
                                                        skills: "",
                                                        bio: ""
                                          });

                            }

                            res.json({
                                          success: true,
                                          data: candidate
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Profile error"
                            });

              }

};


/* ================= UPDATE PROFILE ================= */

exports.updateProfile = async (req, res) => {

              try {

                            const { name, email, phone, skills, bio } = req.body;

                            const candidate = await Candidate.findOneAndUpdate(
                                          {}, // first record update
                                          { name, email, phone, skills, bio },
                                          { new: true, upsert: true }
                            );

                            res.json({
                                          success: true,
                                          message: "Profile updated",
                                          data: candidate
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Update error"
                            });

              }

};


/* ================= GET QUESTIONS ================= */

exports.getQuestions = async (req, res) => {

              try {

                            const questions = await Question.aggregate([
                                          { $sample: { size: 25 } }
                            ]);

                            res.json({
                                          success: true,
                                          data: questions
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Question fetch error"
                            });

              }

};


/* ================= SUBMIT ANSWER ================= */

exports.submitAnswer = async (req, res) => {

              try {

                            const { questionId, answer } = req.body;

                            const question = await Question.findById(questionId);

                            if (!question) {

                                          return res.json({
                                                        success: false,
                                                        message: "Question not found"
                                          });

                            }

                            const status =
                                          answer === question.correctAnswer ? "accepted" : "wrong";

                            const submission = new Submission({
                                          questionId,
                                          answer,
                                          status
                            });

                            await submission.save();

                            res.json({
                                          success: true,
                                          message: "Answer submitted",
                                          data: submission
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Submit error"
                            });

              }

};


/* ================= START MOCK ================ */
exports.startMock = async (req, res) => {

              try {

                            const questions = await Question.aggregate([
                                          { $sample: { size: 25 } }
                            ]);

                            const mock = new MockTest({

                                          score: 0,
                                          correct: 0,
                                          wrong: 0,
                                          total: 0,
                                          percentage: 0,

                                          duration: 25,            // 25 minutes
                                          startTime: new Date(),   // timer start

                                          status: "started",

                                          questions: questions.map(q => q._id)

                            });

                            await mock.save();

                            res.json({
                                          success: true,
                                          data: {
                                                        mockId: mock._id,
                                                        questions
                                          }
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Mock start error"
                            });

              }

};


/* ================= SUBMIT MOCK ================= */

exports.submitMock = async (req, res) => {

              try {

                            const { id, answers } = req.body;

                            const mock = await MockTest.findById(id);

                            if (!mock) {

                                          return res.json({
                                                        success: false,
                                                        message: "Mock test not found"
                                          });

                            }

                            const questions = await Question.find({
                                          _id: { $in: mock.questions }
                            });

                            let correct = 0;
                            let wrong = 0;

                            questions.forEach(q => {

                                          const qid = q._id.toString();

                                          const userAnswer = answers[qid];

                                          if (userAnswer) {

                                                        if (userAnswer === q.correctAnswer) {
                                                                      correct++;
                                                        } else {
                                                                      wrong++;
                                                        }

                                          }

                            });

                            const total = questions.length;

                            const score = correct * 4;

                            const percentage =
                                          total > 0 ? ((correct / total) * 100).toFixed(2) : 0;


                            mock.score = score;
                            mock.correct = correct;
                            mock.wrong = wrong;
                            mock.total = total;
                            mock.percentage = percentage;
                            mock.status = "completed";

                            await mock.save();


                            res.json({
                                          success: true,
                                          result: {
                                                        total,
                                                        correct,
                                                        wrong,
                                                        score,
                                                        percentage
                                          }
                            });

              } catch (err) {

                            console.log(err);

                            res.status(500).json({
                                          success: false,
                                          message: "Mock submit error"
                            });

              }

};


/* ================= MOCK RESULT ================= */

exports.getMockResult = async (req, res) => {

              try {

                            const results = await MockTest.find({ status: "completed" })
                                          .sort({ createdAt: -1 });

                            res.json({
                                          success: true,
                                          data: results
                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Result error"
                            });

              }

};


/* ================= PERFORMANCE ================= */

exports.getPerformance = async (req, res) => {

              try {

                            const solved = await Submission.countDocuments({ status: "accepted" });

                            const mockTests = await MockTest.countDocuments({ status: "completed" });

                            const latestMock = await MockTest.findOne({ status: "completed" })
                                          .sort({ createdAt: -1 });

                            res.json({

                                          success: true,
                                          solved,
                                          mockTests,
                                          avgScore: latestMock ? latestMock.score : 0,
                                          correct: latestMock ? latestMock.correct : 0,
                                          wrong: latestMock ? latestMock.wrong : 0,
                                          streak: 4

                            });

              } catch (err) {

                            res.status(500).json({
                                          success: false,
                                          message: "Performance error"
                            });

              }

};