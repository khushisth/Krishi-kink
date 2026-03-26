import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMessageCircle, FiSend, FiClock, FiArrowLeft } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const quickQuestions = [
    'How can I improve my crop yield?',
    'How do I reduce pest attacks naturally?',
    'How can I sell more products online?',
    'How do I join a training event?'
];

const FarmerHelpChat = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: 'bot',
            text: `Namaste ${user?.name || 'Farmer'}! I am your Krishi assistant. Ask me about farming practices, marketplace tips, logistics, or trainings.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const containerRef = useRef(null);

    const suggestions = useMemo(() => quickQuestions, []);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [messages, typing]);

    const getBotReply = (text) => {
        const query = text.toLowerCase();

        if (query.includes('yield') || query.includes('production') || query.includes('crop')) {
            return 'To improve yield, start with soil testing, use quality seeds, rotate crops, and follow balanced fertilization. If you want, I can also share a simple weekly field checklist.';
        }

        if (query.includes('pest') || query.includes('disease') || query.includes('insect')) {
            return 'Use integrated pest management: field sanitation, yellow sticky traps, neem-based spray, and regular crop monitoring. Avoid overusing chemical pesticides to protect soil health.';
        }

        if (query.includes('sell') || query.includes('market') || query.includes('price')) {
            return 'For better sales, keep product photos clear, update stock regularly, and post harvest dates. Bundle products and respond quickly to buyers to improve repeat orders.';
        }

        if (query.includes('training') || query.includes('event') || query.includes('book')) {
            return 'Open the Trainings page from farmer menu, review upcoming sessions, and click Book Seat. You can also cancel and rebook anytime from the same page.';
        }

        if (query.includes('hello') || query.includes('hi') || query.includes('namaste')) {
            return 'Namaste! Tell me your current farming challenge, and I will suggest practical next steps.';
        }

        return 'Thanks for your question. Based on your farm type, I recommend keeping records for input cost, water use, and weekly crop health. Share your exact issue and I will give a focused recommendation.';
    };

    const postUserMessage = (text) => {
        if (!text.trim()) return;

        const nextUserMessage = {
            id: Date.now(),
            role: 'user',
            text: text.trim(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, nextUserMessage]);
        setInput('');
        setTyping(true);

        window.setTimeout(() => {
            const botMessage = {
                id: Date.now() + 1,
                role: 'bot',
                text: getBotReply(text),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages((prev) => [...prev, botMessage]);
            setTyping(false);
        }, 700);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        postUserMessage(input);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <FiMessageCircle className="text-primary-600" /> Farmer Help Chat
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">Get instant support for crop, market, and training questions.</p>
                    </div>
                    <Link
                        to="/farmer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        <FiArrowLeft /> Back to Dashboard
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="px-5 py-3 bg-primary-600 text-white flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-green-300" />
                            <span className="font-medium">Krishi Assistant Online</span>
                        </div>
                        <span className="text-xs opacity-90">Real-time responses</span>
                    </div>

                    <div ref={containerRef} className="h-[460px] overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                                        message.role === 'user'
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700'
                                    }`}
                                >
                                    <p className="text-sm leading-relaxed">{message.text}</p>
                                    <p className={`text-[11px] mt-2 flex items-center gap-1 ${message.role === 'user' ? 'text-primary-100' : 'text-gray-500 dark:text-gray-400'}`}>
                                        <FiClock /> {message.time}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {typing && (
                            <div className="flex justify-start">
                                <div className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm">
                                    <p className="text-sm">Assistant is typing...</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                        <div className="flex flex-wrap gap-2 mb-3">
                            {suggestions.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => postUserMessage(item)}
                                    className="text-xs px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-900/30 dark:text-primary-200 dark:hover:bg-primary-900/50"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your question..."
                                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || typing}
                                className="px-4 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-2"
                            >
                                <FiSend /> Send
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FarmerHelpChat;
