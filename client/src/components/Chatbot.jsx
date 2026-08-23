import { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import styles from "../styles/Chatbot.module.css";

function Chatbot() {

    const [isOpen, setIsOpen] = useState(false);

    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Hi! I'm your ERP Assistant. How can I help you?"
        }
    ]);

    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages, loading]);

    async function handleSend() {

        const trimmedMessage = message.trim();

        if (!trimmedMessage || loading) {
            return;
        }

        setMessages((previousMessages) => [
            ...previousMessages,
            {
                sender: "user",
                text: trimmedMessage
            }
        ]);

        setMessage("");
        setLoading(true);

        try {

            const token = localStorage.getItem("token");

            const response = await api.post(
                "/ai/chat",
                {
                    message: trimmedMessage
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    sender: "bot",
                    text: response.data.reply
                }
            ]);

        } catch (error) {

            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    sender: "bot",
                    text:
                        error.response?.data?.message ||
                        "Sorry, I couldn't process that. Please try again."
                }
            ]);

        } finally {

            setLoading(false);

        }

    }

    return (

        <>

            {!isOpen && (

                <button
                    className={styles.chatButton}
                    onClick={() => setIsOpen(true)}
                    aria-label="Open ERP Assistant"
                >
                    💬
                </button>

            )}

            {isOpen && (

                <div className={styles.chatWindow}>

                    <div className={styles.header}>

                        <div>

                            <h3>
                                ERP Assistant
                            </h3>

                            <span>
                                Your university assistant
                            </span>

                        </div>

                        <button
                            className={styles.closeButton}
                            onClick={() => setIsOpen(false)}
                        >
                            ×
                        </button>

                    </div>

                    <div className={styles.messages}>

                        {messages.map((item, index) => (

                            <div
                                key={index}
                                className={
                                    item.sender === "user"
                                        ? styles.userMessage
                                        : styles.botMessage
                                }
                            >
                                {item.text}
                            </div>

                        ))}

                        {loading && (

                            <div className={styles.botMessage}>
                                Thinking...
                            </div>

                        )}

                        <div ref={messagesEndRef} />

                    </div>

                    <div className={styles.inputArea}>

                        <input
                            type="text"
                            placeholder="Ask about attendance, marks..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {

                                if (e.key === "Enter") {
                                    handleSend();
                                }

                            }}
                            disabled={loading}
                        />

                        <button
                            onClick={handleSend}
                            disabled={loading || !message.trim()}
                            aria-label="Send message"
                        >
                            ➤
                        </button>

                    </div>

                </div>

            )}

        </>

    );

}

export default Chatbot;