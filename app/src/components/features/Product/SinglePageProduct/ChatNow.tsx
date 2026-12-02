"use client";

import { useEffect, useState, useRef } from "react";
import { X, Send, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import { privateRequest } from "@/app/server-action/request";
import { decodeToken } from "@/app/src/utils/decodeToken.utils";

interface ChatNowProps {
    open: boolean;
    onClose: () => void;
    createdBy: string;
}

export default function ChatNow({ open, onClose, createdBy }: ChatNowProps) {
    const [message, setMessage] = useState("");
    const [conversations, setConversations] = useState<any>();
    const [refreshMessage, setRefreshMessage] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const token = localStorage.getItem("customer_token");
    const user = decodeToken(token!);
    const CURRENT_USER_ID = user?.id;

    // Auto-scroll to bottom when new messages arrive
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [conversations?.messages]);

    useEffect(() => {
        const loadConversation = async () => {
            try {
                const res = await privateRequest.get(`conversation?userId=${createdBy}`);
                setConversations(res?.data?.data);
            } catch (error) {
                console.error("Error loading conversation:", error);
            }
        }
        loadConversation();
    }, [message, refreshMessage]);

    useEffect(() => {
        if (!open) return;

        const initConversation = async () => {
            try {
                // 1️⃣ Check existing conversation
                const res = await privateRequest.get(
                    `conversation?userId=${createdBy}`
                );

                const conversation = res?.data?.data;

                // 2️⃣ If conversation exists AND has more than 1 participant → use it
                if (
                    conversation &&
                    Array.isArray(conversation.participants) &&
                    conversation.participants.length > 1
                ) {
                    setConversations(conversation);
                    return;
                }

                // 3️⃣ Otherwise → create group conversation
                const createRes = await privateRequest.post(`group`, {
                    participants: [createdBy],
                });

                setConversations(createRes?.data?.data);

            } catch (error) {
                console.error("Conversation init failed:", error);
            }
        };

        initConversation();
    }, [open, createdBy, refreshMessage]);

    const handleSend = async () => {
        if (!message.trim()) return;
        try {
            const res = await privateRequest.post(`message/${createdBy}`, {
                message
            });
            setConversations(res?.data?.data);
        } catch (error) {
            console.error("Error sending message:", error);
            toast.error("Failed to send message. Please try again.");
        }
        setMessage("");
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-gray-50 w-full h-[85vh] sm:h-auto sm:w-[90vw] sm:max-w-md md:max-w-lg lg:max-w-xl rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[85vh] sm:max-h-[80vh]">
                {/* Header - Fixed */}
                <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200 shrink-0">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900">Chat Now</h2>
                    <button 
                        className="cursor-pointer p-1 hover:bg-gray-100 rounded-full transition-colors" 
                        onClick={onClose}
                        aria-label="Close chat"
                    >
                        <X className="text-gray-500 w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                </div>

                {/* Messages Container - Scrollable */}
                <div className="flex-1 bg-gray-50 p-3 sm:p-4 overflow-y-auto min-h-0">
                    <div className="space-y-3 sm:space-y-4">
                        {conversations?.messages && conversations.messages.length > 0 ? (
                            conversations.messages.map((msg: any) => {
                                const isMe = msg.senderId === CURRENT_USER_ID;
                                return (
                                    <div
                                        key={msg._id}
                                        className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                                    >
                                        <div
                                            className={`flex gap-2 items-end max-w-[85%] sm:max-w-[75%] ${
                                                isMe ? "flex-row-reverse" : ""
                                            }`}
                                        >
                                            <div
                                                className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-2xl text-sm sm:text-base break-words ${
                                                    isMe
                                                        ? "bg-blue-500 text-gray-50 rounded-br-none shadow-md"
                                                        : "bg-gray-50 shadow-md rounded-bl-none text-gray-900"
                                                }`}
                                            >
                                                {msg.message}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-400 text-sm sm:text-base">
                                No messages yet. Start the conversation!
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Input Area - Fixed at bottom */}
                <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50 shrink-0 rounded-b-3xl sm:rounded-b-2xl">
                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                setRefreshMessage(true);
                                toast.success("Messages refreshed");
                            }}
                            className="bg-gray-100 cursor-pointer text-gray-900 p-2 sm:p-3 rounded-lg hover:bg-gray-200 transition-colors shrink-0"
                            aria-label="Refresh messages"
                        >
                            <RotateCcw size={18} className="text-gray-900 sm:w-5 sm:h-5" />
                        </button>
                        <input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type your message..."
                            type="text"
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault(); 
                                    handleSend();
                                }
                            }}
                            className="flex-1 border text-gray-800 border-gray-300 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!message.trim()}
                            className="bg-orange-600 cursor-pointer text-gray-50 p-2 sm:p-3 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                            aria-label="Send message"
                        >
                            <Send size={18} className="sm:w-5 sm:h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}