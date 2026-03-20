const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

/* DASHBOARD */
router.get("/dashboard", adminController.dashboard);

/* COMPANIES */
router.get("/companies", adminController.getCompanies);
router.put("/company/approve/:id", adminController.approveCompany);
router.put("/company/reject/:id", adminController.rejectCompany);
router.delete("/company/:id", adminController.deleteCompany);

/* PAYMENTS */
router.get("/payments", adminController.getPayments);
router.post("/payment", adminController.createPayment);

/* PROBLEMS */
router.get("/problems", adminController.getProblems);
router.post("/problem", adminController.createProblem);

/* REPORTS */
router.get("/reports", adminController.getReports);

/* SUBSCRIPTIONS */
router.get("/plans", adminController.getPlans);
router.post("/plan", adminController.createPlan);
router.put("/plan/:id", adminController.updatePlan);
router.delete("/plan/:id", adminController.deletePlan);
/* QUESTIONS */
router.get("/questions", adminController.getProblems);

router.post("/question", adminController.createProblem);

router.put("/question/:id", adminController.updateProblem);

router.delete("/question/:id", adminController.deleteProblem);


module.exports = router;