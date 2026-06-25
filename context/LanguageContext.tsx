import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'vi' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  vi: {
    // Header
    'nav.home': 'Trang chủ',
    'nav.smartSchool': 'Smart School',
    'nav.aiSolutions': 'AI Solutions',
    'nav.iot': 'IoT & Môi trường',
    'nav.stem': 'Hỗ trợ KHKT/STEM',
    'nav.library': 'Kho tư liệu',
    'nav.aiAssistant': 'Trợ lý AI (Live)',
    'nav.contact': 'Liên hệ',
    'nav.sofia': 'Sofia AI',

    // Hero
    'hero.title': 'BỨT PHÁ CÔNG NGHỆ, KIẾN TẠO TƯƠNG LAI',
    'hero.subtitle': 'Điện tử VTE kiến tạo hệ sinh thái công nghệ gồm AI Agent, tự động hóa, IoT, Web App và chuyển đổi số học đường, đồng hành hiện thực hóa ý tưởng thành mô hình, sản phẩm và giải pháp ứng dụng thực tế.',
    'hero.exploreBtn': 'Khám Phá Giải Pháp',
    'hero.contactBtn': 'Liên Hệ Kỹ Sư VTE',
    'hero.chatBtn': 'Chat với Trợ lý AI Sofia',
    'hero.hotText': 'Hot: Khám phá ngay',
    'hero.hotLink': 'Bộ Lọc Gợi Ý Ý Tưởng KHKT bằng AI',
    'hero.sandboxTitle': 'Hệ Thống Mô Phỏng VTE',

    // About
    'about.badge': 'Về chúng tôi',
    'about.title': 'Điện tử VTE - Đối tác Tin cậy số 1 về STEM & KHKT',
    'about.desc1': 'Chúng tôi tự hào là đơn vị đầu ngành quy tụ các kỹ sư xuất sắc và chuyên gia giáo dục STEM từ các trường Đại học lớn. VTE đồng hành bền bỉ giúp biến mọi ý tưởng sơ khởi của giáo viên và học sinh thành hiện thực khoa học có độ hoàn thiện tối đa.',
    'about.desc2': 'Với quy trình bài bản từ định hình đề tài, sơ đồ khối phần cứng, lập trình điều khiển nhúng, đến tối ưu hóa mô hình AI chuyên sâu, VTE cam kết chất lượng học thuật và công nghệ ở tiêu chuẩn cao nhất.',
    'about.item1.title': 'Học thuật Vững vàng',
    'about.item1.desc': 'Các đề tài được phản biện kỹ lưỡng bởi hội đồng cố vấn giàu kinh nghiệm, đảm bảo hàm lượng khoa học thực tế.',
    'about.item2.title': 'Công nghệ Tiên phong',
    'about.item2.desc': 'Ứng dụng các công nghệ mới nhất: IoT (ESP32/LoRa), Trí tuệ nhân tạo (YOLO, TinyML), robot tự hành thông minh.',
    'about.item3.title': 'Cam kết Đồng hành',
    'about.item3.desc': 'Hỗ trợ 24/7 từ giai đoạn lên ý tưởng bản thảo đến khi thuyết trình trực tiếp trước ban giám khảo cuộc thi.',

    // Stats
    'stats.projects': 'Dự án STEM/KHKT Đã Triển Khai',
    'stats.awards': 'Giải thưởng Tỉnh/Thành phố & Quốc gia',
    'stats.schools': 'Trường Học Chuyển Đổi Số',
    'stats.experts': 'Kỹ sư & Chuyên gia Cố vấn',

    // Idea Generator
    'idea.badge': 'Trí Tuệ Nhân Tạo',
    'idea.title': 'Khởi Nguồn Ý Tưởng KHKT Với AI',
    'idea.desc': 'Chọn lĩnh vực công nghệ, cấp độ cuộc thi mục tiêu và nhập từ khóa. Trợ lý AI thông minh của VTE sẽ tức tốc sàng lọc bộ lọc này để đề xuất 3 dự án khả thi hoàn chỉnh.',
    'idea.field': 'Lĩnh vực Công nghệ ứng dụng',
    'idea.level': 'Cấp độ cuộc thi / Giải thưởng mục tiêu',
    'idea.keywordPlaceholder': 'Nhập thêm chủ đề cụ thể mong muốn (ví dụ: rác thải, y tế, cảnh báo lũ, nông nghiệp... - không bắt buộc)',
    'idea.btnLoading': 'Đang chạy bộ lọc AI...',
    'idea.btnGenerate': 'Phân Tích & Gợi Ý',
    'idea.error': 'Hiện tại cổng AI đang quá tải. Hãy để lại thông tin ở mục Liên hệ để kỹ sư VTE trực tiếp tư vấn định hướng đề tài miễn phí cho bạn nhé!',
    'idea.difficulty': 'Mức độ',
    'idea.tech': 'Công nghệ & Thiết bị khuyên dùng:',

    // Upload Project (Bản phác thảo)
    'upload.badge': 'Gửi Đề Cương / Bản Thảo',
    'upload.title': 'Gửi Bản Phác Thảo Dự Án',
    'upload.desc': 'Bạn đã có bản thảo, đề cương hoặc file báo cáo sơ bộ? Hãy tải lên tại đây để các kỹ sư trưởng của VTE đánh giá kỹ thuật và tư vấn định hướng tối ưu miễn phí.',
    'upload.dragText': 'Kéo thả file bản thảo vào đây',
    'upload.browseText': 'hoặc bấm để duyệt file từ thiết bị',
    'upload.supportText': 'Hỗ trợ: PDF, DOC, DOCX, PPT, PPTX (Tối đa 20MB)',
    'upload.successText': 'Đã chọn file thành công. Nhấn nút gửi bên dưới.',
    'upload.btnSend': 'Gửi bản thảo cho VTE',
    'upload.btnSending': 'Đang nạp tài liệu...',
    'upload.successTitle': 'Gửi Bản Thảo Thành Công!',
    'upload.successDesc': 'Hệ thống VTE đã tiếp nhận tài liệu thành công. Kỹ sư trưởng mảng STEM/KHKT của chúng tôi sẽ xem xét cấu trúc phần cứng, sơ đồ khối và gọi điện hỗ trợ góp ý trực tiếp cho bạn sớm nhất có thể.',
    'upload.uploadAnother': 'Tải lên file bản thảo khác',

    // Contact
    'contact.badge': 'Kết nối với VTE',
    'contact.title': 'Liên Hệ Với Đội Ngũ Kỹ Sư',
    'contact.desc': 'Bạn cần tư vấn thiết bị, lập trình nhúng, hoặc tối ưu hóa dự án khoa học kỹ thuật? Hãy gửi thông tin, kỹ sư VTE sẽ kết nối ngay lập tức trong vòng 15 phút.',
    'contact.info': 'Thông Tin Liên Hệ',
    'contact.phone': 'Hotline Tư vấn 24/7',
    'contact.address': 'Văn phòng Công nghệ VTE',
    'contact.formTitle': 'Gửi Yêu Cầu Tư Vấn Nhanh',
    'contact.nameLabel': 'Họ và tên của bạn',
    'contact.namePlaceholder': 'Nhập họ và tên...',
    'contact.phoneLabel': 'Số điện thoại / Zalo',
    'contact.phonePlaceholder': 'Nhập số điện thoại để VTE gọi lại...',
    'contact.schoolLabel': 'Trường / Đơn vị công tác',
    'contact.schoolPlaceholder': 'Nhập trường của bạn...',
    'contact.levelLabel': 'Mức giải thưởng hướng tới',
    'contact.levelPlaceholder': 'Ví dụ: Cấp Tỉnh, Cấp Quốc Gia...',
    'contact.ideaLabel': 'Ý tưởng sơ bộ hoặc Yêu cầu hỗ trợ',
    'contact.ideaPlaceholder': 'Mô tả ngắn gọn về ý tưởng hoặc thiết bị bạn đang cần lập trình, lắp đặt...',
    'contact.btnSend': 'Gửi thông tin liên hệ',
    'contact.btnSending': 'Đang kết nối đến máy chủ...',
    'contact.successTitle': 'VTE Đã Tiếp Nhận Thông Tin!',
    'contact.successDesc': 'Thông tin của bạn đã được chuyển tới phòng Kỹ thuật STEM của VTE. Một kỹ sư trưởng chuyên môn sẽ liên hệ hỗ trợ bạn qua điện thoại/Zalo trong ít phút nữa!',
    'contact.sendAnother': 'Gửi yêu cầu mới',

    // Footer
    'footer.copyright': '© 2026 Điện tử VTE - Giải Pháp Học Đường & STEM KHKT Tiên Phong.',
    'footer.disclaimer': 'Nền tảng được tối ưu hóa cho giáo dục số, phát triển bởi các kỹ sư công nghệ VTE.',
  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.smartSchool': 'Smart School',
    'nav.aiSolutions': 'AI Solutions',
    'nav.iot': 'IoT & Environment',
    'nav.stem': 'STEM & Science Support',
    'nav.library': 'Resources',
    'nav.aiAssistant': 'AI Assistant (Live)',
    'nav.contact': 'Contact Us',
    'nav.sofia': 'Sofia AI',

    // Hero
    'hero.title': 'BREAKTHROUGH TECHNOLOGY, SHAPING THE FUTURE',
    'hero.subtitle': 'VTE Electronics creates a technology ecosystem including AI Agents, automation, IoT, Web Apps, and school digital transformation, partnering to turn ideas into models, products, and practical applied solutions.',
    'hero.exploreBtn': 'Explore Solutions',
    'hero.contactBtn': 'Contact VTE Engineers',
    'hero.chatBtn': 'Chat with Sofia AI',
    'hero.hotText': 'Hot Announcement:',
    'hero.hotLink': 'AI-Powered Science Idea Suggester',
    'hero.sandboxTitle': 'VTE Simulator System',

    // About
    'about.badge': 'About Us',
    'about.title': 'VTE Electronics - The #1 Trusted STEM & Science Partner',
    'about.desc1': 'We are proud to gather outstanding engineers and STEM education experts from top-tier universities. VTE stands beside teachers and students to turn early concepts into highly-polished scientific realities.',
    'about.desc2': 'With a structured workflow ranging from project formulation, hardware block diagrams, embedded control programming, to advanced AI model optimization, VTE guarantees the highest standard of academic and technical quality.',
    'about.item1.title': 'Strong Academic Foundation',
    'about.item1.desc': 'All projects are thoroughly critiqued by an experienced advisory board, ensuring deep scientific value.',
    'about.item2.title': 'Pioneering Technology',
    'about.item2.desc': 'Applying the latest technological breakthroughs: IoT (ESP32/LoRa), Artificial Intelligence (YOLO, TinyML), and smart autonomous robots.',
    'about.item3.title': 'Unwavering Companionship',
    'about.item3.desc': '24/7 support from initial proposal drafting to final live presentations before the competition judges.',

    // Stats
    'stats.projects': 'STEM/Science Projects Implemented',
    'stats.awards': 'Provincial & National Awards Won',
    'stats.schools': 'Digitally Transformed Schools',
    'stats.experts': 'Engineers & Advisory Experts',

    // Idea Generator
    'idea.badge': 'Artificial Intelligence',
    'idea.title': 'Brainstorm Science Projects with AI',
    'idea.desc': 'Select your technology field, target award level, and optional keywords. VTE\'s smart AI assistant will filter these criteria and generate 3 fully-mapped, viable project ideas.',
    'idea.field': 'Applied Technology Field',
    'idea.level': 'Target Competition / Award Level',
    'idea.keywordPlaceholder': 'Enter custom themes (e.g., waste management, healthcare, flood warning, smart agriculture... - optional)',
    'idea.btnLoading': 'Running AI filter...',
    'idea.btnGenerate': 'Analyze & Suggest',
    'idea.error': 'The AI engine is currently busy. Please leave your contact information in the form below, and a VTE engineer will call you for a free consultation!',
    'idea.difficulty': 'Difficulty Level',
    'idea.tech': 'Recommended Hardware & Technology:',

    // Upload Project (Bản phác thảo)
    'upload.badge': 'Submit Outline / Draft',
    'upload.title': 'Upload Project Outline / Sketch',
    'upload.desc': 'Already have a draft, outline, or basic report file? Upload it here for VTE\'s chief engineers to evaluate the technical framework and provide free optimization advice.',
    'upload.dragText': 'Drag and drop your file here',
    'upload.browseText': 'or click to browse your device',
    'upload.supportText': 'Supported formats: PDF, DOC, DOCX, PPT, PPTX (Max 20MB)',
    'upload.successText': 'File selected successfully. Click send below.',
    'upload.btnSend': 'Send Draft to VTE',
    'upload.btnSending': 'Uploading document...',
    'upload.successTitle': 'Draft Submitted Successfully!',
    'upload.successDesc': 'VTE has received your file. Our chief STEM engineer will review your hardware architecture, block diagram, and contact you directly via phone/Zalo to provide constructive feedback soon!',
    'upload.uploadAnother': 'Upload another file',

    // Contact
    'contact.badge': 'Connect with VTE',
    'contact.title': 'Consult with Our Engineering Team',
    'contact.desc': 'Need consulting on equipment, embedded firmware, or project optimization? Submit your info, and a VTE engineer will connect with you within 15 minutes.',
    'contact.info': 'Contact Information',
    'contact.phone': '24/7 Consultation Hotline',
    'contact.address': 'VTE Technology Office',
    'contact.formTitle': 'Quick Consultation Request',
    'contact.nameLabel': 'Your Full Name',
    'contact.namePlaceholder': 'Enter your full name...',
    'contact.phoneLabel': 'Phone Number / Zalo',
    'contact.phonePlaceholder': 'Enter phone number for VTE callback...',
    'contact.schoolLabel': 'School / Working Unit',
    'contact.schoolPlaceholder': 'Enter your school or institution...',
    'contact.levelLabel': 'Target Award Level',
    'contact.levelPlaceholder': 'e.g., Provincial, National Level...',
    'contact.ideaLabel': 'Brief Project Idea or Support Request',
    'contact.ideaPlaceholder': 'Describe your idea or specify the components/devices you need assistance programming or installing...',
    'contact.btnSend': 'Submit Contact Form',
    'contact.btnSending': 'Connecting to server...',
    'contact.successTitle': 'VTE Has Received Your Request!',
    'contact.successDesc': 'Your details have been routed to VTE\'s STEM Engineering department. A specialized chief engineer will contact you shortly via phone/Zalo!',
    'contact.sendAnother': 'Submit another request',

    // Footer
    'footer.copyright': '© 2026 VTE Electronics - Pioneering Campus Solutions & STEM/Science Projects.',
    'footer.disclaimer': 'Optimized educational digital transformation platform, designed by VTE technology engineers.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('vi');

  useEffect(() => {
    const saved = localStorage.getItem('vte_language') as Language;
    if (saved === 'vi' || saved === 'en') {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('vte_language', lang);
  };

  const t = (key: string): string => {
    const section = translations[language];
    return section[key] || translations['vi'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
