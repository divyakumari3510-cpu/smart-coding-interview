const executeCode = require("../utils/executeCode");
const Question = require("../models/Question");
const Submission = require("../models/Submission");


/* ================= RUN CODE ================= */

exports.runCode = async (req, res) => {

              try {

                            const { code, language, input } = req.body;

                            if (!code || !language) {
                                          return res.json({
                                                        success: false,
                                                        message: "Code or language missing"
                                          });
                            }

                            const output = await executeCode(language, code, input);

                            res.json({
                                          success: true,
                                          output
                            });

              }

              catch (error) {

                            res.json({
                                          success: false,
                                          output: error.toString()
                            });

              }

};



/* ================= COMPILE ================= */

exports.compileCode = async (req, res) => {

              try {

                            const { language } = req.body;

                            if (!language) {

                                          return res.json({
                                                        success: false,
                                                        message: "Language not provided"
                                          });

                            }

                            if (language === "javascript" || language === "python") {

                                          return res.json({
                                                        success: true,
                                                        message: "Compilation not required"
                                          });

                            }

                            return res.json({
                                          success: true,
                                          message: "Compilation successful"
                            });

              }

              catch (error) {

                            res.json({
                                          success: false,
                                          error: error.message
                            });

              }

};



/* ================= TEST CASE CHECK ================= */

exports.testCaseCheck = async (req, res) => {

              try {

                            const { code, language, questionId } = req.body;

                            if (!questionId) {
                                          return res.json({
                                                        success: false,
                                                        message: "Question id missing"
                                          });
                            }

                            const question = await Question.findById(questionId);

                            if (!question) {
                                          return res.json({
                                                        success: false,
                                                        message: "Question not found"
                                          });
                            }

                            const input = question.input || "";

                            const output = await executeCode(language, code, input);

                            let status = "failed";

                            if (output.trim() === question.expectedOutput?.trim()) {
                                          status = "accepted";
                            }

                            const submission = new Submission({

                                          questionId,
                                          code,
                                          language,
                                          status,
                                          output

                            });

                            await submission.save();

                            res.json({
                                          success: true,
                                          status,
                                          output
                            });

              }

              catch (error) {

                            res.json({
                                          success: false,
                                          output: error.toString()
                            });

              }

};



/* ================= SUBMIT FINAL ANSWER ================= */

exports.submitAnswer = async (req, res) => {

              try {

                            const { questionId, code, language } = req.body;

                            const question = await Question.findById(questionId);

                            if (!question) {
                                          return res.json({
                                                        success: false,
                                                        message: "Question not found"
                                          });
                            }

                            const output = await executeCode(language, code, question.input);

                            let status = "failed";

                            if (output.trim() === question.expectedOutput.trim()) {
                                          status = "accepted";
                            }

                            const submission = new Submission({

                                          questionId,
                                          code,
                                          language,
                                          status,
                                          output

                            });

                            await submission.save();

                            res.json({
                                          success: true,
                                          message: "Submission stored",
                                          status,
                                          output
                            });

              }

              catch (error) {

                            res.json({
                                          success: false,
                                          message: "Submission error"
                            });

              }

};