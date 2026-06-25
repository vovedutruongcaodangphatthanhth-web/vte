import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Award, Radio, CloudSun, Eye, Terminal, Sparkles, BookOpen, Printer, Server, Zap, ShieldCheck, Settings, X } from 'lucide-react';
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

const DEFAULT_IMAGES: Record<number, string> = {
  0: "https://i.postimg.cc/v89ys6Vg/1782382927412-2074044646378298811-8414016855830935991-2b8b0ddffec64d4df790d8942d388663.jpg",
  1: "https://i.postimg.cc/v89ys6VB/1782382927394-2074044646378298811-8414016855830935991-3204fecb0bd9c84a8bcce8539fa6b9ab.jpg",
  2: "https://i.postimg.cc/1XkmHp2J/1782385052474-2074044646378298811-8414016855830935991-614ed007228660609a74cadd9d303748.jpg",
  3: "https://i.postimg.cc/9XT2hq7D/1782382927376-2074044646378298811-8414016855830935991-3af23d3341f1a17d077c2c713f13cfb1.jpg"
};

interface ServicesProps {
  onSelectService?: (val: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<number>(0);
  
  const [serviceImages, setServiceImages] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('vte_service_images');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Format all loaded URLs to ensure direct Postimg links
        const formatted: Record<number, string> = {};
        Object.keys(parsed).forEach((key) => {
          const id = Number(key);
          formatted[id] = formatImgUrl(parsed[key]);
        });
        return { ...DEFAULT_IMAGES, ...formatted };
      } catch (e) {
        return DEFAULT_IMAGES;
      }
    }
    return DEFAULT_IMAGES;
  });

  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
  const [tempImageUrl, setTempImageUrl] = useState<string>('');
  const popupRef = useRef<HTMLDivElement>(null);

  // Close popup on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setEditingServiceId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSaveServiceImage = (e: React.FormEvent, id: number) => {
    e.preventDefault();
    const formatted = formatImgUrl(tempImageUrl.trim()) || DEFAULT_IMAGES[id];
    const updated = { ...serviceImages, [id]: formatted };
    setServiceImages(updated);
    localStorage.setItem('vte_service_images', JSON.stringify(updated));
    setEditingServiceId(null);
  };

  useEffect(() => {
    // Check initial hash on mount
    const hash = window.location.hash.substring(1);
    const initialMatched = modules.find(m => m.anchor === hash);
    if (initialMatched) {
      setActiveTab(initialMatched.id);
    }

    const handleTabChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const anchor = customEvent.detail;
      const matchedMod = modules.find(m => m.anchor === anchor);
      if (matchedMod) {
        setActiveTab(matchedMod.id);
        
        // Scroll smoothly to services section first, then the specific subcomponent
        setTimeout(() => {
          const el = document.getElementById('services');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      }
    };

    window.addEventListener('vte_change_service_tab', handleTabChange);
    return () => {
      window.removeEventListener('vte_change_service_tab', handleTabChange);
    };
  }, [language]);

  const modules = [
    {
      id: 0,
      anchor: "smart-school",
      icon: <Radio className="w-8 h-8 text-cyber" />,
      title: "Smart School",
      subtitle: language === 'vi' ? "Giải Pháp Điểm Danh Học Đường Đồng Bộ vovedu" : "School Attendance Solution Integrated with vovedu",
      tagline: "RFID Schoolx Attendance System",
      description: language === 'vi' 
        ? "Hệ thống điểm danh học sinh thông minh bằng thẻ RFID gắn tường, đồng bộ dữ liệu trực tiếp với hệ thống quản lý vovedu của trường học. Giúp nhà trường quản lý sĩ số tự động, minh bạch và an toàn."
        : "Smart RFID-based wall-mounted student attendance system, seamlessly synchronized with vovedu school management software. Assisting schools with transparent, automated, and secure attendance tracking.",
      specs: [
        { label: language === 'vi' ? "Thiết bị điểm danh" : "Attendance Device", value: language === 'vi' ? "Schoolx gắn tường siêu bền, vỏ chống va đập" : "Ultra-durable wall-mounted Schoolx, anti-shock shell" },
        { label: language === 'vi' ? "Tần số đọc thẻ" : "RFID Card Frequency", value: language === 'vi' ? "RFID 13.56MHz độ nhạy cực cao, quét <0.5s" : "High sensitivity RFID 13.56MHz, scans <0.5s" },
        { label: language === 'vi' ? "Công nghệ in thẻ" : "Card Printing Tech", value: language === 'vi' ? "Máy in thẻ nhựa Evolis Primacy Single cao cấp" : "Premium Evolis Primacy Single plastic card printer" },
        { label: language === 'vi' ? "Tích hợp đồng bộ" : "Integration & Sync", value: language === 'vi' ? "Đồng bộ thời gian thực với nền tảng vovedu" : "Real-time sync with vovedu platform" }
      ],
      details: [
        language === 'vi' ? "Hỗ trợ cấu hình, chuyển giao trọn gói thiết bị đọc thẻ thông minh cho trường học." : "Full configuration & transfer support of smart card reader devices for schools.",
        language === 'vi' ? "Thiết kế và in ấn thẻ nhựa học sinh cá nhân hóa bằng máy in thẻ Evolis chuyên dụng." : "Design and personalized printing of student plastic cards using specialized Evolis printer.",
        language === 'vi' ? "Gửi tin nhắn thông báo tự động cho phụ huynh ngay khi học sinh điểm danh thành công." : "Send automated notification messages to parents instantly upon successful scan."
      ],
      visualMock: (
        <div className="bg-slate-950 p-6 rounded-2xl border border-cyber/20 flex flex-col gap-4 relative overflow-hidden">
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <span className="text-xs font-mono text-cyber">SCHOOLX_TERMINAL_01</span>
            <span className="px-2 py-0.5 text-[9px] bg-green-500/15 border border-green-500/30 text-green-500 rounded font-mono">ONLINE</span>
          </div>
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 bg-cyber/10 rounded-xl flex items-center justify-center border border-cyber/30 shrink-0 text-cyber animate-pulse">
              <Radio size={24} />
            </div>
            <div>
              <p className="text-xs font-mono text-gray-500">Scan Student Card</p>
              <h4 className="text-sm font-bold text-white font-display">RFID 13.56MHz Active</h4>
            </div>
          </div>
          {/* Card Mockup */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow-lg relative group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-950 rounded-md border border-slate-800 flex items-center justify-center text-cyber font-mono font-bold text-xs">VTE</div>
              <div>
                <p className="text-xs font-bold text-white font-display">NGUYỄN VĂN A</p>
                <p className="text-[10px] font-mono text-gray-400">ID: 2026135609</p>
              </div>
            </div>
            <Printer size={16} className="text-gray-500" />
            <div className="absolute inset-0 bg-cyber/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
          </div>
          <div className="flex justify-between text-[11px] font-mono text-gray-500">
            <span>Server: vovedu.vn</span>
            <span>Latency: 12ms</span>
          </div>
        </div>
      )
    },
    {
      id: 1,
      anchor: "ai-solutions",
      icon: <Server className="w-8 h-8 text-cyber" />,
      title: language === 'vi' ? "AI & Tự động hóa" : "AI & Automation",
      subtitle: language === 'vi' ? "Nền Tảng AI Agent & Báo Chí Tự Động Toàn Diện" : "Comprehensive AI Agent & Automated Journalism Platforms",
      tagline: "Gemini AI Automation Platforms",
      description: language === 'vi'
        ? "Ứng dụng các mô hình ngôn ngữ lớn tiên tiến nhất từ Gemini AI nhằm tự động hóa luồng làm việc của doanh nghiệp, tòa soạn báo và các cơ quan hành chính. Giải pháp bứt phá hiệu suất công việc."
        : "Applying state-of-the-art Large Language Models from Gemini AI to automate workflows for enterprises, newspapers, and administrative units. Breakthrough productivity solution.",
      specs: [
        { label: language === 'vi' ? "AI Báo Chí Tự Động" : "AI Automated Journalism", value: language === 'vi' ? "Tự động quét, viết tin, biên dịch và đăng tải đa kênh" : "Auto sweep, draft, translate, and cross-channel publish" },
        { label: "AI Agent Coding", value: language === 'vi' ? "Trợ lý viết code, sửa lỗi, tạo mã nguồn tự động" : "Assists code generation, bug fixing, automatic development" },
        { label: "Workflow Automation", value: language === 'vi' ? "Tự động hóa tác vụ Excel, Email, báo cáo định kỳ" : "Automate Excel tasks, emails, and periodic reports" },
        { label: language === 'vi' ? "Nền tảng vận hành" : "Operational Core", value: language === 'vi' ? "Công nghệ VOV AI, trợ lý ảo thông minh vượt trội" : "VOV AI tech, outstanding smart virtual assistant" }
      ],
      details: [
        language === 'vi' ? "Thiết lập các trợ lý AI chuyên biệt cho từng bộ phận (Hành chính, Marketing, Kỹ thuật)." : "Set up customized AI assistants for departments (Admin, Marketing, Tech).",
        language === 'vi' ? "Triển khai hệ thống tự động soạn thảo tin tức, chuyển đổi văn bản sang giọng nói (TTS)." : "Deploy automatic news drafting and text-to-speech (TTS) synthesis systems.",
        language === 'vi' ? "Xây dựng chatbot Sofia thế hệ mới trả lời tự động và phân loại lead thông minh." : "Build next-gen Sofia chatbot to handle auto-responses and smart lead categorization."
      ],
      visualMock: (
        <div className="bg-slate-950 p-6 rounded-2xl border border-cyber/20 flex flex-col gap-4 relative overflow-hidden">
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <span className="text-xs font-mono text-cyber">VOV_AI_AGENT_CORE</span>
            <span className="px-2 py-0.5 text-[9px] bg-cyber/10 border border-cyber/30 text-cyber rounded font-mono">ACTIVE</span>
          </div>
          <div className="space-y-3">
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 text-[11px] font-mono text-gray-400 text-left">
              <span className="text-cyber">System prompt loaded:</span> "Bạn là phóng viên viết bài tự động..."
            </div>
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 text-[11px] font-mono text-green-400 text-left">
              <span>✓ Generated 1,200 words news article in 4.2s</span>
            </div>
            <div className="flex justify-between text-[10px] font-mono text-gray-500">
              <span>Model: Gemini 3.5 Flash</span>
              <span>Tokens: 1,582</span>
            </div>
          </div>
          {/* Progress bar simulation */}
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
            <div className="bg-cyber h-full w-4/5 animate-pulse"></div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      anchor: "iot-environment",
      icon: <CloudSun className="w-8 h-8 text-cyber" />,
      title: language === 'vi' ? "IoT & Môi trường" : "IoT & Environment",
      subtitle: language === 'vi' ? "Trạm Quan Trắc Thời Tiết Thông Minh & Cảnh Báo Sớm" : "Smart Weather Monitoring & Early Warning Stations",
      tagline: "Solar-Powered IoT Weather Stations",
      description: language === 'vi'
        ? "Nghiên cứu chế tạo và lắp đặt các trạm quan trắc khí hậu sử dụng 100% năng lượng mặt trời. Thu thập số liệu bụi mịn PM2.5, PM10, khí độc hại, nhiệt độ, độ ẩm và cảnh báo thiên tai."
        : "R&D and installation of 100% solar-powered climate stations. Collect PM2.5, PM10, toxic gas, temp, humidity levels, and warn against natural disasters.",
      specs: [
        { label: language === 'vi' ? "Chỉ số đo lường" : "Monitored Metrics", value: language === 'vi' ? "PM2.5, PM10, CO2, UV, Nhiệt độ, Độ ẩm, Sức gió" : "PM2.5, PM10, CO2, UV, Temp, Humidity, Wind speed" },
        { label: language === 'vi' ? "Nguồn cung năng lượng" : "Power Source", value: language === 'vi' ? "Tấm pin năng lượng mặt trời tích hợp bộ sạc thông minh" : "Solar panels integrated with smart charging unit" },
        { label: language === 'vi' ? "Hệ thống cảnh báo" : "Early Warning System", value: language === 'vi' ? "Cảnh báo sạt lở, sạt bờ sông, lũ lụt, dâng mực nước" : "Landslide warning, river erosion, flood alerts, water rise" },
        { label: language === 'vi' ? "Giao diện theo dõi" : "Monitoring Interface", value: language === 'vi' ? "Website dashboard trực quan, báo động qua SMS/Telegram" : "Visual web dashboard, alerts via SMS/Telegram" }
      ],
      details: [
        language === 'vi' ? "Sản xuất các module đo sạt lở đất đá ứng dụng cảm biến gia tốc và cảm biến rung chấn." : "Produce landslide detection modules using accelerometers and vibration sensors.",
        language === 'vi' ? "Xây dựng trạm đo thủy văn thông minh trên sông ngòi cảnh báo mực nước lũ khẩn cấp." : "Build smart hydrological stations along rivers to warn of urgent flood levels.",
        language === 'vi' ? "Tích hợp màn hình LED hiển thị trực quan chất lượng không khí tại các khuôn viên công cộng." : "Integrate outdoor LED displays showing real-time air quality in public spaces."
      ],
      visualMock: (
        <div className="bg-slate-950 p-6 rounded-2xl border border-cyber/20 flex flex-col gap-4 relative overflow-hidden">
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <span className="text-xs font-mono text-cyber">VTE_METEO_SENSOR_04</span>
            <span className="px-2 py-0.5 text-[9px] bg-amber-500/15 border border-amber-500/30 text-amber-500 rounded font-mono">ALERT_ENABLED</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <p className="text-[10px] text-gray-500 uppercase font-mono">PM2.5</p>
              <p className="text-base font-bold text-cyber font-display">18.5 ug/m³</p>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <p className="text-[10px] text-gray-500 uppercase font-mono">{language === 'vi' ? 'Nước Sông' : 'River Water'}</p>
              <p className="text-base font-bold text-red-400 font-display">+2.45m</p>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <p className="text-[10px] text-gray-500 uppercase font-mono">{language === 'vi' ? 'Nhiệt độ' : 'Temperature'}</p>
              <p className="text-base font-bold text-white font-display">32.4 °C</p>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              <p className="text-[10px] text-gray-500 uppercase font-mono">{language === 'vi' ? 'Độ ẩm' : 'Humidity'}</p>
              <p className="text-base font-bold text-white font-display">78 %</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 justify-center text-[10px] text-amber-400 font-mono animate-pulse bg-amber-500/10 py-1 rounded border border-amber-500/20">
            <Zap size={11} />
            <span>{language === 'vi' ? 'Mực nước vượt mức cảnh báo cấp 1' : 'Water levels exceeded Warning Level 1'}</span>
          </div>
        </div>
      )
    },
    {
      id: 3,
      anchor: "stem-khkt",
      icon: <Award className="w-8 h-8 text-cyber" />,
      title: language === 'vi' ? "Hỗ trợ KHKT / STEM" : "STEM & Science Fair Mentorship",
      subtitle: language === 'vi' ? "Đồng Hành Cố Vấn Dự Án KHKT Trọn Gói Từ Ý Tưởng Đến Báo Cáo" : "End-to-End Science Fair Mentorship from Concept to Report",
      tagline: "STEM Science & Engineering Mentorship",
      description: language === 'vi'
        ? "Dịch vụ hỗ trợ thiết thực từ ý tưởng nghiên cứu sơ khởi, thiết kế mô phỏng, chế tạo sản phẩm vật lý và viết tài liệu báo cáo dự thi KHKT dành cho học sinh, giáo viên trung học."
        : "Practical support service covering initial research ideas, hardware simulation, physical prototype engineering, and report documentation for students and teachers.",
      specs: [
        { label: language === 'vi' ? "Phần cứng & Chế tạo" : "Hardware & Prototype", value: language === 'vi' ? "Thiết kế mạch PCB Altium, in 3D Anycubic, đóng pin" : "Altium PCB layout, Anycubic 3D print, custom lithium batteries" },
        { label: language === 'vi' ? "Ý tưởng sáng tạo" : "Creative Idea", value: language === 'vi' ? "Cố vấn các đề tài có tính mới cao, độc đáo và thực tiễn" : "Advise on novel, unique, and highly practical project concepts" },
        { label: language === 'vi' ? "Báo cáo khoa học" : "Scientific Report", value: language === 'vi' ? "Hỗ trợ viết thuyết minh báo cáo dự án, vẽ poster dự thi" : "Support report writing, proofreading, and poster designing" },
        { label: language === 'vi' ? "Thành tựu xuất sắc" : "Exemplary Awards", value: language === 'vi' ? "Hơn 100+ giải KHKT/STEM các năm, 25 giải thắng lớn 2025" : "100+ science fair awards, 25 massive award-winning entries in 2025" }
      ],
      details: [
        language === 'vi' ? "Thiết lập sơ đồ khối, vẽ sơ đồ nguyên lý mạch điện tử tinh xảo trên Altium Designer." : "Set up block diagrams, draw pristine schematic circuits on Altium Designer.",
        language === 'vi' ? "Chế tạo cơ khí mẫu bằng máy in 3D Elegoo hiện đại, đóng pin Lithium-ion cho thiết bị." : "Prototype mechanical shells using modern Elegoo 3D printers, build custom battery packs.",
        language === 'vi' ? "Huấn luyện học sinh thuyết trình tự tin, làm chủ hoàn toàn công nghệ trước hội đồng giám khảo." : "Train students for confident presentations, mastering their technology before judges."
      ],
      visualMock: (
        <div className="bg-slate-950 p-6 rounded-2xl border border-cyber/20 flex flex-col gap-4 relative overflow-hidden">
          <div className="flex justify-between items-center border-b border-slate-900 pb-3">
            <span className="text-xs font-mono text-cyber">KHKT_PROJECT_SANDBOX</span>
            <span className="px-2 py-0.5 text-[9px] bg-yellow-500/15 border border-yellow-500/30 text-yellow-500 rounded font-mono">25_AWARDS_2025</span>
          </div>
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-500 border border-yellow-500/30 shrink-0">
              <Award size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400">{language === 'vi' ? 'Thành Tích Toàn Quốc' : 'National Achievements'}</p>
              <h4 className="text-sm font-bold text-white font-display">{language === 'vi' ? '100+ Giải KHKT Đã Đạt' : '100+ Science Fair Awards Won'}</h4>
            </div>
          </div>
          <div className="space-y-1 text-[11px] text-gray-400 font-mono text-left">
            <p>● {language === 'vi' ? "Bước 1: Tư vấn định hướng ý tưởng (FREE)" : "Step 1: Idea consultation (FREE)"}</p>
            <p>● {language === 'vi' ? "Bước 2: Thiết kế nguyên lý & In 3D" : "Step 2: Circuit design & 3D print"}</p>
            <p>● {language === 'vi' ? "Bước 3: Lập trình firmware, lắp ráp cơ khí" : "Step 3: Firmware coding & mechanics"}</p>
            <p>● {language === 'vi' ? "Bước 4: Viết báo cáo & Tập dượt thuyết trình" : "Step 4: Report writing & pitch rehearsals"}</p>
          </div>
          <a href="#idea-generator" className="w-full bg-cyber/10 hover:bg-cyber/20 border border-cyber/30 hover:border-cyber text-cyber text-xs font-bold py-2 rounded-xl text-center transition-all">
            {language === 'vi' ? "Dùng Thử Công Cụ Gợi Ý Ý Tưởng AI" : "Try AI Idea Generator Tool"}
          </a>
        </div>
      )
    }
  ];

  return (
    <section id="services" className="py-24 bg-darkbg relative border-b border-slate-900">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent -z-10"></div>

      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
            <Zap size={12} />
            <span>{language === 'vi' ? 'Mũi Nhọn Công Nghệ' : 'Technology Frontiers'}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight mb-4">
            {language === 'vi' ? 'Các Lĩnh Vực Chuyên Môn Cốt Lõi' : 'Our Core Areas of Expertise'}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            {language === 'vi' 
              ? 'Điện tử VTE định hình các sản phẩm dựa trên tiêu chí: Chỉnh chu kỹ thuật - Minh bạch giải pháp - Nhiệt huyết hỗ trợ.'
              : 'VTE Electronics defines products based on: Pristine execution - Transparent solution - Enthusiastic support.'}
          </p>
        </div>

        {/* Tab Controls for Bento Experience */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {modules.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setActiveTab(mod.id)}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold font-display tracking-wide uppercase transition-all duration-300 border cursor-pointer ${
                activeTab === mod.id
                  ? 'bg-cyber text-slate-950 border-cyber shadow-[0_0_20px_rgba(0,204,255,0.25)]'
                  : 'bg-slate-950 text-gray-400 border-slate-900 hover:border-cyber/30 hover:text-white'
              }`}
            >
              {mod.title}
            </button>
          ))}
        </div>

        {/* Bento Active Card Showcase */}
        {modules.map((mod) => (
          <div
            key={mod.id}
            className={`transition-all duration-500 transform ${
              activeTab === mod.id ? 'block opacity-100 translate-y-0' : 'hidden opacity-0 translate-y-4'
            }`}
          >
            <div className="bg-slate-950/60 p-6 md:p-10 rounded-3xl border border-cyber/15 shadow-2xl relative">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-cyber hidden md:block select-none pointer-events-none">
                {mod.icon}
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-center">
                
                {/* Left content detail */}
                <div className="lg:col-span-7 flex flex-col items-start text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-cyber/10 p-2.5 rounded-xl text-cyber border border-cyber/20">
                      {mod.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-cyber uppercase tracking-widest">{mod.tagline}</span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white font-display">{mod.subtitle}</h3>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                    {mod.description}
                  </p>

                  {/* Highlights Spec Table Grid */}
                  <div className="grid sm:grid-cols-2 gap-4 w-full mb-8">
                    {mod.specs.map((spec, i) => (
                      <div key={i} className="p-3 bg-slate-950 border border-slate-900 rounded-xl">
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wide">{spec.label}</p>
                        <p className="text-xs sm:text-sm font-bold text-white font-display mt-0.5">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Check list */}
                  <div className="space-y-2.5 w-full">
                    {mod.details.map((detail, i) => (
                      <div key={i} className="flex gap-2.5 items-start text-xs sm:text-sm text-gray-300">
                        <span className="text-cyber text-base shrink-0">✓</span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-900 w-full flex flex-wrap gap-4">
                    <a
                      href="#contact"
                      onClick={() => {
                        if (onSelectService) {
                          const text = language === 'vi'
                            ? `Tôi cần nhận báo giá và tư vấn cho mảng giải pháp: "${mod.title}"\n\n• Chi tiết yêu cầu: (Vui lòng ghi rõ ý tưởng hoặc quy mô mô hình cần thiết kế)\n\n(VTE sẽ liên hệ hỗ trợ thiết kế trọn gói, linh kiện chính hãng và bàn giao thuyết minh khoa học)`
                            : `I need a quotation and consultation for: "${mod.title}"\n\n• Detailed requirements: (Please specify your project details or model scale)\n\n(VTE will follow up to provide complete end-to-end design, genuine components, and scientific documentation)`;
                          onSelectService(text);
                        }
                      }}
                      className="px-6 py-3 bg-cyber hover:bg-white text-slate-950 font-extrabold text-xs uppercase tracking-wide rounded-lg transition-all"
                    >
                      {language === 'vi' ? 'Nhận báo giá & tư vấn ngay' : 'Get quotation & consulting now'}
                    </a>
                    <button
                      onClick={() => {
                        const bubble = document.getElementById('sofia-assistant-bubble');
                        if (bubble) bubble.click();
                      }}
                      className="px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-cyber/40 hover:border-cyber text-cyber font-bold text-xs uppercase tracking-wide rounded-lg transition-all cursor-pointer"
                    >
                      {language === 'vi' ? 'Hỏi Trợ lý Sofia về mảng này' : 'Ask Sofia AI about this sector'}
                    </button>
                  </div>
                </div>

                {/* Right Column: Service Custom Image */}
                <div className="lg:col-span-5 w-full relative group">
                  <div className="relative rounded-2xl overflow-hidden border border-cyber/20 shadow-[0_0_30px_rgba(0,204,255,0.05)] bg-slate-950/80">
                    <img 
                      src={serviceImages[mod.id] || DEFAULT_IMAGES[mod.id]} 
                      alt={mod.title} 
                      className="w-full h-[320px] object-cover transform hover:scale-105 transition-transform duration-700 min-h-[300px]"
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_IMAGES[mod.id];
                      }}
                    />
                    
                    {/* Subtle hover edit trigger */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setEditingServiceId(mod.id);
                        setTempImageUrl(serviceImages[mod.id] || DEFAULT_IMAGES[mod.id]);
                      }}
                      className="absolute bottom-3 right-3 bg-slate-950/90 border border-cyber/40 p-2.5 rounded-xl text-cyber hover:text-white opacity-0 group-hover:opacity-100 hover:bg-cyber hover:border-transparent transition-all shadow-md cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold"
                      title={language === 'vi' ? 'Thay đổi ảnh dịch vụ' : 'Change service image'}
                    >
                      <Settings size={14} />
                      <span>{language === 'vi' ? 'Sửa ảnh' : 'Edit Image'}</span>
                    </button>
                  </div>

                  {/* Inline Image Link Editor Popup */}
                  {editingServiceId === mod.id && (
                    <div 
                      ref={popupRef}
                      className="absolute right-0 bottom-full mb-3 w-80 bg-slate-950 border border-cyber/30 rounded-2xl p-4 shadow-[0_10px_35px_rgba(0,0,0,0.8)] z-50 animate-fade-in-up text-left font-sans"
                    >
                      <div className="flex justify-between items-center mb-2.5">
                        <span className="text-[10px] font-mono font-bold text-cyber uppercase tracking-wider">
                          {language === 'vi' ? 'CẤU HÌNH ẢNH DỊCH VỤ' : 'CONFIGURE SERVICE IMAGE'}
                        </span>
                        <button 
                          onClick={() => setEditingServiceId(null)}
                          className="text-gray-500 hover:text-white"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      
                      <form onSubmit={(e) => handleSaveServiceImage(e, mod.id)} className="space-y-3">
                        <div className="space-y-1">
                          <label className="block text-[9px] font-semibold text-gray-400 uppercase">
                            {language === 'vi' ? 'Dán đường dẫn ảnh đã upload (hỗ trợ Postimg):' : 'Paste uploaded image link (Postimg supported):'}
                          </label>
                          <input
                            type="url"
                            required
                            value={tempImageUrl}
                            onChange={(e) => setTempImageUrl(e.target.value)}
                            placeholder="https://postimg.cc/..."
                            className="w-full text-[11px] px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50 font-mono"
                          />
                        </div>
                        
                        <div className="flex gap-2 pt-1.5">
                          <button
                            type="submit"
                            className="flex-1 bg-cyber hover:bg-white text-slate-950 font-extrabold text-[10px] uppercase py-2 rounded-lg transition-all cursor-pointer"
                          >
                            {language === 'vi' ? 'Lưu thay đổi' : 'Save changes'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTempImageUrl(DEFAULT_IMAGES[mod.id]);
                            }}
                            className="px-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-gray-400 hover:text-white text-[10px] rounded-lg transition-all font-semibold"
                          >
                            {language === 'vi' ? 'Mặc định' : 'Default'}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        ))}

        {/* Dynamic Service Grid (Compact Cards for SEO keywords) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-16 border-t border-slate-900">
          <div className="p-5 bg-slate-950/40 rounded-xl border border-slate-900 hover:border-cyber/20 transition-all text-left">
            <span className="text-cyber text-xs font-mono font-bold block mb-1">01 / Smart Attendance</span>
            <h4 className="text-white font-bold font-display text-sm mb-1">
              {language === 'vi' ? 'Điểm Danh RFID vovedu' : 'vovedu RFID Attendance'}
            </h4>
            <p className="text-gray-500 text-xs">
              {language === 'vi' 
                ? 'Hệ thống Schoolx kết nối API vovedu đồng bộ thời gian điểm danh thực tế.'
                : 'Schoolx system connected with vovedu API synchronizes real attendance stats.'}
            </p>
          </div>
          <div className="p-5 bg-slate-950/40 rounded-xl border border-slate-900 hover:border-cyber/20 transition-all text-left">
            <span className="text-cyber text-xs font-mono font-bold block mb-1">02 / STEM Projects</span>
            <h4 className="text-white font-bold font-display text-sm mb-1">
              {language === 'vi' ? 'Hỗ trợ dự thi KHKT' : 'Science Fair Projects'}
            </h4>
            <p className="text-gray-500 text-xs">
              {language === 'vi' 
                ? 'Cố vấn giải pháp kỹ thuật, viết thuyết minh và chuẩn bị mô hình từ A-Z.'
                : 'Mentoring technical designs, project reports, and physical models from A-Z.'}
            </p>
          </div>
          <div className="p-5 bg-slate-950/40 rounded-xl border border-slate-900 hover:border-cyber/20 transition-all text-left">
            <span className="text-cyber text-xs font-mono font-bold block mb-1">03 / Ecology IoT</span>
            <h4 className="text-white font-bold font-display text-sm mb-1">
              {language === 'vi' ? 'Trạm thời tiết IoT' : 'Weather IoT Stations'}
            </h4>
            <p className="text-gray-500 text-xs">
              {language === 'vi' 
                ? 'Hệ quan trắc khí tượng thông minh sử dụng năng lượng mặt trời đo bụi mịn.'
                : 'Smart weather monitoring system running on solar power measuring PM dust.'}
            </p>
          </div>
          <div className="p-5 bg-slate-950/40 rounded-xl border border-slate-900 hover:border-cyber/20 transition-all text-left">
            <span className="text-cyber text-xs font-mono font-bold block mb-1">04 / Enterprise AI</span>
            <h4 className="text-white font-bold font-display text-sm mb-1">
              {language === 'vi' ? 'AI Báo Chí Tự Động' : 'Automated AI Journalism'}
            </h4>
            <p className="text-gray-500 text-xs">
              {language === 'vi' 
                ? 'Tự động tổng hợp dữ liệu tin tức, soạn thảo bài đăng đa kênh tự động hóa.'
                : 'Automatically aggregate news, generate articles, and automate cross-channel posting.'}
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[11px] font-mono tracking-[0.2em] text-gray-600 uppercase flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-cyber rounded-full inline-block animate-pulse shadow-[0_0_8px_#00ccff]"></span>
            Product by <span className="text-cyber font-bold">VinhNgo</span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default Services;
