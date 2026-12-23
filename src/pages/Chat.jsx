
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/chat.css";

function ChatBox() {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [activeChatId, setActiveChatId] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    // Vercel backend URL
    const API_URL = "https://backend-7w6qsag50-rose-16cd.vercel.app/";

    const suggestions = [
        "How to grow tomato plants?",
        "How to identify crop diseases?",
        "Which fertilizer is best for rice?",
        "How to improve soil fertility?"
    ];


    // =====================================
    // SEND MESSAGE TO GEMINI AI
    // =====================================

    const handleSend = async (text = message) => {

        const userMessage = text.trim();

        if (!userMessage || loading) return;

        const chatId = activeChatId ?? Date.now();

        const userChat = {
            id: Date.now(),
            sender: "user",
            text: userMessage
        };

        const updatedMessages = [...messages, userChat];

        setMessages(updatedMessages);
        setMessage("");
        setActiveChatId(chatId);
        setSidebarOpen(false);
        setLoading(true);

        // Save user message in conversation history

        setConversations((prev) => {

            const existingChat = prev.find(
                (chat) => chat.id === chatId
            );

            if (existingChat) {

                return prev.map((chat) =>
                    chat.id === chatId
                        ? {
                            ...chat,
                            messages: updatedMessages
                        }
                        : chat
                );

            }

            return [
                {
                    id: chatId,
                    title: userMessage,
                    messages: updatedMessages
                },
                ...prev
            ];

        });


        try {

            // Connect to deployed Python Gemini API

            const response = await fetch(
                `${API_URL}/api/chat`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        message: userMessage
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(
                    data.message || "Unable to get AI response"
                );

            }

            // Gemini response

            const aiChat = {
                id: Date.now() + 1,
                sender: "ai",
                text: data.answer
            };

            const finalMessages = [
                ...updatedMessages,
                aiChat
            ];

            // Update conversation history

            setConversations((prev) =>
                prev.map((chat) =>
                    chat.id === chatId
                        ? {
                            ...chat,
                            messages: finalMessages
                        }
                        : chat
                )
            );

            // Update current chat only if still active

            setMessages((current) =>
                activeChatId === chatId || activeChatId === null
                    ? finalMessages
                    : current
            );

        }

        catch (error) {

            console.error("Gemini API Error:", error);

            const errorChat = {
                id: Date.now() + 1,
                sender: "ai",
                text: error.message.includes("Failed to fetch")
                    ? "Unable to connect to AgriStack server. Please check your internet connection and try again."
                    : `Sorry, I couldn't generate a response. ${error.message}`
            };

            const finalMessages = [
                ...updatedMessages,
                errorChat
            ];

            setConversations((prev) =>
                prev.map((chat) =>
                    chat.id === chatId
                        ? {
                            ...chat,
                            messages: finalMessages
                        }
                        : chat
                )
            );

            setMessages((current) =>
                activeChatId === chatId || activeChatId === null
                    ? finalMessages
                    : current
            );

        }

        finally {

            setLoading(false);

        }

    };


    // =====================================
    // START NEW CONVERSATION
    // =====================================

    const handleNewChat = () => {

        setMessages([]);
        setMessage("");
        setActiveChatId(null);
        setSidebarOpen(false);

    };


    // =====================================
    // OPEN PREVIOUS CONVERSATION
    // =====================================

    const handleSelectChat = (chat) => {

        setMessages(chat.messages);
        setActiveChatId(chat.id);
        setSidebarOpen(false);

    };


    // =====================================
    // DELETE CONVERSATION
    // =====================================

    const handleDeleteChat = (id) => {

        setConversations((prev) =>
            prev.filter((chat) => chat.id !== id)
        );

        if (activeChatId === id) {

            setMessages([]);
            setActiveChatId(null);

        }

    };


    // =====================================
    // CLEAR CURRENT CONVERSATION
    // =====================================

    const handleClear = () => {

        if (activeChatId !== null) {

            setConversations((prev) =>
                prev.filter((chat) => chat.id !== activeChatId)
            );

        }

        setMessages([]);
        setMessage("");
        setActiveChatId(null);

    };


    // =====================================
    // JSX
    // =====================================

    return (

        <div className="chatbox-container">

            {/* MOBILE SIDEBAR OVERLAY */}

            {sidebarOpen && (

                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />

            )}


            {/* SIDEBAR */}

            <aside className={`chat-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-heading">

                    <h2>🌱 AgriStack</h2>

                    <button
                        className="close-sidebar"
                        onClick={() => setSidebarOpen(false)}
                    >
                        ✕
                    </button>

                </div>


                <button
                    className="new-chat-btn"
                    onClick={handleNewChat}
                >
                    + New Chat
                </button>


                <h4 className="history-title">
                    Recent Conversations
                </h4>


                <div className="history-list">

                    {conversations.length === 0 ? (

                        <p className="empty-history">
                            No conversations yet.
                        </p>

                    ) : (

                        conversations.map((chat) => (

                            <div
                                key={chat.id}
                                className={`history-item ${activeChatId === chat.id ? "active-history" : ""}`}
                            >

                                <button
                                    className="history-name"
                                    onClick={() => handleSelectChat(chat)}
                                    title={chat.title}
                                >
                                    💬 {chat.title}
                                </button>


                                <button
                                    className="delete-history"
                                    onClick={() => handleDeleteChat(chat.id)}
                                    title="Delete conversation"
                                >
                                    🗑
                                </button>

                            </div>

                        ))

                    )}

                </div>


                <div className="sidebar-bottom">

                    <Link to="/" className="sidebar-home-link">
                        ← Back to Home
                    </Link>

                </div>

            </aside>


            {/* MAIN CHAT SECTION */}

            <div className="chat-main">


                {/* HEADER */}

                <div className="chatbox-header">

                    <div className="chatbox-title">

                        <button
                            className="menu-toggle"
                            onClick={() => setSidebarOpen(true)}
                        >
                            ☰
                        </button>


                        <img
                            src="/AgriStack Smart Farming Logo.png"
                            className="header-logo"
                            alt="AgriStack Logo"
                        />


                        <div>

                            <h2>AgriStack AI Assistant</h2>

                            <p>Smart Farming Support</p>

                        </div>

                    </div>


                    <div className="chat-header-buttons">

                        <button
                            className="clear-chat-btn"
                            onClick={handleClear}
                        >
                            Clear Chat
                        </button>

                    </div>

                </div>


                {/* CHAT MESSAGES */}

                <div className="chatbox-messages">

                    {messages.length === 0 ? (

                        <div className="chatbox-welcome">

                            <img
                                src="/AgriStack Smart Farming Logo.png"
                                className="welcome-icon"
                                alt="AgriStack"
                            />


                            <h1>How can I help you today?</h1>


                            <p>
                                Ask me anything about farming,
                                crops, fertilizers, soil and plant diseases.
                            </p>


                            <div className="chat-suggestions">

                                {suggestions.map((item, index) => (

                                    <button
                                        key={index}
                                        onClick={() => handleSend(item)}
                                        disabled={loading}
                                    >
                                        {item}
                                        <span>→</span>
                                    </button>

                                ))}

                            </div>

                        </div>

                    ) : (

                        messages.map((chat) => (

                            <div
                                key={chat.id}
                                className={`chat-message ${chat.sender}`}
                            >

                                <div className="chat-avatar">

                                    {chat.sender === "user" ? (

                                        "👤"

                                    ) : (

                                        <img
                                            src="/AgriStack Smart Farming Logo.png"
                                            alt="AgriStack AI"
                                            className="ai-avatar"
                                        />

                                    )}

                                </div>


                                <div className="chat-message-content">

                                    <strong>

                                        {chat.sender === "user"
                                            ? "You"
                                            : "AgriStack AI"}

                                    </strong>


                                    <p>{chat.text}</p>

                                </div>

                            </div>

                        ))

                    )}


                    {/* AI LOADING INDICATOR */}

                    {loading && (

                        <div className="chat-message ai">

                            <div className="chat-avatar">

                                <img
                                    src="/AgriStack Smart Farming Logo.png"
                                    alt="AgriStack AI"
                                    className="ai-avatar"
                                />

                            </div>


                            <div className="chat-message-content">

                                <strong>AgriStack AI</strong>

                                <p className="typing-indicator">
                                    🌱 AgriStack AI is thinking...
                                </p>

                            </div>

                        </div>

                    )}

                </div>


                {/* MESSAGE INPUT */}

                <div className="chatbox-footer">

                    <div className="chatbox-input">

                        <input
                            type="text"
                            placeholder="Ask your farming question..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {

                                if (e.key === "Enter" && !loading) {
                                    handleSend();
                                }

                            }}
                            disabled={loading}
                        />


                        <button
                            onClick={() => handleSend()}
                            disabled={!message.trim() || loading}
                        >
                            {loading ? "Thinking..." : "Send ➤"}
                        </button>

                    </div>


                    <p>
                        AgriStack AI provides farming guidance.
                        Verify important decisions with agricultural experts.
                    </p>

                </div>

            </div>

        </div>

    );

}

export default ChatBox;
