import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Volume2, VolumeX, Bot, User, CornerDownLeft, Sparkles, Check, PhoneCall } from 'lucide-react';
import { generateSofiaResponse } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isLeadForm?: boolean;
}

const AiAssistant: React.FC = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  
  // Lead form inside chat state
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const faqItems = [
    { label: language === 'vi' ? "🌦️ Trạm thời tiết IoT" : "🌦️ IoT Weather Station", query: language === 'vi' ? "Hệ thống trạm đo thời tiết thông minh của VTE hoạt động thế nào, đo những chỉ số gì?" : "How does VTE's smart weather station system work and what metrics does it measure?" },
    { label: language === 'vi' ? "🏫 Điểm danh RFID vovedu" : "🏫 RFID Attendance vovedu", query: language === 'vi' ? "Hệ thống điểm danh RFID Schoolx tích hợp vovedu của bạn hoạt động ra sao?" : "How does your vovedu-integrated RFID Schoolx attendance system work?" },
    { label: language === 'vi' ? "🔬 Hỗ trợ đề tài KHKT" : "🔬 STEM & Science Fair Support", query: language === 'vi' ? "Tôi cần làm dự án KHKT cấp trường/tỉnh, Điện tử VTE hỗ trợ quy trình từ A-Z thế nào?" : "I need to do a provincial/school level science fair project, how does VTE Electronics support from A to Z?" },
    { label: language === 'vi' ? "⚙️ Quy trình in 3D & PCB" : "⚙️ 3D Print & PCB Process", query: language === 'vi' ? "VTE có xưởng sản xuất in 3D và gia công mạch in PCB thực tế không?" : "Does VTE have a real physical workshop for 3D printing and PCB fabrication?" },
    { label: language === 'vi' ? "🧾 Hóa đơn đỏ VAT" : "🧾 Red VAT Invoices", query: language === 'vi' ? "Điện tử VTE có thể xuất hóa đơn đỏ VAT cho các trường học và cơ quan không?" : "Can VTE Electronics issue red VAT invoices for schools and government bodies?" }
  ];

  // Initial welcome message
  useEffect(() => {
    const welcomeMsg: ChatMessage = {
      id: 'welcome',
      role: 'model',
      text: language === 'vi' 
        ? "Xin chào! Tôi là Sofia - Trợ lý ảo AI của Điện tử VTE. Slogan của chúng tôi là: \"BẠN DÁM NGHĨ – CHÚNG TÔI DÁM LÀM!\". Tôi có thể tư vấn cho bạn về điểm danh RFID vovedu, trạm đo thời tiết IoT, chế tạo in 3D/mạch PCB hay hỗ trợ đề tài KHKT đạt giải cao. Bạn cần hỗ trợ gì hôm nay?"
        : "Hello! I am Sofia - the virtual AI Assistant of VTE Electronics. Our slogan is: \"YOU DARE TO THINK – WE DARE TO DO!\". I can consult you on RFID vovedu attendance systems, IoT weather stations, 3D printing/PCB fabrication, or science fair (STEM) mentorship. How can I help you today?",
      timestamp: new Date()
    };
    setMessages([welcomeMsg]);
  }, [language]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Voice greeting when opened
  useEffect(() => {
    if (isOpen && messages.length === 1 && voiceEnabled) {
      speakText(messages[0].text);
    }
    if (!isOpen) {
      stopSpeaking();
    }
  }, [isOpen]);

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    // Stop current speech
    window.speechSynthesis.cancel();
    
    if (!voiceEnabled) return;

    // Clean text from markdown formatting before reading
    const cleanText = text
      .replace(/[*#_\\-]/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .substring(0, 200); // Limit to prevent long reads

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'vi' ? 'vi-VN' : 'en-US';
    utterance.rate = 1.0;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    stopSpeaking();

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Map message history to Gemini API format
      const historyFormatted = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const botReply = await generateSofiaResponse(textToSend, historyFormatted, language);
      
      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        text: botReply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);

      // Speak bot reply
      if (voiceEnabled) {
        speakText(botReply);
      }

      // Check if response suggests contact or phone, trigger lead form opportunity
      const lowerReply = botReply.toLowerCase();
      if (lowerReply.includes("số điện thoại") || lowerReply.includes("zalo") || lowerReply.includes("liên hệ") || lowerReply.includes("hotline") || lowerReply.includes("phone") || lowerReply.includes("contact")) {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: 'lead-form',
            role: 'model',
            text: language === 'vi' 
              ? "Để kỹ sư VTE liên hệ tư vấn trực tiếp & báo giá nhanh nhất, bạn vui lòng để lại số điện thoại nhé!"
              : "For VTE engineers to contact you directly with the quickest quotation, please leave your phone/Zalo!",
            timestamp: new Date(),
            isLeadForm: true
          }]);
        }, 800);
      }

    } catch (error) {
      console.error("Sofia response error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const submitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadPhone.trim()) return;

    setLeadSubmitted(true);
    
    // Add success message
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: 'lead-success',
        role: 'model',
        text: language === 'vi' 
          ? `Cảm ơn bạn ${leadName || 'khách hàng'}! VTE đã ghi nhận yêu cầu của bạn. Kỹ sư trưởng của chúng tôi sẽ gọi trực tiếp hoặc kết bạn Zalo với bạn qua số điện thoại ${leadPhone} trong vòng 10 phút nhé! Hoặc bạn có thể bấm trực tiếp vào nút Zalo nổi ở góc trái để chat ngay với chúng tôi.`
          : `Thank you ${leadName || 'customer'}! VTE has received your request. Our chief engineer will call or add you on Zalo via ${leadPhone} within 10 minutes! Or you can click the floating Zalo button on the bottom left to chat immediately.`,
        timestamp: new Date()
      }]);
    }, 500);
  };

  return (
    <>
      {/* Floating Chat Bubble */}
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-2 md:gap-3">
        {/* Sofia Small Welcome Badge */}
        {!isOpen && (
          <div className="hidden md:flex bg-slate-900 border border-cyber/50 text-white px-4 py-2 rounded-xl text-xs font-medium shadow-2xl animate-bounce items-center gap-2 max-w-[240px]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber"></span>
            </span>
            <span>
              {language === 'vi' ? 'Trợ lý Sofia (Live): Chat & Nghe giọng nói!' : 'Sofia AI (Live): Chat & Listen!'}
            </span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          id="sofia-assistant-bubble"
          className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-tr from-slate-900 to-slate-800 text-cyber rounded-full flex items-center justify-center shadow-2xl border-2 border-cyber hover:scale-110 active:scale-95 transition-all duration-300 relative group cursor-pointer"
        >
          {isOpen ? (
            <X className="w-5 h-5 md:w-7 md:h-7 text-white" />
          ) : (
            <>
              <Bot className="w-6 h-6 md:w-8 md:h-8 animate-pulse" />
              {/* Pulsing Aura */}
              <div className="absolute -inset-1 rounded-full bg-cyber/20 blur-sm group-hover:bg-cyber/30 transition-all -z-10 animate-ping"></div>
            </>
          )}
        </button>
      </div>

      {/* Chat Container */}
      {isOpen && (
        <div
          id="sofia-assistant-window"
          className="fixed bottom-20 right-4 md:bottom-24 md:right-6 w-[340px] sm:w-[420px] max-w-[calc(100vw-2rem)] h-[500px] sm:h-[580px] bg-darkbg text-gray-200 rounded-2xl shadow-2xl border border-cyber/30 flex flex-col overflow-hidden z-50 animate-fade-in-up font-sans"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-950 to-slate-900 p-4 border-b border-cyber/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-cyber flex items-center justify-center text-cyber">
                  <Bot size={22} />
                </div>
                {/* Active Indicator */}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-950"></div>
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm tracking-wide text-white flex items-center gap-1.5 font-display">
                  {language === 'vi' ? 'Trợ lý Sofia' : 'Sofia AI Assistant'}{' '}
                  <span className="text-[10px] bg-cyber/10 text-cyber border border-cyber/20 px-1.5 py-0.5 rounded">VOV AI</span>
                </h4>
                <p className="text-[11px] text-gray-400">
                  {language === 'vi' ? 'Điện tử VTE - Sẵn sàng hỗ trợ' : 'VTE Electronics - Ready to Help'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Sound Toggle */}
              <button
                onClick={() => {
                  if (voiceEnabled) {
                    stopSpeaking();
                    setVoiceEnabled(false);
                  } else {
                    setVoiceEnabled(true);
                  }
                }}
                className={`p-2 rounded-lg hover:bg-slate-800 transition-colors ${voiceEnabled ? 'text-cyber' : 'text-gray-500'} cursor-pointer`}
                title={voiceEnabled ? "Mute speech" : "Unmute speech"}
              >
                {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Voice Waves Overlay (if speaking) */}
          {isSpeaking && (
            <div className="bg-cyber/10 border-b border-cyber/15 px-4 py-1.5 flex items-center justify-between gap-3 text-xs text-cyber animate-pulse">
              <div className="flex items-center gap-2">
                <Volume2 size={14} className="animate-bounce" />
                <span>
                  {language === 'vi' ? 'Sofia đang thuyết minh giọng nói...' : 'Sofia is currently speaking...'}
                </span>
              </div>
              <div className="flex gap-1">
                <span className="w-1 h-3.5 bg-cyber rounded-full animate-pulse"></span>
                <span className="w-1 h-4.5 bg-cyber rounded-full animate-pulse [animation-delay:0.1s]"></span>
                <span className="w-1 h-2 bg-cyber rounded-full animate-pulse [animation-delay:0.2s]"></span>
                <span className="w-1 h-4 bg-cyber rounded-full animate-pulse [animation-delay:0.3s]"></span>
              </div>
            </div>
          )}

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-950 via-darkbg to-darkbg scrollbar-thin">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-2.5 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    msg.role === 'user' 
                      ? 'bg-slate-800 border-gray-600 text-gray-200' 
                      : 'bg-slate-950 border-cyber/30 text-cyber'
                  }`}>
                    {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>

                  {/* Message bubble */}
                  <div className="flex flex-col gap-1">
                    <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-cyber text-slate-950 font-medium rounded-tr-none'
                        : 'bg-slate-900 text-gray-200 border border-slate-800 rounded-tl-none shadow-md'
                    }`}>
                      {msg.isLeadForm ? (
                        /* Special Lead Form inside chat */
                        <div className="space-y-3 p-1">
                          <p className="font-semibold text-white">{msg.text}</p>
                          {leadSubmitted ? (
                            <div className="flex items-center gap-2 text-cyber text-xs bg-cyber/10 p-2 rounded-lg border border-cyber/20">
                              <Check size={14} />
                              <span>{language === 'vi' ? 'Gửi yêu cầu thành công!' : 'Submitted successfully!'}</span>
                            </div>
                          ) : (
                            <form onSubmit={submitLead} className="space-y-2 mt-2">
                              <input
                                type="text"
                                placeholder={language === 'vi' ? "Họ và tên của bạn" : "Your full name"}
                                value={leadName}
                                onChange={(e) => setLeadName(e.target.value)}
                                className="w-full text-xs p-2 bg-slate-950 border border-slate-800 rounded text-gray-200 outline-none focus:border-cyber"
                                required
                              />
                              <input
                                type="tel"
                                placeholder={language === 'vi' ? "Số điện thoại / Zalo" : "Phone / Zalo"}
                                value={leadPhone}
                                onChange={(e) => setLeadPhone(e.target.value)}
                                className="w-full text-xs p-2 bg-slate-950 border border-slate-800 rounded text-gray-200 outline-none focus:border-cyber"
                                required
                              />
                              <button
                                type="submit"
                                className="w-full bg-cyber text-slate-950 text-xs font-bold py-1.5 rounded flex items-center justify-center gap-1.5 hover:bg-white transition-all cursor-pointer"
                              >
                                <PhoneCall size={12} />
                                <span>{language === 'vi' ? 'Yêu cầu VTE gọi lại ngay' : 'Request VTE callback'}</span>
                              </button>
                            </form>
                          )}
                        </div>
                      ) : (
                        /* Normal Text with simple formatting support */
                        <div className="whitespace-pre-line text-xs sm:text-sm text-left">
                          {msg.text}
                        </div>
                      )}
                    </div>
                    {/* Timestamp */}
                    <span className={`text-[10px] text-gray-500 self-start ${msg.role === 'user' ? 'self-end' : ''}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* AI thinking state */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-2.5 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-slate-950 border border-cyber/30 text-cyber flex items-center justify-center">
                    <Bot size={14} className="animate-spin" />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyber rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-2 h-2 bg-cyber rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-2 h-2 bg-cyber rounded-full animate-bounce"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ / Prompt Suggestions */}
          {messages.length <= 2 && !isLoading && (
            <div className="p-3 bg-slate-950 border-t border-slate-900/60 flex flex-col gap-1.5 shrink-0 text-left">
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1 px-1 flex items-center gap-1">
                <Sparkles size={10} className="text-cyber" />{' '}
                {language === 'vi' ? 'Câu hỏi mẫu bạn có thể hỏi Sofia:' : 'Sample questions you can ask Sofia:'}
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto pr-1">
                {faqItems.map((faq, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(faq.query)}
                    className="text-[11px] bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyber/30 text-gray-300 hover:text-cyber px-2.5 py-1 rounded-full text-left transition-all truncate max-w-full cursor-pointer"
                  >
                    {faq.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 bg-slate-950 border-t border-cyber/15 flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendMessage(inputValue);
                }
              }}
              disabled={isLoading}
              placeholder={language === 'vi' ? "Hỏi Sofia về RFID vovedu, KHKT, in 3D..." : "Ask Sofia about RFID vovedu, STEM, 3D print..."}
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyber/50 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-gray-200 outline-none transition-all placeholder:text-gray-500"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={isLoading || !inputValue.trim()}
              className="w-10 h-10 bg-cyber disabled:bg-slate-800 text-slate-950 disabled:text-gray-600 rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistant;
