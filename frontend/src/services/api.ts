import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ================= TOKEN ================= */

api.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;

});


api.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response?.status === 401) {

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/login";

    }

    return Promise.reject(error);
  }
);


/* ================= AUTH ================= */

export const authAPI = {

  register: (data) =>
    api.post("/users/register", data),

  login: (data) =>
    api.post("/users/login", data),

  forgotPassword: (data) =>
    api.post("/users/forgot", data),

  sendOtp: (data) =>
    api.post("/users/send-otp", data),

  verifyOtp: (data) =>
    api.post("/users/verify-otp", data),

  resetPassword: (token, data) =>
    api.post(`/users/reset/${token}`, data),

};


/* ================= ADMIN ================= */

export const adminAPI = {

  getDashboard: () =>
    api.get("/api/admin/dashboard"),

  getCompanies: () =>
    api.get("/api/admin/companies"),

  getPendingCompanies: () =>
    api.get("/api/admin/companies/pending"),

  approveCompany: (id) =>
    api.put(`/api/admin/company/approve/${id}`),

  rejectCompany: (id) =>
    api.put(`/api/admin/company/reject/${id}`),

  blockCompany: (id) =>
    api.put(`/api/admin/company/block/${id}`),

  createQuestion: (data) =>
    api.post("/api/admin/question", data),

  getQuestions: () =>
    api.get("/api/admin/questions"),

  updateQuestion: (id, data) =>
    api.put(`/api/admin/question/${id}`, data),

  deleteQuestion: (id) =>
    api.delete(`/api/admin/question/${id}`),

  createPlan: (data) =>
    api.post("/api/admin/plan", data),

  getPlans: () =>
    api.get("/api/admin/plans"),

  getPayments: () =>
    api.get("/api/admin/payments"),

};


/* ================= COMPANY ================= */

export const companyAPI = {

  /* DASHBOARD */

  getDashboard: () =>
    api.get("/api/company/dashboard"),


  /* PROFILE */

  getProfile: () =>
    api.get("/api/company/profile"),

  updateProfile: (data) =>
    api.put("/api/company/profile", data),


  /* INTERVIEWERS */

  createInterviewer: (data) =>
    api.post("/api/company/interviewer", data),

  getInterviewers: () =>
    api.get("/api/company/interviewers"),

  deleteInterviewer: (id) =>
    api.delete(`/api/company/interviewer/${id}`),


  /* JOBS */

  createJob: (data) =>
    api.post("/api/company/job", data),

  getJobs: () =>
    api.get("/api/company/jobs"),


  /* ================= INTERVIEWS ================= */

  createInterview: (data) =>
    api.post("/api/company/interview", data),

  getInterviews: () =>
    api.get("/api/company/interviews"),

  updateInterview: (id, data) =>
    api.put(`/api/company/interview/${id}`, data),

  deleteInterview: (id) =>
    api.delete(`/api/company/interview/${id}`),

  addFeedback: (id, data) =>
    api.post(`/api/company/interview/${id}/feedback`, data),


  /* ================= TEST ================= */

  createTest: (data) =>
    api.post("/api/company/test", data),

  addTestQuestion: (id, data) =>
    api.post(`/api/company/test/${id}/question`, data),

  assignTest: (id, data) =>
    api.post(`/api/company/test/${id}/assign`, data),


  /* ================= RESULTS ================= */

  getCandidateResult: (id) =>
    api.get(`/api/company/candidate/${id}/result`),

};


/* ================= CANDIDATE ================= */

export const candidateAPI = {

  getDashboard: () =>
    api.get("/api/candidate/dashboard"),

  getProfile: () =>
    api.get("/api/candidate/profile"),

  updateProfile: (data) =>
    api.put("/api/candidate/profile", data),

  uploadResume: (data) =>
    api.post("/api/candidate/resume", data),

  getQuestions: () =>
    api.get("/api/candidate/questions"),

  submitAnswer: (data) =>
    api.post("/api/candidate/submit", data),

  getResult: (id) =>
    api.get(`/api/candidate/result/${id}`),

  startMock: () =>
    api.post("/api/candidate/mock/start"),

  submitMock: (data) =>
    api.post("/api/candidate/mock/submit", data),

  getMockResult: () =>
    api.get("/api/candidate/mock/result"),

  getPerformance: () =>
    api.get("/api/candidate/performance"),

};


/* ================= CODE ================= */

export const codeAPI = {

  run: (data) =>
    api.post("/api/code/run", data),

  compile: (data) =>
    api.post("/api/code/compile", data),

  testcase: (data) =>
    api.post("/api/code/testcase", data),

};


/* ================= NOTIFICATION ================= */

export const notificationAPI = {

  send: (data) =>
    api.post("/api/notification/send", data),

  getAll: () =>
    api.get("/api/notification"),

};


export default api;