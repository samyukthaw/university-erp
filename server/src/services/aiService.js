function generateAIResponse(question, studentData) {

    const message = question.toLowerCase();

    const {
        profile,
        dashboard,
        attendance,
        marks,
        assignments,
        timetable
    } = studentData;


    // CGPA
    if (
        message.includes("cgpa") ||
        message.includes("gpa")
    ) {

        return `Your current CGPA is ${dashboard.cgpa}.`;

    }


    // OVERALL ATTENDANCE
    if (
        message.includes("overall attendance") ||
        message.includes("my attendance")
    ) {

        return `Your overall attendance is ${dashboard.attendance_percentage}%.`;

    }


    // SUBJECT ATTENDANCE
    if (message.includes("attendance")) {

        if (!attendance || attendance.length === 0) {

            return "I couldn't find your attendance records.";

        }

        const subjectAttendance = {};

        attendance.forEach((record) => {

            if (!subjectAttendance[record.subject_name]) {

                subjectAttendance[record.subject_name] = {
                    present: 0,
                    total: 0
                };

            }

            subjectAttendance[record.subject_name].total++;

            if (record.status === "present") {

                subjectAttendance[
                    record.subject_name
                ].present++;

            }

        });

        let response = "Here is your attendance:\n\n";

        Object.entries(subjectAttendance).forEach(
            ([subject, data]) => {

                const percentage = (
                    data.present / data.total
                ) * 100;

                response += `${subject}: ${percentage.toFixed(1)}%\n`;

            }
        );

        return response;

    }


    // MARKS
    if (
        message.includes("marks") ||
        message.includes("grade") ||
        message.includes("result")
    ) {

        if (!marks || marks.length === 0) {

            return "No published marks are available yet.";

        }

        let response = "Here are your published marks:\n\n";

        marks.forEach((mark) => {

            const total =
                Number(mark.internal_marks) +
                Number(mark.external_marks);

            response +=
                `${mark.subject_name}: ` +
                `${total} marks, Grade ${mark.grade}\n`;

        });

        return response;

    }


    // ASSIGNMENTS
    if (
        message.includes("assignment") ||
        message.includes("assignment due")
    ) {

        if (!assignments || assignments.length === 0) {

            return "You don't have any assignments right now.";

        }

        let response =
            `You have ${assignments.length} assignment(s):\n\n`;

        assignments.forEach((assignment) => {

            response +=
                `${assignment.title} ` +
                `(${assignment.subject_name})\n`;

        });

        return response;

    }


    // TIMETABLE
    if (
        message.includes("timetable") ||
        message.includes("class") ||
        message.includes("schedule")
    ) {

        if (!timetable || timetable.length === 0) {

            return "I couldn't find your timetable.";

        }

        let response = "Here is your timetable:\n\n";

        timetable.forEach((item) => {

            response +=
                `${item.day}: ${item.subject_name} ` +
                `(${item.start_time} - ${item.end_time})\n`;

        });

        return response;

    }


    // PROFILE
    if (
        message.includes("profile") ||
        message.includes("roll number") ||
        message.includes("department")
    ) {

        return `
Name: ${profile.name}
Roll Number: ${profile.roll_number}
Department: ${profile.department}
Semester: ${profile.semester}
        `.trim();

    }


    // DEFAULT RESPONSE
    return `
I can help you with:

• CGPA
• Attendance
• Marks
• Assignments
• Timetable
• Profile information

Try asking something like:

"What is my CGPA?"
"Show my attendance"
"What are my marks?"
"What assignments do I have?"
"Show my timetable"
    `.trim();

}

module.exports = {
    generateAIResponse
};