const router = require("express").Router();
const company = require("../controllers/companyController");

/* ================= DASHBOARD ================= */

router.get("/dashboard", company.dashboard);


/* ================= PROFILE ================= */

router.get("/profile", company.viewProfile);
router.put("/profile", company.updateProfile);


/* ================= JOB ================= */

router.post("/job", company.createJob);
router.get("/jobs", company.viewJobs);


/* ================= INTERVIEWERS ================= */

router.post("/interviewer", company.addInterviewer);
router.get("/interviewers", company.viewInterviewers);
router.delete("/interviewer/:id", company.deleteInterviewer);


/* ================= INTERVIEWS ================= */

router.post("/interview", company.scheduleInterview);
router.get("/interviews", company.viewInterviews);
router.put("/interview/:id", company.updateInterview);
router.delete("/interview/:id", company.deleteInterview);
router.post("/interview/:id/feedback", company.interviewFeedback);


/* ================= TEST ================= */
// ================= TEST ================= //

// ✅ CREATE TEST
router.post("/test", company.createTest);

// ✅ ADD QUESTION
router.post("/test/:id/question", company.addTestQuestion);

// ✅ ASSIGN TEST (NEW ADD)
router.post("/test/:id/assign", company.assignTest);

// ✅ GET SINGLE TEST
router.get("/test/:id", company.getTestById);

// ✅ GET ALL TESTS
router.get("/tests", company.getAllTests);

// ✅ DELETE TEST
router.delete("/test/:id", company.deleteTest);






/* ================= RESULTS ================= */

router.post("/submit-test", company.submitTest);
router.get("/candidate/:id/result", company.viewCandidateResult);


module.exports = router;