
import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import { Message } from './types';
import { getChemistryResponse } from './services/geminiService';

// Robot Icon tái hiện 100% từ ảnh mẫu
const RobotIconLogo: React.FC<{ size?: number; className?: string }> = ({ size = 80, className }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Headset wire curve starting from right side */}
    <path d="M72 48C72 48 76 72 52 75" stroke="black" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    
    {/* Main White Bubble Body */}
    <path d="M72 32C72 24 66 18 58 18H32C24 18 18 24 18 32V50C18 58 24 63 32 63H35L26 77L46 63H58C66 63 72 58 72 50V32Z" fill="white" stroke="black" strokeWidth="2.8"/>
    
    {/* Grey inner face panel */}
    <rect x="27" y="28" width="36" height="24" rx="12" fill="#cbd5e1" stroke="black" strokeWidth="2"/>
    
    {/* Teal Eyes */}
    <circle cx="36" cy="38" r="4.2" fill="#00f2ff" stroke="black" strokeWidth="1.4"/>
    <circle cx="54" cy="38" r="4.2" fill="#00f2ff" stroke="black" strokeWidth="1.4"/>
    
    {/* Friendly Smile */}
    <path d="M41 47.5C41 47.5 43 50.5 45.5 50.5C48 50.5 50 47.5 50 47.5" stroke="black" strokeWidth="2" strokeLinecap="round"/>
    
    {/* Microphone piece at the bottom center */}
    <rect x="42" y="71" width="16" height="8" rx="4" fill="#334155" stroke="black" strokeWidth="1.8"/>
  </svg>
);

