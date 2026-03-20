const express = require("express");
const router = express.Router();

const candidateController = require("../controllers/candidateController");


/* ================= DASHBOARD ================= */

router.get("/dashboard", candidateController.dashboard);


/* ================= PROFILE ================= */

router.get("/profile", candidateController.getProfile);

router.put("/profile", candidateController.updateProfile);


/* ================= QUESTIONS ================= */

router.get("/questions", candidateController.getQuestions);


/* ================= SUBMIT ANSWER ================= */

router.post("/submit", candidateController.submitAnswer);


/* ================= MOCK TEST ================= */

router.post("/mock/start", candidateController.startMock);

router.post("/mock/submit", candidateController.submitMock);

router.get("/mock/result", candidateController.getMockResult);


/* ================= PERFORMANCE ================= */

router.get("/performance", candidateController.getPerformance);


module.exports = router;