
"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { marked } from "marked";

type Message = {
    id: string;
    role: "user" | "bot";
    text?: string;
    mapsContent?: string;
    itccContent?: string;
    error?: boolean;
};

// Use the deployed URL
const API_URL = "https://notebooklm-rag-chatbot-899596364547.us-central1.run.app/chat";

export default function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            role: "bot",
            mapsContent: "Welcome to RudiBot! I can help you navigate ASOM and MAPs.",
            itccContent: "Ask me a question to get started.",
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg: Message = { id: Date.now().toString(), role: "user", text: input };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMsg.text }),
            });

            if (!res.ok) throw new Error("Network response was not ok");

            const data = await res.json();

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "bot",
                mapsContent: data.maps_response,
                itccContent: data.itcc_response,
            };

            setMessages((prev) => [...prev, botMsg]);
        } catch (error) {
            console.error(error);
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "bot",
                mapsContent: "Sorry, I encountered an error connecting to the server.",
                itccContent: "Please try again later.",
                error: true,
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div id="chat-section" className="w-full max-w-6xl mx-auto px-4 py-12">
            <div className="bg-glass border border-glass-border rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl h-[800px] flex flex-col">
                {/* Header */}
                <div className="p-4 border-b border-glass-border bg-white/5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <Bot className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white">RudiBot Chat</h3>
                        <p className="text-xs text-blue-200">Powered by NotebookLM & Google Cloud</p>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                            {msg.role === "user" ? (
                                <div className="flex gap-3 max-w-[80%]">
                                    <div className="bg-[var(--chat-user-bg)] text-white px-6 py-3 rounded-2xl rounded-tr-sm shadow-lg">
                                        <p>{msg.text}</p>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 mt-1">
                                        <User className="w-5 h-5 text-slate-300" />
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                                        <Bot className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* MAPs Column */}
                                        <div className={`bg-white/5 border ${msg.error ? 'border-red-500/50 bg-red-500/10' : 'border-glass-border'} rounded-xl p-5 shadow-lg`}>
                                            <h4 className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-3 border-b border-white/10 pb-2">
                                                MAPs Notebook
                                            </h4>
                                            <div
                                                className="prose prose-invert prose-sm max-w-none text-slate-300"
                                                dangerouslySetInnerHTML={{ __html: marked.parse(msg.mapsContent || "") as string }}
                                            />
                                        </div>

                                        {/* ITCC Column */}
                                        <div className={`bg-white/5 border ${msg.error ? 'border-red-500/50 bg-red-500/10' : 'border-glass-border'} rounded-xl p-5 shadow-lg`}>
                                            <h4 className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-3 border-b border-white/10 pb-2">
                                                ITCC Policies
                                            </h4>
                                            <div
                                                className="prose prose-invert prose-sm max-w-none text-slate-300"
                                                dangerouslySetInnerHTML={{ __html: marked.parse(msg.itccContent || "") as string }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                                <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div className="bg-white/5 border border-glass-border rounded-xl p-4 flex items-center gap-3">
                                <Loader2 className="animate-spin text-blue-400 w-5 h-5" />
                                <span className="text-sm text-slate-400 italic">Reading notebooks...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white/5 border-t border-glass-border">
                    <form onSubmit={handleSubmit} className="relative flex items-center max-w-4xl mx-auto">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about ASOM or MAPs..."
                            className="w-full bg-slate-900/50 text-white border border-glass-border rounded-full py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent placeholder:text-slate-500"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isLoading}
                            className="absolute right-2 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <Send className="w-5 h-5" />}
                        </button>
                    </form>
                    <p className="text-center text-xs text-slate-600 mt-3">
                        RudiBot uses AI and may make mistakes. Always verify with official documents.
                    </p>
                </div>
            </div>
        </div>
    );
}
