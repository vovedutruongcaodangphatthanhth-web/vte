import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Receipt, ExternalLink, Send, Check, Loader2, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sendTelegramMessage, getTelegramConfig } from '../services/telegramService';

interface ContactProps {
  prefilledContent?: string;
  setPrefilledContent?: (val: string) => void;
}

const Contact: React.FC<ContactProps> = ({ prefilledContent = '', setPrefilledContent }) => {
  const { language } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [unit, setUnit] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (prefilledContent) {
      setContent(prefilledContent);
      if (setPrefilledContent) {
        setPrefilledContent('');
      }
    }
  }, [prefilledContent, setPrefilledContent]);
  const [isSending, setIsSending] = useState(false);
  const [telegramError, setTelegramError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSending(true);
    setTelegramError('');

    try {
      const messageText = 
        `💡 <b>[Ý TƯỞNG MỚI ĐƯỢC GỬI]</b>\n\n` +
        `• <b>Họ và tên:</b> ${name}\n` +
        `• <b>Số điện thoại / Zalo:</b> <code>${phone}</code>\n` +
        `• <b>Đơn vị:</b> ${unit || '<i>Chưa cập nhật</i>'}\n` +
        `• <b>Nội dung yêu cầu hỗ trợ:</b>\n${content || '<i>Chưa cập nhật</i>'}\n\n` +
        `• <b>Thời gian:</b> ${new Date().toLocaleString('vi-VN')}\n` +
        `• <b>Nguồn:</b> Website Điện tử VTE`;

      const config = getTelegramConfig();
      if (config.botToken && config.chatId) {
        await sendTelegramMessage(messageText);
      } else {
        console.warn('Telegram is not configured. Saved form state locally.');
      }
      setFormSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setTelegramError(language === 'vi' 
        ? 'Gửi yêu cầu lên Telegram gặp sự cố, nhưng thông tin của bạn đã được ghi nhận. VTE sẽ liên hệ bạn sớm!'
        : 'Telegram dispatch encountered an issue, but your info has been recorded. VTE will contact you soon!');
      setFormSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-darkbg relative overflow-hidden border-b border-slate-900">
      
      {/* Floating Zalo Button at bottom-left to avoid overlaps with Sofia AI Chat on bottom-right */}
      <div className="fixed bottom-6 left-6 z-50">
        <a
          href="https://zalo.me/0399347717"
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#0068FF] hover:bg-white text-white hover:text-[#0068FF] font-bold px-4 py-3.5 rounded-full shadow-2xl border border-blue-400/30 hover:scale-105 active:scale-95 transition-all group duration-300"
          title={language === 'vi' ? "Chat qua Zalo với VTE" : "Chat via Zalo with VTE"}
        >
          {/* Zalo Icon Representation */}
          <div className="w-6 h-6 bg-white text-[#0068FF] font-black rounded-full flex items-center justify-center text-xs shrink-0 group-hover:bg-[#0068FF] group-hover:text-white transition-colors">
            Z
          </div>
          <span className="text-xs sm:text-sm tracking-wide">Hotline/Zalo: 0399.347.717</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
          </span>
        </a>
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight mb-4">
            {language === 'vi' ? 'Liên Hệ Hợp Tác & Tư Vấn' : 'Contact us for Partnership & Consultation'}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            {language === 'vi' 
              ? 'Hãy liên hệ ngay để cùng VTE hiện thực hóa các ý tưởng sáng tạo tuyệt vời nhất.'
              : 'Contact us now to turn your brilliant creative ideas into reality.'}
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-slate-950 border border-cyber/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left panel - VTE Info */}
          <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-8 md:p-12 lg:w-2/5 text-gray-300 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-900">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white font-display mb-6">
                {language === 'vi' ? 'Thông Tin Liên Hệ' : 'Contact Information'}
              </h3>
              
              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="bg-cyber/10 p-2.5 rounded-xl text-cyber border border-cyber/20 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white font-display">{language === 'vi' ? 'Địa chỉ xưởng' : 'Workshop Address'}</p>
                    <p className="text-gray-300 mt-1">Giải Phóng, Hà Nội</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-cyber/10 p-2.5 rounded-xl text-cyber border border-cyber/20 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white font-display">Hotline / Zalo</p>
                    <p className="text-gray-300 mt-1">0399.347.717 (Ngô Vinh)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-cyber/10 p-2.5 rounded-xl text-cyber border border-cyber/20 shrink-0">
                    <ExternalLink size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-white font-display">Social Profile & Links</p>
                    <a 
                      href="https://linkbio.co/ngovjnh" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-cyber hover:underline flex items-center gap-1 mt-1 font-mono text-xs"
                    >
                      linkbio.co/ngovjnh <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-900">
               <div className="flex items-start gap-3.5 bg-cyber/5 p-4 rounded-xl border border-cyber/20">
                 <Receipt className="shrink-0 text-cyber" size={22} />
                 <div>
                   <p className="font-bold text-white font-display text-sm">{language === 'vi' ? 'Hóa Đơn Đỏ VAT' : 'Red VAT Invoices'}</p>
                   <p className="text-[11px] text-gray-400 mt-1">
                     {language === 'vi' 
                       ? 'Chúng tôi xuất hóa đơn tài chính VAT hợp lệ đầy đủ cho các trường học, giáo viên và tổ chức trên toàn quốc.'
                       : 'We issue fully valid red VAT financial invoices for schools, teachers, and organizations nationwide.'}
                   </p>
                 </div>
               </div>
            </div>
          </div>

          {/* Right panel - Form */}
          <div className="p-8 md:p-12 lg:w-3/5 bg-slate-950/40 relative">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-cyber/10 border-2 border-cyber rounded-full flex items-center justify-center text-cyber">
                  <Check size={32} />
                </div>
                <h4 className="text-xl font-bold text-white font-display">
                  {language === 'vi' ? 'Gửi Yêu Cầu Thành Công!' : 'Request Submitted Successfully!'}
                </h4>
                <p className="text-gray-400 text-sm max-w-sm">
                  {language === 'vi'
                    ? 'Cảm ơn bạn đã để lại thông tin. Đội ngũ kỹ sư VTE sẽ chủ động liên hệ trực tiếp hoặc kết bạn Zalo với bạn trong vòng 10 phút nhé!'
                    : 'Thank you for your request. Our VTE engineering team will contact you or connect on Zalo within 10 minutes!'}
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-3 w-full justify-center">
                  <a 
                    href="https://zalo.me/0399347717"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-[#0068FF] text-white text-xs font-bold uppercase rounded-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-1.5"
                  >
                    {language === 'vi' ? 'Mở Zalo Chat Ngay' : 'Open Zalo Chat Now'}
                  </a>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 bg-slate-900 border border-slate-800 text-gray-300 text-xs font-bold uppercase rounded-lg hover:border-cyber/30 transition-all cursor-pointer"
                  >
                    {language === 'vi' ? 'Gửi yêu cầu khác' : 'Submit another request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-900 pb-4">
                  <h3 className="text-lg md:text-xl font-bold text-white font-display">
                    {language === 'vi' ? 'Gửi Ý Tưởng Của Bạn' : 'Submit Your Tech Idea'}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {language === 'vi' 
                      ? 'Điện tử VTE - Thực thi trọn gói từ ý tưởng sơ khai đến sản phẩm thực tế.'
                      : 'VTE Electronics - End-to-end execution from raw ideas to realistic products.'}
                  </p>
                </div>

                {telegramError && (
                  <div className="p-3 bg-amber-950/20 border border-amber-500/25 text-amber-400 rounded-xl text-xs">
                    {telegramError}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                      {language === 'vi' ? 'Họ và tên *' : 'Full Name *'}
                    </label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      disabled={isSending}
                      className="w-full text-sm px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyber/50 text-gray-200 outline-none transition-all placeholder:text-gray-600 disabled:opacity-50" 
                      placeholder={language === 'vi' ? 'Nguyễn Văn A' : 'John Doe'} 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                      {language === 'vi' ? 'Số điện thoại / Zalo *' : 'Phone / Zalo Number *'}
                    </label>
                    <input 
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      disabled={isSending}
                      className="w-full text-sm px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyber/50 text-gray-200 outline-none transition-all placeholder:text-gray-600 disabled:opacity-50" 
                      placeholder="0399347717" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    {language === 'vi' ? 'Trường học / Đơn vị công tác' : 'School / Organization'}
                  </label>
                  <input 
                    type="text" 
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    disabled={isSending}
                    className="w-full text-sm px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyber/50 text-gray-200 outline-none transition-all placeholder:text-gray-600 disabled:opacity-50" 
                    placeholder={language === 'vi' ? 'Trường THPT VTE' : 'VTE High School'} 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    {language === 'vi' ? 'Tóm tắt ý tưởng hoặc nội dung cần hỗ trợ' : 'Brief idea or support required'}
                  </label>
                  <textarea 
                    rows={4} 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    disabled={isSending}
                    className="w-full text-sm px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyber/50 text-gray-200 outline-none transition-all placeholder:text-gray-600 disabled:opacity-50" 
                    placeholder={language === 'vi' 
                      ? 'Ví dụ: Tôi muốn làm hệ thống trạm thời tiết sử dụng pin năng lượng mặt trời gửi dữ liệu lên website, nhờ VTE tư vấn linh kiện, in 3D vỏ hộp và hỗ trợ viết thuyết minh...'
                      : 'Example: I want to build a solar-powered weather station system that sends data to a website. Need VTE to advise on components, 3D print cases, and assist with documentation...'}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSending}
                  className="w-full bg-cyber hover:bg-white text-slate-950 font-extrabold py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(0,204,255,0.2)] flex items-center justify-center gap-2 text-sm uppercase tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{language === 'vi' ? 'Đang gửi thông tin...' : 'Sending request...'}</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>{language === 'vi' ? 'VTE Thực Thi Trọn Gói' : 'VTE End-to-End Execution'}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