const Header: React.FC = () => (
  <header className="bg-[#135E4E] border-b border-[#b8860b]/30 p-2 sticky top-0 z-20 shadow-2xl">
    <div className="max-w-7xl mx-auto flex items-center justify-between relative h-32 sm:h-44 px-4">
      {/* Left Corner: Logo Square Rounded Box */}
      <div className="flex items-center z-10 shrink-0">
        <div className="logo-box-outer w-[95px] h-[95px] sm:w-[125px] sm:h-[125px] transition-all transform hover:scale-[1.02]">
          {/* Vòng vàng mảnh bên trong */}
          <div className="logo-box-inner-ring"></div>
          
          <div className="mt-[-8px] sm:mt-[-12px] z-10">
            <RobotIconLogo size={55} className="sm:w-[75px] sm:h-[75px]" />
          </div>
          <div className="flex flex-col items-center mt-[-2px] sm:mt-[-4px] z-10">
            <span className="text-[16px] sm:text-[22px] font-serif-lux font-[900] tracking-[0.02em] metallic-gold-title leading-none">
              VANHA
            </span>
            <span className="text-[7px] sm:text-[10px] font-bold tracking-[0.3em] solid-gold-sub uppercase mt-[2px] sm:mt-[4px]">
              EDUCATION
            </span>
          </div>
        </div>
      </div>

      {/* Center: CHATBOT 24/7 với typography mới */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none w-full px-4">
        <h2 className="text-5xl sm:text-6xl font-[900] uppercase text-center flex flex-wrap justify-center gap-x-4 tech-glow-gold">
          <span className="chatbot-title-gradient">CHATBOT</span>
          <span className="text-white">24/7</span>
        </h2>
      </div>

      {/* Right Corner: Zalo Info */}
      <div className="hidden lg:flex flex-col items-end z-10">
        <div className="bg-black/40 px-5 py-3 rounded-2xl border border-[#b8860b]/25 backdrop-blur-md">
           <span className="text-[10px] font-black text-[#e8c66a] tracking-widest uppercase block mb-1">Hỗ trợ</span>
           <span className="text-base font-bold text-teal-300">Zalo: 0907781595</span>
        </div>
      </div>
    </div>
  </header>
);

const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex w-full ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg overflow-hidden ${isUser ? 'ml-2 bg-teal-800 border border-teal-600' : 'mr-2 bg-[#0c3d33] border border-[#b8860b]/30'}`}>
          {isUser ? (
            <span className="text-xs text-white font-bold">U</span>
          ) : (
            <div className="scale-[0.28]"><RobotIconLogo size={100} /></div>
          )}
        </div>
        <div className={`px-5 py-4 rounded-2xl shadow-xl transition-all w-fit max-w-[92%] sm:max-w-[90%] ${
          isUser 
            ? 'bg-teal-900/80 text-teal-50 rounded-tr-none border border-teal-700/50 ml-auto' 
            : 'bg-[#0d4237] text-teal-50 border border-[#b8860b]/10 rounded-tl-none leading-relaxed'
        }`}>
          {message.image && (
            <div className="mb-3 overflow-hidden rounded-lg shadow-lg">
              <img src={message.image} alt="User upload" className="max-w-full h-auto border border-[#b8860b]/20" />
            </div>
          )}
          <div className="prose prose-invert prose-sm sm:prose-base max-w-none break-words overflow-x-auto text-inherit font-medium">
            <ReactMarkdown 
              remarkPlugins={[remarkMath, remarkGfm]} 
              rehypePlugins={[rehypeKatex]}
              components={{
                p: ({children}) => <p className="m-0 leading-relaxed">{children}</p>,
                table: ({children}) => <div className="overflow-x-auto my-3 rounded-lg border border-[#b8860b]/20"><table className="border-collapse min-w-full">{children}</table></div>,
                th: ({children}) => <th className="border-b border-[#b8860b]/20 p-2 bg-black/40 text-[#e8c66a] font-black uppercase text-[10px] tracking-wider">{children}</th>,
                td: ({children}) => <td className="border-b border-[#b8860b]/10 p-2 text-teal-100/90 text-sm">{children}</td>,
                code: ({children}) => <code className="bg-black/50 text-teal-300 px-1.5 py-0.5 rounded text-xs border border-teal-900/50 font-mono">{children}</code>
              }}
            >
              {message.text}
            </ReactMarkdown>
          </div>
          <div className={`text-[10px] mt-2 opacity-40 font-black tracking-widest uppercase ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Chào em! Thầy Hà giải bài Hóa nhanh – gọn – dễ hiểu theo tuyệt chiêu của thầy nhé!',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image') !== -1) {
            const blob = items[i].getAsFile();
            if (blob) {
              const reader = new FileReader();
              reader.onload = (event) => {
                setPreviewImage(event.target?.result as string);
              };
              reader.readAsDataURL(blob);
            }
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleSendMessage = async () => {
    if ((!inputValue.trim() && !previewImage) || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue || (previewImage ? "Giải giúp mình bài tập này." : ""),
      image: previewImage || undefined,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    const currentImage = previewImage;
    setInputValue('');
    setPreviewImage(null);
    setIsLoading(true);

    try {
      const response = await getChemistryResponse(currentInput, currentImage || undefined);
      
      const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "Xin lỗi, đã xảy ra lỗi. Bạn hãy thử lại nhé.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'vi-VN';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      setInputValue(event.results[0][0].transcript);
    };
    recognition.start();
  };

  return (
    <div className="flex flex-col h-screen bg-[#135E4E] selection:bg-teal-500 selection:text-white">
      <Header />
      
      <main className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-gradient-to-b from-[#135E4E] to-[#0c3d33]">
        <div className="max-w-6xl mx-auto space-y-4 pt-10 px-2 sm:px-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isLoading && (
            <div className="flex justify-start mb-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0d4237] border border-[#b8860b]/30 flex items-center justify-center mr-2 shadow-inner overflow-hidden animate-pulse">
                  <div className="scale-[0.28]"><RobotIconLogo size={100} /></div>
                </div>
                <div className="bg-[#0d4237] px-4 py-3 rounded-2xl rounded-tl-none border border-[#b8860b]/10 shadow-lg">
                  <div className="flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-0 shadow-[0_0_8px_rgba(45,212,191,0.6)]"></div>
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-150 shadow-[0_0_8px_rgba(45,212,191,0.6)]"></div>
                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce delay-300 shadow-[0_0_8px_rgba(45,212,191,0.6)]"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-[#0c3d33] border-t border-[#b8860b]/20 p-4 sticky bottom-0 z-20 shadow-[0_-15px_40px_rgba(0,0,0,0.6)]">
        <div className="max-w-6xl mx-auto px-2 sm:px-6">
          {previewImage && (
            <div className="mb-3 relative inline-block group">
              <img src={previewImage} alt="Preview" className="h-28 w-auto rounded-xl border-2 border-[#b8860b]/40 shadow-2xl transition-transform group-hover:scale-105" />
              <button 
                onClick={() => setPreviewImage(null)}
                className="absolute -top-3 -right-3 bg-red-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm hover:bg-red-700 shadow-xl transition-all"
              >
                ✕
              </button>
            </div>
          )}
          
          <div className="flex items-end space-x-2 sm:space-x-4">
            <div className="flex-1 relative">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
                placeholder="Hỏi thầy Hà về bài tập hóa học..."
                rows={1}
                className="w-full bg-[#0d4237] border border-[#b8860b]/20 text-teal-50 rounded-2xl px-4 py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-[#b8860b]/40 focus:bg-[#0c3d33] resize-none transition-all text-sm sm:text-base font-semibold placeholder:text-teal-900 shadow-inner"
                style={{ minHeight: '56px', maxHeight: '150px' }}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute right-3 bottom-3.5 p-1.5 text-teal-600 hover:bg-teal-950/50 rounded-lg transition-all hover:text-[#e8c66a]"
                title="Tải ảnh bài tập"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </button>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => setPreviewImage(ev.target?.result as string);
                  reader.readAsDataURL(file);
                }
              }} />
            </div>
            
            <button 
              onClick={startVoiceInput}
              className={`p-4 rounded-2xl transition-all shadow-xl active:scale-90 border border-[#b8860b]/10 ${isListening ? 'bg-red-600 text-white animate-pulse' : 'bg-teal-950/80 text-teal-500 hover:bg-teal-900 hover:text-[#e8c66a]'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
            </button>

            <button 
              onClick={handleSendMessage}
              disabled={(!inputValue.trim() && !previewImage) || isLoading}
              className={`p-4 rounded-2xl shadow-2xl transition-all transform active:scale-95 border ${
                (!inputValue.trim() && !previewImage) || isLoading 
                ? 'bg-black/40 text-slate-800 cursor-not-allowed border-transparent' 
                : 'bg-teal-700 text-white hover:bg-teal-600 border-[#e8c66a]/30'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
          <div className="mt-4 text-[10px] sm:text-[11px] text-center text-[#b8860b] font-black uppercase tracking-[0.5em] opacity-40">
            VANHA EDUCATION - AI CHEMISTRY EXPERT
          </div>
        </div>
      </footer>
    </div>
  );
}
