import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Chatbot from "./Chatbot";
import styles from "../styles/StudentLayout.module.css";

function StudentLayout({ studentName, children }) {

    return (

        <div className={styles.layout}>

            <Sidebar />

            <main className={styles.mainContent}>

                <Navbar
                    studentName={studentName}
                />

                {children}

            </main>

            <Chatbot />

        </div>

    );

}

export default StudentLayout;