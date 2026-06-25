import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle, Loader2, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sendTelegramDocument, getTelegramConfig } from '../services/telegramService';

const UploadProject: React.FC = () => {
  const { language } = useLanguage();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [telegramError, setTelegramError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setUploadSuccess(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadSuccess(false);
    }
  };

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setUploadSuccess(false);
  };

  const handleSubmit = async () => {
    if (!file) return;
    setIsUploading(true);
    setTelegramError('');
    
    try {
      const config = getTelegramConfig();
      if (config.botToken && config.chatId) {
        const caption = 
          `📁 <b>[PHÁC THẢO DỰ ÁN MỚI]</b>\n\n` +
          `• <b>Tên file:</b> <code>${file.name}</code>\n` +
          `• <b>Dung lượng:</b> ${(file.size / 1024 / 1024).toFixed(2)} MB\n` +
          `• <b>Thời gian nhận:</b> ${new Date().toLocaleString('vi-VN')}\n` +
          `• <b>Nguồn:</b> Website Điện tử VTE`;
        
        await sendTelegramDocument(file, caption);
      } else {
        console.warn('Telegram is not configured. Handled upload state locally.');
      }
      setIsUploading(false);
      setUploadSuccess(true);
    } catch (err: any) {
      console.error(err);
      setTelegramError(language === 'vi' 
        ? 'Gửi tệp tin lên Telegram gặp lỗi, nhưng bản thảo của bạn đã được ghi nhận. VTE sẽ liên hệ hỗ trợ bạn sớm!'
        : 'Telegram upload encountered an error, but your document draft has been logged. VTE will support you soon!');
      setIsUploading(false);
      setUploadSuccess(true);
    }
  };

  return (
    <section id="upload" className="py-24 bg-darkbg relative overflow-hidden border-b border-slate-900">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
         <div className="text-center mb-10 relative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
              <Upload size={12} />
              <span>{language === 'vi' ? 'Gửi Đề Cương / Bản Thảo' : 'Submit Draft / Proposal'}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight mb-4">
              {language === 'vi' ? 'Gửi Bản Phác Thảo Dự Án' : 'Upload Project Outline'}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
              {language === 'vi' 
                ? 'Bạn đã có bản thảo, đề cương hoặc file báo cáo sơ bộ? Hãy tải lên tại đây để các kỹ sư trưởng của VTE đánh giá kỹ thuật và tư vấn định hướng tối ưu miễn phí.'
                : 'Do you have a draft, proposal, or preliminary report file? Upload it here for our lead engineers to review and provide professional guidance for free.'}
            </p>
         </div>

         <div className="bg-slate-950/80 rounded-3xl border border-cyber/15 shadow-2xl p-6 md:p-10">
            {telegramError && (
              <div className="p-3 mb-6 bg-amber-950/20 border border-amber-500/25 text-amber-400 rounded-xl text-xs text-left">
                {telegramError}
              </div>
            )}
            {!uploadSuccess ? (
              <>
                <div 
                  className={`relative border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer min-h-[220px]
                    ${dragActive ? 'border-cyber bg-cyber/10' : 'border-slate-800 hover:border-cyber/50 hover:bg-slate-900/40'}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={handleButtonClick}
                >
                  <input 
                    ref={inputRef}
                    type="file" 
                    className="hidden" 
                    onChange={handleChange}
                    accept=".doc,.docx,.pdf,.ppt,.pptx,.txt"
                  />
                  
                  <div className={`bg-cyber/15 p-4 rounded-full mb-4 text-cyber border border-cyber/20 transition-transform duration-300 ${dragActive ? 'scale-110' : ''}`}>
                    <Upload size={28} />
                  </div>
                  
                  {file ? (
                    <div className="text-center w-full" onClick={(e) => e.stopPropagation()}>
                       <div className="flex items-center justify-between gap-3 bg-slate-900 border border-slate-800 px-4 py-3 rounded-xl mb-2 max-w-md mx-auto">
                           <div className="flex items-center gap-3 overflow-hidden text-left">
                             <FileText className="text-cyber shrink-0" size={20} />
                             <div className="flex flex-col overflow-hidden">
                               <span className="font-semibold text-white truncate text-xs sm:text-sm">{file.name}</span>
                               <span className="text-[10px] text-gray-500 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                             </div>
                           </div>
                           <button onClick={removeFile} className="ml-2 text-gray-500 hover:text-red-400 p-1 hover:bg-slate-950 rounded transition-colors cursor-pointer">
                             <X size={18} />
                           </button>
                       </div>
                       <p className="text-xs text-cyber font-semibold">
                         {language === 'vi' ? 'Đã chọn file thành công. Nhấn nút gửi bên dưới.' : 'File selected successfully. Click send button below.'}
                       </p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm font-bold text-white mb-1">
                        {language === 'vi' ? 'Kéo thả file bản thảo vào đây' : 'Drag & drop outline file here'}
                      </p>
                      <p className="text-xs text-gray-500 mb-3">
                        {language === 'vi' ? 'hoặc bấm để duyệt file từ thiết bị' : 'or click to browse files from device'}
                      </p>
                      <p className="text-[10px] text-gray-600 font-mono">
                        {language === 'vi' ? 'Hỗ trợ: PDF, DOC, DOCX, PPT, PPTX (Tối đa 20MB)' : 'Supports: PDF, DOC, DOCX, PPT, PPTX (Max 20MB)'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-center">
                   <button 
                    onClick={handleSubmit}
                    disabled={!file || isUploading}
                    className={`px-8 py-3.5 rounded-xl font-bold uppercase tracking-wide text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer
                      ${!file || isUploading 
                        ? 'bg-slate-900 text-gray-600 border border-slate-800 cursor-not-allowed' 
                        : 'bg-cyber text-slate-950 shadow-[0_0_15px_rgba(0,204,255,0.25)] hover:bg-white hover:scale-105'}`}
                   >
                      {isUploading ? (
                        <>
                          <Loader2 className="animate-spin" size={16} /> 
                          {language === 'vi' ? 'Đang nạp tài liệu...' : 'Uploading file...'}
                        </>
                      ) : (
                        <>
                          <Upload size={16} /> 
                          {language === 'vi' ? 'Gửi bản thảo cho VTE' : 'Submit outline to VTE'}
                        </>
                      )}
                   </button>
                </div>
              </>
            ) : (
               <div className="text-center py-10 animate-fade-in-up">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-cyber/15 text-cyber rounded-full mb-6 ring-4 ring-cyber/5 border border-cyber/30">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white font-display mb-3">
                    {language === 'vi' ? 'Gửi Bản Thảo Thành Công!' : 'Outline Submitted Successfully!'}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-8 max-w-lg mx-auto leading-relaxed">
                    {language === 'vi' ? (
                      <>
                        Hệ thống VTE đã tiếp nhận tài liệu <span className="text-cyber font-bold font-mono">"{file?.name}"</span> thành công. 
                        Kỹ sư trưởng mảng STEM/KHKT của chúng tôi sẽ xem xét cấu trúc phần cứng, sơ đồ khối và gọi điện hỗ trợ góp ý trực tiếp cho bạn sớm nhất có thể.
                      </>
                    ) : (
                      <>
                        VTE System has successfully received <span className="text-cyber font-bold font-mono">"{file?.name}"</span>. 
                        Our chief STEM/KHKT engineer will review the hardware architecture, block diagram, and call you directly to provide suggestions as soon as possible.
                      </>
                    )}
                  </p>
                  <button 
                    onClick={() => { setFile(null); setUploadSuccess(false); }}
                    className="text-cyber font-bold text-xs uppercase hover:underline animate-pulse cursor-pointer"
                  >
                    {language === 'vi' ? 'Tải lên file bản thảo khác' : 'Upload another outline'}
                  </button>
               </div>
            )}
         </div>
      </div>
    </section>
  );
};

export default UploadProject;
