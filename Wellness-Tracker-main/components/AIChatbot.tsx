import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Loader, Sparkles } from 'lucide-react';

interface Message {
    id: number;
    text: string;
    sender: 'bot' | 'user';
    timestamp: Date;
}

interface AIChatbotProps {
    onClose: () => void;
}

const AIChatbot: React.FC<AIChatbotProps> = ({ onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Hello! I'm your WellnessCenter AI companion. How can I assist with your wellness journey today?",
            sender: 'bot',
            timestamp: new Date(),
        },
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const userMsg: Message = {
            id: Date.now(),
            text: inputText,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputText('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "That's an insightful question. Our core nutrition frameworks are designed to optimize your cognitive performance.",
                "Movement is medicine! I recommend a quick 5-minute mobility flow to reset your nervous system.",
                "Quality sleep is non-negotiable for academic excellence. Are you maintaining a consistent circadian rhythm?",
                "Bio-available hydration is key! Remember to balance electrolytes for optimal cellular function.",
            ];
            const botMsg: Message = {
                id: Date.now() + 1,
                text: responses[Math.floor(Math.random() * responses.length)],
                sender: 'bot',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, botMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="fixed bottom-24 right-6 z-[60] w-[420px] max-w-[calc(100vw-48px)] h-[600px] bg-white rounded-[40px] shadow-[0_32px_96px_-16px_rgba(79,70,229,0.15)] flex flex-col overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-8 duration-500">
            {/* Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <Bot size={24} className="text-white" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="font-black text-lg">WellAI</h3>
                            <Sparkles size={14} className="text-emerald-400" />
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                            <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Neural Network Online</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-3 hover:bg-white/10 rounded-2xl transition-all relative z-10"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
                {messages.map((m) => (
                    <div
                        key={m.id}
                        className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                    >
                        <div
                            className={`max-w-[85%] p-5 rounded-[28px] text-sm shadow-sm leading-relaxed ${m.sender === 'user'
                                ? 'bg-emerald-600 text-white rounded-tr-none'
                                : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                                }`}
                        >
                            <p className="font-medium">{m.text}</p>
                            <div className={`flex items-center gap-1.5 mt-2 opacity-40 text-[9px] font-black uppercase tracking-tight ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {m.sender === 'user' ? <User size={10} /> : <Bot size={10} />}
                                {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start animate-fade-in">
                        <div className="bg-white border border-slate-100 p-5 rounded-[28px] rounded-tl-none shadow-sm flex items-center gap-3">
                            <div className="flex gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Processing</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-slate-50">
                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Inquire about your wellness..."
                        className="input-style flex-1 text-sm py-4"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className="btn-primary w-14 h-14 p-0 flex items-center justify-center rounded-2xl flex-shrink-0"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIChatbot;
