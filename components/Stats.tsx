import React from 'react';
import { Trophy, Medal, Award, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Stats: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="stats" className="py-20 bg-slate-950 text-white relative overflow-hidden border-b border-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #00CCFF 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          <div className="p-4 bg-[#0a0f19]/60 border border-slate-900 hover:border-cyber/30 rounded-2xl transition-all duration-300 shadow-xl">
            <div className="flex justify-center mb-4 text-cyber">
              <Trophy size={40} className="animate-pulse" />
            </div>
            <div className="text-3xl md:text-4xl font-bold font-display text-white mb-2">100+</div>
            <div className="text-gray-300 text-xs sm:text-sm font-medium">
              {language === 'vi' ? 'Giải KHKT / STEM 3 năm' : 'STEM/KHKT Awards in 3 Yrs'}
            </div>
          </div>

          <div className="p-4 bg-[#0a0f19]/60 border border-slate-900 hover:border-cyber/30 rounded-2xl transition-all duration-300 shadow-xl">
            <div className="flex justify-center mb-4 text-cyber">
              <Medal size={40} />
            </div>
            <div className="text-3xl md:text-4xl font-bold font-display text-cyber mb-2">25</div>
            <div className="text-gray-300 text-xs sm:text-sm font-medium mb-1">
              {language === 'vi' ? 'Dự Án Đạt Giải 2025' : 'Winning Projects in 2025'}
            </div>
            <div className="text-[10px] text-gray-500 font-medium">
              {language === 'vi' 
                ? '(3 giải Quốc gia, 22 giải Tỉnh/TP)' 
                : '(3 National, 22 Provincial/City)'}
            </div>
          </div>

          <div className="p-4 bg-[#0a0f19]/60 border border-slate-900 hover:border-cyber/30 rounded-2xl transition-all duration-300 shadow-xl">
            <div className="flex justify-center mb-4 text-cyber">
              <FileText size={40} />
            </div>
            <div className="text-3xl md:text-4xl font-bold font-display text-white mb-2">100%</div>
            <div className="text-gray-300 text-xs sm:text-sm font-medium">
              {language === 'vi' ? 'Hóa Đơn Đỏ VAT Minh Bạch' : 'Transparent Red VAT Invoices'}
            </div>
          </div>

          <div className="p-4 bg-[#0a0f19]/60 border border-slate-900 hover:border-cyber/30 rounded-2xl transition-all duration-300 shadow-xl">
            <div className="flex justify-center mb-4 text-cyber">
              <Award size={40} />
            </div>
            <div className="text-3xl md:text-4xl font-bold font-display text-white mb-2">24/7</div>
            <div className="text-gray-300 text-xs sm:text-sm font-medium">
              {language === 'vi' ? 'Sofia AI Hỗ Trợ Đề Tài' : 'Sofia AI Topic Support'}
            </div>
          </div>

        </div>
        
        <div className="mt-12 text-center">
          <p className="text-sm md:text-base text-gray-300 italic">
            {language === 'vi' 
              ? '"Sản phẩm thực tế - Kỹ thuật đỉnh cao - Đạt chuẩn khoa học"' 
              : '"Realistic products - Advanced engineering - Science standards"'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stats;