const Session = require("../models/Session");
const { v4: uuidv4 } = require("uuid");

const createSession = async (req, res) => {
    try {
        const newSession = new Session({
            sessionId: uuidv4(),
            userId: "USER_001",
        });

        await newSession.save();

        res.status(201).json({
            success: true,
            message: "Session Created Successfully",
            session: newSession,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed To Create Session",
            error: error.message,
        });
    }
};

const getSession = async (req, res) => {
    try {
        const { sessionId } = req.params;

        const session = await Session.findOne({ sessionId });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Session Not Found",
            });
        }

        res.status(200).json({
            success: true,
            session,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed To Fetch Session",
            error: error.message,
        });
    }
};

const updateSessionStatus = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const { status } = req.body;

        const validStatuses = [
            "CREATED",
            "IN_PROGRESS",
            "PAUSED",
            "COMPLETED",
            "FAILED",
            "EXPIRED",
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Status",
            });
        }

        const session = await Session.findOne({ sessionId });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Session Not Found",
            });
        }

        session.status = status;

        if (status === "IN_PROGRESS" && !session.startedAt) {
            session.startedAt = new Date();
        }

        if (status === "COMPLETED") {
            session.endedAt = new Date();
        }

        if (status === "PAUSED") {
            session.reconnectCount += 1;
        }

        await session.save();

        res.status(200).json({
            success: true,
            message: "Session Status Updated",
            session,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed To Update Status",
            error: error.message,
        });
    }
};

const saveAnswer = async (req, res) => {
    try {
        const { sessionId } = req.params;

        const { question, response } = req.body;

        const session = await Session.findOne({ sessionId });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Session Not Found",
            });
        }

        if (session.status === "COMPLETED") {
            return res.status(400).json({
                success: false,
                message: "Cannot save answers to completed session",
            });
        }
        
        session.answers.push({
            question,
            response,
        });

        session.currentQuestion += 1;

        await session.save();

        res.status(200).json({
            success: true,
            message: "Answer Saved Successfully",
            session,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed To Save Answer",
            error: error.message,
        });
    }
};

module.exports = {
    createSession,
    getSession,
    updateSessionStatus,
    saveAnswer,
};