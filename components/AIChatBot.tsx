
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2, Zap, DollarSign, MapPin, Shield } from 'lucide-react';
import { Message } from '../types';
import { generateBotResponse } from '../services/geminiService';

const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to Ideal Rooter & Plumbing! I'm your Cosmic Support AI. Is this a plumbing emergency or are you looking for a stellar quote?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const botContent = await generateBotResponse(text, messages);
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: botContent,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  const QuickChip = ({ icon: Icon, label, onClick }: { icon: any, label: string, onClick: () => void }) => (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-orbitron font-bold text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all whitespace-nowrap"
    >
      <Icon className="w-3 h-3" />
      {label}
    </button>
  );

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Toggle Button */}
      {!isOpen && (
        <div className="relative">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-gradient-to-tr from-purple-600 to-pink-500 p-4 rounded-full shadow-lg shadow-purple-500/30 hover:scale-110 hover:rotate-12 transition-all duration-300 group"
          >
            <Bot className="w-7 h-7 text-white" />
          </button>
          <div className="absolute -top-12 right-0 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-[10px] font-orbitron font-bold text-white whitespace-nowrap animate-bounce shadow-xl">
             NEED HELP? 🌌
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[350px] sm:w-[420px] h-[600px] flex flex-col glass rounded-[2.5rem] shadow-2xl overflow-hidden border border-purple-500/30 animate-in fade-in zoom-in duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-900 via-indigo-950 to-purple-900 p-5 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/20">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
              </div>
              <div>
                <h3 className="font-orbitron font-bold text-sm text-white tracking-wide">Cosmic Intelligence</h3>
                <p className="text-[10px] text-cyan-400 font-medium">Expert Plumbing System Active</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors group"
            >
              <X className="w-5 h-5 text-white/70 group-hover:text-white group-hover:rotate-90 transition-all" />
            </button>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-5 space-y-6 bg-[#050510]/60 custom-scrollbar"
          >
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`flex gap-3 max-w-[90%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center ${
                    msg.role === 'user' ? 'bg-pink-500/20' : 'bg-cyan-500/20'
                  }`}>
                    {msg.role === 'user' ? <User className="w-4 h-4 text-pink-400" /> : <Bot className="w-4 h-4 text-cyan-400" />}
                  </div>
                  <div 
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-tr from-purple-600 to-pink-600 text-white rounded-tr-none shadow-lg shadow-purple-900/20' 
                        : 'bg-white/5 text-slate-100 border border-white/10 rounded-tl-none prose prose-invert max-w-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
                <span className="text-[8px] text-white/20 mt-1 uppercase font-bold tracking-tighter">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                  <span className="text-xs text-cyan-400/70 font-orbitron">Analyzing plumbing subspace...</span>
                </div>
              </div>
            )}
          </div>

          {/* Interaction Area */}
          <div className="p-5 bg-[#0a0a1a] border-t border-white/10 space-y-4">
            {/* Quick Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              <QuickChip icon={Zap} label="EMERGENCY" onClick={() => handleSendMessage("I have a plumbing emergency!")} />
              <QuickChip icon={DollarSign} label="ESTIMATE" onClick={() => handleSendMessage("Can I get a free estimate?")} />
              <QuickChip icon={MapPin} label="LOCATIONS" onClick={() => handleSendMessage("Where do you provide service?")} />
              <QuickChip icon={Shield} label="OFFERS" onClick={() => handleSendMessage("Do you have any discounts or promos?")} />
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }} 
              className="relative"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask our cosmic brain..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-5 pr-14 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-white/20"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-30 disabled:grayscale"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
            <p className="text-[9px] text-center text-white/20 uppercase tracking-[0.2em] font-bold">
              Powered by Gemini 3 Flash Precision
            </p>
          </div>
        </div>
      )}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default AIChatBot;
