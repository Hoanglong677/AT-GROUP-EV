'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // 1. Import thư viện Markdown chuẩn

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: '👋 Xin chào! Tôi là trợ lý ảo EV-Car AI. Tôi có thể giúp gì cho bạn về các dòng xe điện ngày hôm nay?',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Tự động cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const quickReplies = [
    'Tư vấn xe VF 3',
    'Bảng giá xe mới nhất',
    'Chính sách thuê pin',
    'Hỗ trợ mua trả góp',
  ];

  const handleSendMessage = async (text?: string) => {
    const targetText = text || input.trim();
    if (!targetText || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: targetText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) throw new Error('Lỗi kết nối API');
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.text,
        },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: '❌ Hệ thống đang bận hoặc có lỗi kết nối API xảy ra. Đại ca kiểm tra lại nhé!',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans text-white">
      {/* Nút bấm tròn kích hoạt */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg hover:bg-green-600 transition-all duration-200 focus:outline-none"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </motion.button>

      {/* Khung nội dung đoạn Chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute bottom-16 right-0 flex h-[520px] w-[380px] max-w-[calc(100vw-2rem)] flex-col rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden"
          >
            {/* Header của Chatbox */}
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 p-4">
              <div>
                <h3 className="font-bold text-green-500 text-base">Trợ lý ảo EV-Car AI</h3>
                <p className="text-xs text-gray-400 mt-0.5">Tự động trả lời câu hỏi 24/7</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Vùng hiển thị nội dung các tin nhắn */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed break-words ${
                      m.role === 'user'
                        ? 'bg-green-600 text-white rounded-br-none'
                        : 'bg-zinc-800 text-gray-100 rounded-bl-none'
                    }`}
                  >
                    {/* 2. Sử dụng cấu trúc phân tách luồng hiển thị */}
                    {m.role === 'user' ? (
                      <span className="whitespace-pre-wrap">{m.content}</span>
                    ) : (
                      <div className="prose prose-invert max-w-none text-sm space-y-1.5 text-gray-100 chat-markdown-custom">
                        <ReactMarkdown>
                          {m.content}
                        </ReactMarkdown>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Loading Dots bập bênh khi AI đang xử lý */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-1.5 p-3.5 bg-zinc-800 rounded-2xl rounded-bl-none w-fit items-center"
                >
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Khung Gợi ý câu hỏi nhanh */}
            {messages.length <= 1 && !isLoading && (
              <div className="px-4 py-2.5 gap-2 flex flex-wrap border-t border-zinc-900 bg-zinc-950">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(reply)}
                    className="text-left text-xs px-3 py-1.5 rounded-full bg-zinc-900 text-gray-300 transition-all border border-zinc-800 hover:bg-green-600 hover:text-white hover:border-green-600"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Form gửi tin nhắn */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
              className="flex border-t border-zinc-800 p-3 bg-zinc-900"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Nhập câu hỏi của bạn (tư vấn VF3)..."
                disabled={isLoading}
                className="flex-1 bg-transparent px-3 py-2 text-sm outline-none text-white placeholder-gray-500 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="text-green-500 hover:text-green-400 p-2 disabled:opacity-40 transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}