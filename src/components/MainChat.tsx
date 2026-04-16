import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Paperclip, ChevronDown, MonitorStop } from 'lucide-react';

interface Message {
    id: string;
    role: 'user' | 'bot';
    content: string;
}

const INITIAL_SUGGESTIONS = [
    { title: "Reset Password", desc: "Help me reset my company account password" },
    { title: "VPN Connect", desc: "I can't connect to the global VPN" },
    { title: "Software Request", desc: "Request standard software installation" },
    { title: "Email Configuration", desc: "Setup email on a new personal device" }
];

export function MainChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    useEffect(() => {
        if (textAreaRef.current) {
            textAreaRef.current.style.height = 'auto';
            textAreaRef.current.style.height = `${Math.min(textAreaRef.current.scrollHeight, 200)}px`;
        }
    }, [input]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input.trim() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate bot reply
        setTimeout(() => {
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'bot',
                content: `I can help you with "${userMessage.content}". Please provide more details or let me know if you want to create an IT service ticket for this request.`
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1500);
    };

    const handleSuggestion = (text: string) => {
        setInput(text);
    };

    return (
        <div className="main-chat">
            <div className="header">
                <div className="model-selector">
                    IT Help Desk <ChevronDown size={16} />
                </div>
            </div>

            <div className="messages-container">
                {messages.length === 0 && (
                    <div className="empty-state animate-fade-in">
                        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1rem', borderRadius: '50%' }}>
                            <MonitorStop size={48} color="var(--accent-color)" />
                        </div>
                        <h1>How can I help you today?</h1>
                        <div className="suggestions">
                            {INITIAL_SUGGESTIONS.map((item, idx) => (
                                <div key={idx} className="suggestion-card" onClick={() => handleSuggestion(item.desc)}>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {messages.map((msg) => (
                    <div key={msg.id} className={`message-wrapper ${msg.role} animate-fade-in`}>
                        <div className="message-content">
                            <div className={`message-avatar ${msg.role === 'user' ? 'user-avatar' : 'bot-avatar'}`}>
                                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                            </div>
                            <div className="message-text">
                                <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: msg.role === 'user' ? 'var(--text-primary)' : 'var(--accent-color)' }}>
                                    {msg.role === 'user' ? 'You' : 'IT Assistant'}
                                </div>
                                <p>{msg.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="message-wrapper bot animate-fade-in">
                        <div className="message-content">
                            <div className="message-avatar bot-avatar">
                                <Bot size={18} />
                            </div>
                            <div className="message-text">
                                <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--accent-color)' }}>
                                    IT Assistant
                                </div>
                                <div style={{ display: 'flex', gap: '4px', marginTop: '10px' }}>
                                    <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', animation: 'fadeIn 1s infinite alternate' }}></span>
                                    <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', animation: 'fadeIn 1s infinite alternate', animationDelay: '0.2s' }}></span>
                                    <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', animation: 'fadeIn 1s infinite alternate', animationDelay: '0.4s' }}></span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="input-area">
                <div className="input-container">
                    <button className="icon-btn" title="Add Attachment">
                        <Paperclip size={20} />
                    </button>
                    <textarea
                        ref={textAreaRef}
                        className="chat-input"
                        placeholder="Type your issue here..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        rows={1}
                    />
                    <div className="input-actions">
                        <button
                            className="icon-btn send-btn"
                            onClick={handleSend}
                            disabled={!input.trim()}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    IT Assistant can make mistakes. Please verify important information with a real IT agent via email if necessary.
                </div>
            </div>
        </div>
    );
}
