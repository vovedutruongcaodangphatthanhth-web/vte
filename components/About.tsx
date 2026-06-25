import React from 'react';
import { CheckCircle2, ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const formatImgUrl = (url: string): string => {
  if (!url) return '';
  const trimmed = url.trim();
  
  // If already a direct i.postimg.cc link, return as-is
  if (trimmed.includes('i.postimg.cc/')) {
    return trimmed;
  }
  
  // Convert any non-direct postimg.cc, postimages.org or postimg.org link to direct link
  if (trimmed.includes('postimg.cc/') || trimmed.includes('postimages.org/') || trimmed.includes('postimg.org/')) {
    const parts = trimmed.split('/');
    const hostIndex = parts.findIndex(p => p.includes('postimg.cc') || p.includes('postimages.org') || p.includes('postimg.org'));
    if (hostIndex !== -1 && parts[hostIndex + 1]) {
      const code = parts[hostIndex + 1];
      if (/^[A-Za-z0-9]+$/.test(code)) {
        return `https://i.postimg.cc/${code}/image.jpg`;
      }
    }
  }
  return trimmed;
};

const About: React.FC = () => {
  const { language } = useLanguage();

  const values = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-cyber" />,
      title: language === 'vi' ? "Minh bạch tuyệt đối" : "Absolute Transparency",
      desc: language === 'vi' 
        ? "Xuất hóa đơn đỏ VAT hợp lệ, hỗ trợ mọi thủ tục hành chính, báo giá công khai rõ ràng cho nhà trường."
        : "Issue valid red VAT invoices, support all administrative procedures, and provide clear public quotes for schools."
    },
    {
      icon: <Award className="w-6 h-6 text-cyber" />,
      title: language === 'vi' ? "Chỉnh chu trong từng khâu" : "Meticulous in Every Stage",
      desc: language === 'vi'
        ? "Từ ý tưởng lý thuyết đến mô hình 3D, gia công mạch in PCB thực tế và đóng pin chuyên nghiệp, sản phẩm có độ tinh xảo cao."
        : "From theoretical ideas to 3D models, physical PCB printed circuit manufacturing, and professional custom battery assembly, ensuring high product refinement."
    },
    {
      icon: <Heart className="w-6 h-6 text-cyber" />,
      title: language === 'vi' ? "Nhiệt huyết đồng hành" : "Passion in Mentoring",
      desc: language === 'vi'
        ? "Hỗ trợ trọn gói A-Z. Sẵn sàng giải đáp kỹ thuật 24/7 và đồng hành cùng học sinh đến ngày bảo vệ đề tài."
        : "A-Z end-to-end support. Ready for 24/7 technical assistance, mentoring students up to their project presentation day."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#060b13] relative overflow-hidden border-b border-slate-900">
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-slate-900/40"></div>
      <div className="absolute top-0 right-1/4 w-px h-full bg-slate-900/40"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-cyber/20 shadow-[0_0_30px_rgba(0,204,255,0.05)]">
              <img 
                src={formatImgUrl("https://i.postimg.cc/G2cHTwsx/1782386483350-2074044646378298811-8414016855830935991-444676230cd5a42933f26ece450ee511.jpg")} 
                alt="VTE Electronics workshop" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700 min-h-[400px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060b13] via-transparent to-transparent flex items-end p-8">
                <p className="text-white font-display font-semibold text-lg border-l-2 border-cyber pl-3">
                  Slogan: "{language === 'vi' ? 'BẠN DÁM NGHĨ – CHÚNG TÔI DÁM LÀM!' : 'YOU DARE TO DREAM - WE DARE TO BUILD!'}"
                </p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 bg-slate-950 p-5 rounded-2xl shadow-2xl border border-cyber/20 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="bg-cyber/10 p-2.5 rounded-xl text-cyber">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    {language === 'vi' ? 'Hỗ trợ dự án' : 'Project Support'}
                  </p>
                  <p className="text-sm font-bold text-white font-display">
                    {language === 'vi' ? 'Tỉ Lệ Đạt Giải Cực Cao' : 'Ultra-High Win Rate'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
              <Sparkles size={12} />
              <span>{language === 'vi' ? 'UY TÍN HÀNG ĐẦU' : 'LEADING PRESTIGE'}</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display tracking-tight mb-6">
              {language === 'vi' ? 'Đối Tác Tin Cậy Của Các Nhà Sáng Tạo Trẻ & Trường Học' : 'Trusted Partner of Young Creators & Schools'}
            </h2>
            
            <p className="text-gray-300 mb-8 leading-relaxed text-sm md:text-base">
              {language === 'vi' 
                ? 'Điện tử VTE tự hào là bệ phóng công nghệ uy tín nhất dành cho các dự án nghiên cứu Khoa học Kỹ thuật (KHKT), STEM và Sáng tạo thanh thiếu niên nhi đồng. Với giá trị cốt lõi Chỉnh chu – Minh bạch – Nhiệt huyết, chúng tôi không ngừng cải tiến và đưa các giải pháp thực tiễn vào học đường nhằm chắp cánh cho những ước mơ công nghệ Việt Nam.'
                : 'VTE Electronics is proud to be the most prestigious technology springboard for Science and Engineering (STEM) and Youth Innovation research projects. Guided by our core values: Meticulousness - Transparency - Passion, we constantly innovate and implement realistic educational solutions to nurture Vietnamese technology dreams.'
              }
            </p>

            <div className="space-y-6">
              {values.map((val, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 bg-slate-950/60 rounded-xl border border-slate-900 hover:border-cyber/20 transition-all duration-300">
                  <div className="bg-cyber/10 p-3 rounded-xl shrink-0 text-cyber border border-cyber/20">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white font-display mb-1">{val.title}</h4>
                    <p className="text-gray-300 text-xs md:text-sm leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;