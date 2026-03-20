const User = require("../models/User");
const Payment = require("../models/Payment");
const Plan = require("../models/Plan");
const Question = require("../models/Question");


/* ================= DASHBOARD ================= */

exports.dashboard = async (req, res) => {

  try {

    const users = await User.countDocuments();

    const companies = await User.countDocuments({ role: "company" });

    const approvedCompanies = await User.countDocuments({
      role: "company",
      status: "approved"
    });

    const pendingCompanies = await User.countDocuments({
      role: "company",
      status: "pending"
    });

    const problems = await Question.countDocuments();

    const revenueData = await Payment.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    const revenue = revenueData.length ? revenueData[0].total : 0;

    res.json({
      success: true,
      users,
      companies,
      approvedCompanies,
      pendingCompanies,
      problems,
      revenue
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};



/* ================= GET COMPANIES ================= */

exports.getCompanies = async (req, res) => {

  try {

    const companies = await User.find({ role: "company" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      companies
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};



/* ================= APPROVE COMPANY ================= */

exports.approveCompany = async (req, res) => {

  try {

    const { id } = req.params;

    await User.findByIdAndUpdate(id, { status: "approved" });

    res.json({
      success: true,
      message: "Company Approved"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error approving company"
    });

  }

};



/* ================= REJECT COMPANY ================= */

exports.rejectCompany = async (req, res) => {

  try {

    const { id } = req.params;

    await User.findByIdAndUpdate(id, { status: "rejected" });

    res.json({
      success: true,
      message: "Company Rejected"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error rejecting company"
    });

  }

};



/* ================= DELETE COMPANY ================= */

exports.deleteCompany = async (req, res) => {

  try {

    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Company Deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Delete failed"
    });

  }

};



/* ================= GET PAYMENTS ================= */

exports.getPayments = async (req, res) => {

  try {

    const payments = await Payment.find()
      .populate("company", "name email")
      .populate("plan", "name")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      payments
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};



/* ================= CREATE PAYMENT ================= */

exports.createPayment = async (req, res) => {

  try {

    const { company, plan, amount } = req.body;

    if (!company || !amount) {

      return res.status(400).json({
        success: false,
        message: "Company and amount required"
      });

    }

    const payment = new Payment({
      company,
      plan,
      amount,
      status: "Paid"
    });

    await payment.save();

    res.json({
      success: true,
      payment
    });

  } catch (error) {

    console.log("PAYMENT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Payment Failed"
    });

  }

};



/* ================= GET QUESTIONS ================= */

exports.getProblems = async (req, res) => {

  try {

    const questions = await Question.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      questions
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};



/* ================= CREATE QUESTION ================= */

exports.createProblem = async (req, res) => {

  try {

    const { title, description, difficulty, category, testCases } = req.body;

    const question = new Question({
      title,
      description,
      difficulty,
      category,
      testCases
    });

    await question.save();

    res.json({
      success: true,
      message: "Problem Created",
      question
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Create Failed"
    });

  }

};



/* ================= UPDATE QUESTION ================= */

exports.updateProblem = async (req, res) => {

  try {

    const { id } = req.params;

    const updated = await Question.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      question: updated
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Update Failed"
    });

  }

};



/* ================= DELETE QUESTION ================= */

exports.deleteProblem = async (req, res) => {

  try {

    const { id } = req.params;

    await Question.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Question Deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Delete Failed"
    });

  }

};



/* ================= REPORTS ================= */

exports.getReports = async (req, res) => {

  res.json({
    success: true,
    reports: []
  });

};



/* ================= GET PLANS ================= */

exports.getPlans = async (req, res) => {

  try {

    const plans = await Plan.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      plans
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};



/* ================= CREATE PLAN ================= */

exports.createPlan = async (req, res) => {

  try {

    const { name, price, features, popular } = req.body;

    const plan = new Plan({
      name,
      price,
      features,
      popular
    });

    await plan.save();

    res.json({
      success: true,
      plan
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Create Plan Failed"
    });

  }

};



/* ================= UPDATE PLAN ================= */

exports.updatePlan = async (req, res) => {

  try {

    const { id } = req.params;

    const updatedPlan = await Plan.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      plan: updatedPlan
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Update Failed"
    });

  }

};



/* ================= DELETE PLAN ================= */

exports.deletePlan = async (req, res) => {

  try {

    const { id } = req.params;

    await Plan.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Plan Deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Delete Plan Failed"
    });

  }

};