const {
    getStudentProfile,
    getStudentAttendance,
    getStudentMarks,
    getStudentAssignments,
    getStudentTimetable,
    getStudentDashboard
} = require("../models/studentModel");

const {
    generateAIResponse
} = require("../services/aiService");

async function chat(req, res) {

    try {

        const userId = req.user.id;

        const { message } = req.body;

        if (!message || !message.trim()) {

            return res.status(400).json({
                message: "Message is required."
            });

        }

        const profile = await getStudentProfile(userId);

        const attendance = await getStudentAttendance(userId);

        const marks = await getStudentMarks(userId);

        const assignments = await getStudentAssignments(userId);

        const timetable = await getStudentTimetable(userId);

        const dashboard = await getStudentDashboard(userId);

        const studentData = {
            profile,
            dashboard,
            attendance,
            marks,
            assignments,
            timetable
        };

        const reply = generateAIResponse(
            message,
            studentData
        );

        res.status(200).json({
            reply
        });

    } catch (error) {

    console.error("========== AI CHAT ERROR ==========");
    console.error(error);
    console.error("===================================");

    res.status(500).json({
        message: error.message
    });

}

}

module.exports = {
    chat
};