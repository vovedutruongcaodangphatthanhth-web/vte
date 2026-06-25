import React, { useState, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import VteLogo from './VteLogo';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<any>(null);

  const handleSecretClick = () => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }
    clickCountRef.current += 1;
    if (clickCountRef.current >= 5) {
      window.dispatchEvent(new Event('open_telegram_config'));
      clickCountRef.current = 0;
    } else {
      clickTimerRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-950 text-gray-400 py-12 border-t border-slate-900 font-sans">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="mb-6 md:mb-0 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="mb-3">
              <VteLogo size={36} showText={true} />
            </div>
            <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">
              {language === 'vi' ? 'BẠN DÁM NGHĨ – CHÚNG TÔI DÁM LÀM!' : 'YOU DARE TO THINK – WE DARE TO DO!'}
            </p>
            <p className="text-xs text-gray-500 max-w-sm">
              {language === 'vi' 
                ? 'Xưởng sản xuất: Giải Phóng, Hà Nội • Hotline: 0399.347.717 • Chỉnh chu - Minh bạch - Nhiệt huyết.'
                : 'Workshop: Giai Phong, Hanoi • Hotline: 0399.347.717 • Pristine - Transparent - Passionate.'}
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase font-semibold tracking-wider">
            <a href="#smart-school" className="hover:text-cyber transition-colors">Smart School</a>
            <a href="#ai-solutions" className="hover:text-cyber transition-colors">AI Solutions</a>
            <a href="#iot-environment" className="hover:text-cyber transition-colors">IoT & Environment</a>
            <a href="#stem-khkt" className="hover:text-cyber transition-colors">
              {language === 'vi' ? 'Hỗ trợ KHKT/STEM' : 'Science Fair/STEM'}
            </a>
            <a href="https://linkbio.co/ngovjnh" target="_blank" rel="noopener noreferrer" className="hover:text-cyber transition-colors flex items-center gap-1">
              Linkbio <ExternalLink size={11} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-slate-900/60 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500">
          <div className="space-y-1.5 text-center md:text-left">
            <p 
              onClick={handleSecretClick}
              className="text-gray-600 text-[11px] cursor-pointer select-none"
              title={language === 'vi' ? 'Sở hữu bởi VTE' : 'Owned by VTE'}
            >
              &copy; {new Date().getFullYear()} {language === 'vi' ? 'Điện tử VTE. Tất cả các quyền được bảo lưu.' : 'VTE Electronics. All rights reserved.'}
            </p>
            <p className="text-[10px] text-gray-600 max-w-xl leading-relaxed">
              {language === 'vi' 
                ? 'Hệ thống được thiết kế và chế tạo tối ưu bởi VinhNgo. Quy trình tích hợp chuẩn hóa từ khâu phác thảo cơ khí 3D, thiết kế sơ đồ nguyên lý mạch PCB Altium, đóng gói khối pin sạc thông minh cho tới lập trình nhúng phần cứng & phần mềm điều khiển.'
                : 'System optimally designed and manufactured by VinhNgo. Standardized integration from 3D mechanical drafting, Altium PCB layout, smart lithium battery packaging, to embedded firmware and software control.'}
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-1.5 shrink-0">
            <a 
              href="https://linkbio.co/ngovjnh" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cyber/10 hover:bg-cyber text-cyber hover:text-slate-950 border border-cyber/20 hover:border-transparent rounded-lg transition-all font-mono font-bold text-[10px] uppercase tracking-wider shadow-[0_0_10px_rgba(0,204,255,0.05)] cursor-pointer"
            >
              <span>Powered by VinhNgo</span>
              <ExternalLink size={10} />
            </a>
            <span className="text-[9px] text-gray-600 font-mono tracking-widest uppercase">
              Bespoke Hardware & Web Craft
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
