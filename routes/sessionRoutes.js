const express = require("express");

const router = express.Router();

const {
    createSession,
    getSession,
    updateSessionStatus,
    saveAnswer,
} = require("../controllers/sessionController");

router.post("/create", createSession);

router.get("/:sessionId", getSession);

router.patch("/:sessionId/status", updateSessionStatus);

router.post("/:sessionId/answer", saveAnswer);

module.exports = router;