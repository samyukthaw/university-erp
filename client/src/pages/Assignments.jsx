import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import styles from "../styles/Assignments.module.css";

function Assignments() {

    const [assignments, setAssignments] = useState([]);
    const [studentName, setStudentName] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchAssignments() {

            try {

                const token = localStorage.getItem("token");

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const response = await api.get(
                    "/student/assignments",
                    config
                );

                const profileResponse = await api.get(
                    "/student/profile",
                    config
                );

                console.log(response.data);
                console.log(profileResponse.data);

                setAssignments(response.data);
                setStudentName(profileResponse.data.name);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Failed to fetch assignments."
                );

            } finally {

                setLoading(false);

            }

        }

        fetchAssignments();

    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    function formatDueDate(date) {

    return new Date(date).toLocaleString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

}

    return (

        <div className={styles.layout}>

            <Sidebar />

            <main className={styles.mainContent}>

                <Navbar
                    studentName={studentName}
                />

                <h1 className={styles.heading}>
                    Assignments
                </h1>

                <div className={styles.assignmentContainer}>

                    {assignments.length > 0 ? (

                        assignments.map((assignment) => (

                            <div
                                className={styles.assignmentCard}
                                key={assignment.id}
                            >

                                <div>

                                    <h2>
                                        {assignment.title}
                                    </h2>

                                    <p>
                                        {assignment.description}
                                    </p>

                                    <span>
    Due: {formatDueDate(assignment.due_date)}
</span>
                                </div>

                                <div className={styles.status}>
                                    {assignment.status}
                                </div>

                            </div>

                        ))

                    ) : (

                        <p className={styles.empty}>
                            No assignments found.
                        </p>

                    )}

                </div>

            </main>

        </div>

    );

}

export default Assignments;