import React, { useState, useRef, useEffect } from "react";
import { getChatbotResponse } from "../../services/geminiService";
import type { ChatMessage as ChatMessageType } from "../../types";
import ChatMessage from "./ChatMessage";

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessageType[]>([
        {
            id: "initial",
            text: "Chào bạn! Tôi là trợ lý tuyển sinh AI. Tôi có thể giúp gì cho bạn?",
            sender: "bot",
        },
    ]);
    const [input, setInput] = useState("");
    const chatboxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatboxRef.current) {
            chatboxRef.current.scrollTop = chatboxRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        const text = input.trim();
        if (!text) return;

        const userMessage: ChatMessageType = {
            id: Date.now().toString(),
            text,
            sender: "user",
        };

        const loadingId = `loading-${Date.now()}`;
        const loadingMessage: ChatMessageType = {
            id: loadingId,
            text: "",
            sender: "bot",
            isLoading: true,
        };

        // Tạo history chuẩn (bao gồm cả userMessage vừa gửi)
        const historyForApi = [...messages, userMessage];

        setMessages((prev) => [...prev, userMessage, loadingMessage]);
        setInput("");

        const botResponseText = await getChatbotResponse(text, historyForApi);

        setMessages((prev) =>
            prev.map((m) =>
                m.id === loadingId
                    ? { id: Date.now().toString(), text: botResponseText, sender: "bot" }
                    : m
            )
        );
    };

    const sendQuickQuestion = async (question: string) => {
        if (!isOpen) setIsOpen(true);

        const userMessage: ChatMessageType = {
            id: Date.now().toString(),
            text: question,
            sender: "user",
        };

        const loadingId = `loading-${Date.now()}`;
        const loadingMessage: ChatMessageType = {
            id: loadingId,
            text: "",
            sender: "bot",
            isLoading: true,
        };

        const historyForApi = [...messages, userMessage];

        setMessages((prev) => [...prev, userMessage, loadingMessage]);

        const botResponseText = await getChatbotResponse(question, historyForApi);

        setMessages((prev) =>
            prev.map((m) =>
                m.id === loadingId
                    ? { id: Date.now().toString(), text: botResponseText, sender: "bot" }
                    : m
            )
        );
    };

    const quickQuestions = [
        "Điểm chuẩn ngành Công nghệ Thông tin?",
        "Ngành Quản trị Kinh doanh học gì?",
        "Học phí ngành Ngôn ngữ Anh?",
    ];

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-5 right-5 bg-brand-blue text-white p-4 rounded-full shadow-lg hover:bg-blue-900 transition-transform transform hover:scale-110 z-50"
                aria-label="Toggle chatbot"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                </svg>
            </button>

            {isOpen && (
                <div className="fixed bottom-20 right-5 w-80 h-96 sm:w-96 sm:h-[500px] bg-white rounded-lg shadow-2xl flex flex-col z-50 border border-gray-300">
                    <header className="bg-brand-blue text-white p-4 rounded-t-lg flex justify-between items-center">
                        <h3 className="font-bold text-lg">AI-Bot Tư vấn</h3>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:text-gray-200"
                        >
                            &times;
                        </button>
                    </header>

                    <div
                        ref={chatboxRef}
                        className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50"
                    >
                        {messages.map((msg) => (
                            <ChatMessage key={msg.id} message={msg} />
                        ))}
                    </div>

                    <div className="p-2 border-t">
                        <div className="flex space-x-1 mb-2">
                            {quickQuestions.map((q) => (
                                <button
                                    key={q}
                                    onClick={() => sendQuickQuestion(q)}
                                    className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-2 py-1 rounded-full"
                                >
                                    {q.split(" ")[0] + " " + q.split(" ")[1] + "..."}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleSendMessage} className="flex space-x-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Nhập câu hỏi của bạn..."
                                className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-brand-blue focus:outline-none"
                            />
                            <button
                                type="submit"
                                className="bg-brand-blue text-white p-2 rounded-lg hover:bg-blue-900 transition-colors"
                            >
                                Gửi
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Chatbot;
