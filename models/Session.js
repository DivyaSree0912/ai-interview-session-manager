const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
    {
        sessionId: {
            type: String,
            required: true,
            unique: true,
        },

        userId: {
            type: String,
            required: true,
        },

        status: {
            type: String,
            enum: [
                "CREATED",
                "IN_PROGRESS",
                "PAUSED",
                "COMPLETED",
                "FAILED",
                "EXPIRED",
            ],
            default: "CREATED",
        },

        currentQuestion: {
            type: Number,
            default: 0,
        },

        totalQuestions: {
            type: Number,
            default: 10,
        },

        answers: [
            {
                question: String,
                response: String,
            },
        ],

        reconnectCount: {
            type: Number,
            default: 0,
        },

        startedAt: {
            type: Date,
        },

        endedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Session", sessionSchema);