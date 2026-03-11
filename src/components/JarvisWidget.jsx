import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Zap } from 'lucide-react';

const STARTER_QUESTIONS = [
    "What's Arya's strongest project and why?",
    "Why hire Arya over other fresh graduates?",
    "What does his deployment experience look like?",
];

const API_URL = '/api/jarvis';

export default function JarvisWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isStreaming, setIsStreaming] = useState(false);
    const [error, setError] = useState(null);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const abortRef = useRef(null);

    // Auto-scroll to latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Focus input when panel opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    const sendMessage = async (text) => {
        const userText = text || input.trim();
        if (!userText || isStreaming) return;

        setInput('');
        setError(null);

        const updatedMessages = [
            ...messages,
            { role: 'user', content: userText },
        ];
        setMessages(updatedMessages);
        setIsStreaming(true);

        // Add empty assistant message that we'll stream into
        setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

        try {
            const controller = new AbortController();
            abortRef.current = controller;

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: updatedMessages.map((m) => ({
                        role: m.role,
                        content: m.content,
                    })),
                }),
                signal: controller.signal,
            });

            if (response.status === 429) {
                setMessages((prev) => {
                    const msgs = [...prev];
                    msgs[msgs.length - 1] = {
                        role: 'assistant',
                        content: "I'm getting too many requests right now. Please wait a moment and try again.",
                    };
                    return msgs;
                });
                setIsStreaming(false);
                return;
            }

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop(); // Keep incomplete line

                for (const line of lines) {
                    if (!line.startsWith('data: ')) continue;
                    const data = line.slice(6);
                    if (data === '[DONE]') break;

                    try {
                        const parsed = JSON.parse(data);
                        if (parsed.error) {
                            setMessages((prev) => {
                                const msgs = [...prev];
                                msgs[msgs.length - 1] = {
                                    role: 'assistant',
                                    content: parsed.error,
                                };
                                return msgs;
                            });
                            break;
                        }
                        if (parsed.text) {
                            setMessages((prev) => {
                                const msgs = [...prev];
                                msgs[msgs.length - 1] = {
                                    ...msgs[msgs.length - 1],
                                    content: msgs[msgs.length - 1].content + parsed.text,
                                };
                                return msgs;
                            });
                        }
                    } catch {
                        // Ignore parse errors on partial lines
                    }
                }
            }
        } catch (err) {
            if (err.name === 'AbortError') return;
            setMessages((prev) => {
                const msgs = [...prev];
                msgs[msgs.length - 1] = {
                    role: 'assistant',
                    content: "Connection error. Check your network and try again.",
                };
                return msgs;
            });
        } finally {
            setIsStreaming(false);
            abortRef.current = null;
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const handleClose = () => {
        abortRef.current?.abort();
        setIsOpen(false);
    };

    const clearChat = () => {
        abortRef.current?.abort();
        setMessages([]);
        setIsStreaming(false);
        setInput('');
        setError(null);
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <div className="fixed bottom-6 right-6 z-[200]" role="complementary" aria-label="JARVIS AI Assistant">
                <motion.button
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="jarvis-toggle-btn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label={isOpen ? 'Close JARVIS' : 'Open JARVIS AI Assistant'}
                >
                    <span className="jarvis-toggle-ring" aria-hidden="true" />
                    <span className="jarvis-toggle-ring jarvis-toggle-ring-2" aria-hidden="true" />
                    <Zap size={22} className="relative z-10 text-white" />
                </motion.button>
                {/* Label */}
                <AnimatePresence>
                    {!isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="jarvis-toggle-label"
                        >
                            Ask JARVIS
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="jarvis-panel"
                        initial={{ opacity: 0, y: 32, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 32, scale: 0.96 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                        className="jarvis-panel"
                        role="dialog"
                        aria-label="JARVIS Chat"
                        aria-modal="true"
                    >
                        {/* Header */}
                        <div className="jarvis-header">
                            <div className="flex items-center gap-2.5">
                                <div className="jarvis-header-icon" aria-hidden="true">
                                    <Zap size={14} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-white text-sm font-bold tracking-widest font-mono">JARVIS</p>
                                    <p className="text-[#4a9eff]/70 text-[10px] tracking-wider font-mono">
                                        {isStreaming ? (
                                            <span className="inline-flex items-center gap-1">
                                                <span className="jarvis-dot" />
                                                <span className="jarvis-dot jarvis-dot-2" />
                                                <span className="jarvis-dot jarvis-dot-3" />
                                            </span>
                                        ) : 'ONLINE // Arya\'s Portfolio AI'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                {messages.length > 0 && (
                                    <button
                                        onClick={clearChat}
                                        className="jarvis-icon-btn text-[#4a9eff]/50 hover:text-[#4a9eff]"
                                        aria-label="Clear chat"
                                        title="Clear chat"
                                    >
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                                        </svg>
                                    </button>
                                )}
                                <button
                                    onClick={handleClose}
                                    className="jarvis-icon-btn text-[#4a9eff]/50 hover:text-white"
                                    aria-label="Close JARVIS"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="jarvis-messages" aria-live="polite">
                            {messages.length === 0 ? (
                                /* Empty state with starter questions */
                                <div className="jarvis-empty">
                                    <p className="text-[#4a9eff]/60 text-xs font-mono mb-4 text-center tracking-wider">
                                        // INITIALISING BRIEFING SYSTEM
                                    </p>
                                    <p className="text-white/80 text-sm text-center mb-5 leading-relaxed">
                                        I have full context on Arya's projects,<br />internships, and how he thinks.
                                    </p>
                                    <div className="flex flex-col gap-2">
                                        {STARTER_QUESTIONS.map((q) => (
                                            <button
                                                key={q}
                                                onClick={() => sendMessage(q)}
                                                className="jarvis-chip"
                                                disabled={isStreaming}
                                            >
                                                {q}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-4 py-2">
                                    {messages.map((msg, i) => (
                                        <div
                                            key={i}
                                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            {msg.role === 'assistant' && (
                                                <div className="jarvis-avatar" aria-hidden="true">
                                                    <Zap size={10} />
                                                </div>
                                            )}
                                            <div
                                                className={
                                                    msg.role === 'user'
                                                        ? 'jarvis-bubble-user'
                                                        : 'jarvis-bubble-assistant'
                                                }
                                            >
                                                {msg.content === '' && isStreaming && i === messages.length - 1 ? (
                                                    /* Typing indicator */
                                                    <span className="inline-flex items-center gap-1 px-1">
                                                        <span className="jarvis-dot" />
                                                        <span className="jarvis-dot jarvis-dot-2" />
                                                        <span className="jarvis-dot jarvis-dot-3" />
                                                    </span>
                                                ) : (
                                                    <span className="whitespace-pre-wrap">{msg.content}</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="jarvis-input-area">
                            {messages.length > 0 && (
                                <div className="flex gap-1.5 px-3 pb-2 overflow-x-auto">
                                    {STARTER_QUESTIONS.map((q) => (
                                        <button
                                            key={q}
                                            onClick={() => sendMessage(q)}
                                            disabled={isStreaming}
                                            className="jarvis-chip-sm flex-shrink-0"
                                        >
                                            {q.length > 28 ? q.slice(0, 28) + '…' : q}
                                        </button>
                                    ))}
                                </div>
                            )}
                            <div className="flex items-center gap-2 px-3 pb-3">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask anything about Arya…"
                                    disabled={isStreaming}
                                    className="jarvis-input"
                                    aria-label="Message to JARVIS"
                                    maxLength={500}
                                />
                                <button
                                    onClick={() => sendMessage()}
                                    disabled={!input.trim() || isStreaming}
                                    className="jarvis-send-btn"
                                    aria-label="Send message"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
