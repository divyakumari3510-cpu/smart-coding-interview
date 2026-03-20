var express = require("express");
var router = express.Router();
const codeController = require("../controllers/codeController");

/* FRS 5.1 */
router.post("/run", codeController.runCode);

/* FRS 5.2 */
router.post("/compile", codeController.compileCode);

/* FRS 5.3 */
router.post("/testcase", codeController.testCaseCheck);

module.exports = router;
