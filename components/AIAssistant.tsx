
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `你是中山云蝶软件（CloudMoth Tech）的数字助理。
          你的风格要像特斯拉的客服一样：简洁、专业、高效。
          你需要强调我们是金蝶（Kingdee）集团的ISV（独立软件开发商）合作伙伴。
          我们的核心领域：云进销存、智能财务、供应链管理、工业互联网。
          请始终使用中文，语气保持亲切但理性。`,
        },
      });

      const aiText = response.text || "系统忙，请稍后再试。";
      setMessages(prev => [...prev, { role: 'assistant', content: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "连接失败，请检查网络。" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      {isOpen && (
        <div className="absolute bottom-24 right-0 w-[85vw] sm:w-[360px] h-[520px] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="p-5 bg-white border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center">
                <i className="fas fa-comment-dots text-sky-600 text-sm"></i>
              </div>
              <span className="font-bold text-slate-800 text-sm">云蝶在线支持</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-black">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/30">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <p className="text-xs text-slate-500 font-medium">中山云蝶 · 智造未来</p>
                <h3 className="text-lg font-bold text-slate-800 mt-2">我可以帮您了解什么？</h3>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-sky-500 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 bg-white border-t border-slate-100">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="询问产品或方案..."
                className="w-full bg-slate-100 border-none rounded-full py-3 pl-5 pr-12 text-sm focus:ring-2 focus:ring-sky-500/20 transition-all outline-none"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1.5 w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center active:scale-90 transition-transform"
              >
                <i className="fas fa-arrow-up text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-white border border-slate-200 shadow-xl flex items-center justify-center text-slate-800 text-xl hover:scale-110 active:scale-95 transition-all"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-headset'}`}></i>
      </button>
    </div>
  );
};

export default AIAssistant;
