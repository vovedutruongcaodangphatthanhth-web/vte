import React, { useState, useEffect } from 'react';
import { Eye, ShieldCheck, Settings, Plus, Trash2, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface GalleryItem {
  id: string;
  category: 'transparency' | 'manufacturing' | 'competition';
  title: string;
  subtitle: string;
  imgUrl: string;
  description: string;
}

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

const DEFAULT_ITEMS: GalleryItem[] = [
  {
    id: '1',
    category: 'transparency',
    title: "1. Hóa đơn đỏ VAT mẫu",
    subtitle: "Minh bạch pháp lý 100%",
    imgUrl: "https://i.postimg.cc/gcRpW6Zj/1782382927356-2074044646378298811-8414016855830935991-6e0401ab9bb325d3aa0531111057f619.jpg",
    description: "Mẫu hóa đơn điện tử VAT xuất khẩu phần cứng và phần mềm cho dự án STEM trường THPT VTE. Toàn bộ hoạt động mua bán linh kiện và gia công đều có chứng từ pháp lý đầy đủ."
  },
  {
    id: '3',
    category: 'manufacturing',
    title: "2. Hệ thống máy in 3D Elegoo & Anycubic",
    subtitle: "Xưởng cơ khí chính xác VTE",
    imgUrl: "https://i.postimg.cc/9XT2hq7D/1782382927376-2074044646378298811-8414016855830935991-3af23d3341f1a17d077c2c713f13cfb1.jpg",
    description: "Hệ thống máy in 3D FDM và Resin liên tục vận hành phục vụ chế tạo vỏ hộp trạm đo thời tiết, mô hình tay máy robot và cơ cấu STEM."
  },
  {
    id: '4',
    category: 'manufacturing',
    title: "3. Thiết kế mạch in PCB Altium Designer",
    subtitle: "Gia công mạch tích hợp",
    imgUrl: "https://i.postimg.cc/pTRfLjdz/1782383206862-2074044646378298811-8414016855830935991-fbdb742fda6395756c6e497201c3650a.jpg",
    description: "Thiết kế sơ đồ nguyên lý mạch nạp pin, mạch cảm biến IoT, bo mạch vi điều khiển tùy biến chuyên nghiệp, chống nhiễu đạt chuẩn công nghiệp."
  },
  {
    id: '5',
    category: 'manufacturing',
    title: "4. Lắp ráp & Đóng Pin Lithium-ion",
    subtitle: "Module nguồn năng lượng mặt trời",
    imgUrl: "https://i.postimg.cc/RCfmBnHN/1782382927323-2074044646378298811-8414016855830935991-d2122b36152ba2064b0d3b4e6b6fc485.jpg",
    description: "Quy trình đóng gói pin Lithium 18650/32650 chính xác cao kèm mạch sạc xả bảo vệ thông minh (BMS) giúp trạm thời tiết hoạt động liên tục 24/7."
  },
  {
    id: '6',
    category: 'competition',
    title: "5. Giải KHKT Quốc Gia 2025",
    subtitle: "Giải Nhất & Nhì toàn đoàn",
    imgUrl: "https://i.postimg.cc/fW7cpBBM/1781916576926-2074044646378298811-8414016855830935991-60e43b90e4c6fdec797941e5842ad9c2.jpg",
    description: "Hình ảnh học sinh đồng hành cùng Điện tử VTE đạt thành tích cao nhất tại hội thi nghiên cứu khoa học kỹ thuật học sinh trung học năm học 2024-2025."
  }
];

const TrustGallery: React.FC = () => {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  
  // Custom states for Live Customization
  const [items, setItems] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('vte_gallery_items');
    if (saved) {
      let parsed = JSON.parse(saved);
      
      // Filter out default items that are no longer in DEFAULT_ITEMS
      parsed = parsed.filter((item: GalleryItem) => {
        if (!item.id.startsWith('custom-')) {
          return DEFAULT_ITEMS.some(d => d.id === item.id);
        }
        return true;
      });

      // If it has old format or first item id is 'inv-1', force a reset to get the new numbered IDs
      if (parsed.length > 0 && (parsed[0].id === 'inv-1' || !parsed[0].title.startsWith('1.'))) {
        localStorage.setItem('vte_gallery_items', JSON.stringify(DEFAULT_ITEMS));
        return DEFAULT_ITEMS.map(item => ({ ...item, imgUrl: formatImgUrl(item.imgUrl) }));
      }
      // Ensure all loaded images format postimg URLs correctly & convert legacy images
      parsed = parsed.map((item: GalleryItem) => {
        const defaultItem = DEFAULT_ITEMS.find(d => d.id === item.id);
        if (defaultItem) {
          const formattedDefaultUrl = formatImgUrl(defaultItem.imgUrl);
          const formattedStoredUrl = formatImgUrl(item.imgUrl);
          
          const oldDefaults = [
            'https://i.postimg.cc/fW7cpBBM/1781916576926-2074044646378298811-8414016855830935991-60e43b90e4c6fdec797941e5842ad9c2.jpg',
            'https://i.postimg.cc/gcRpW6Zj/1782382927356-2074044646378298811-8414016855830935991-6e0401ab9bb325d3aa0531111057f619.jpg',
            'https://i.postimg.cc/pTRfLjdz/1782383206862-2074044646378298811-8414016855830935991-fbdb742fda6395756c6e497201c3650a.jpg',
            'https://i.postimg.cc/RCfmBnHN/1782382927323-2074044646378298811-8414016855830935991-d2122b36152ba2064b0d3b4e6b6fc485.jpg'
          ];
          
          let finalImgUrl = formattedStoredUrl;
          let finalDesc = item.description;
          
          if (
            formattedStoredUrl.includes('images.unsplash.com') ||
            formattedStoredUrl.includes('/src/assets/images/') ||
            formattedStoredUrl === 'https://postimg.cc/Thw5Wjzs' ||
            formattedStoredUrl === '' ||
            (oldDefaults.includes(formattedStoredUrl) && formattedStoredUrl !== formattedDefaultUrl)
          ) {
            finalImgUrl = formattedDefaultUrl;
            finalDesc = defaultItem.description;
          }

          return { 
            ...item, 
            title: defaultItem.title, // Keep title/number always synced
            imgUrl: finalImgUrl,
            description: finalDesc
          };
        }
        return { ...item, imgUrl: formatImgUrl(item.imgUrl) };
      });
      return parsed;
    }
    return DEFAULT_ITEMS.map(item => ({ ...item, imgUrl: formatImgUrl(item.imgUrl) }));
  });
  const [isEditorMode, setIsEditorMode] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formCategory, setFormCategory] = useState<'transparency' | 'manufacturing' | 'competition'>('transparency');
  const [formDescription, setFormDescription] = useState('');
  const [formImgUrl, setFormImgUrl] = useState('');

  useEffect(() => {
    localStorage.setItem('vte_gallery_items', JSON.stringify(items));
  }, [items]);

  const handleReset = () => {
    const confirmMsg = language === 'vi' 
      ? "Bạn có chắc chắn muốn khôi phục kho ảnh tư liệu về mặc định ban đầu không?" 
      : "Are you sure you want to restore the media archive to the factory default?";
    if (window.confirm(confirmMsg)) {
      const formatted = DEFAULT_ITEMS.map(item => ({ ...item, imgUrl: formatImgUrl(item.imgUrl) }));
      setItems(formatted);
      localStorage.setItem('vte_gallery_items', JSON.stringify(formatted));
    }
  };

  const getLocalizedItem = (item: GalleryItem) => {
    if (language === 'vi') return item;
    
    const translations: Record<string, Partial<GalleryItem>> = {
      '1': {
        title: "1. Sample Red VAT Invoice",
        subtitle: "100% Legal Transparency",
        description: "Sample VAT electronic invoice for hardware and software exports for VTE High School STEM projects. Fully documented legal transactions."
      },
      '2': {
        title: "2. Intellectual Property Certificate",
        subtitle: "VOV AI & Schoolx Platform",
        description: "Official software copyright for vovedu school management solutions and the automated Sofia chatbot algorithm."
      },
      '3': {
        title: "3. Elegoo & Anycubic 3D Printer Systems",
        subtitle: "VTE Precision Workshop",
        description: "Industrial FDM and Resin 3D printing systems continuously prototyping casings for weather stations, robot arm mechanisms, and STEM structures."
      },
      '4': {
        title: "4. Altium Designer PCB Routing",
        subtitle: "Integrated Circuit Assembly",
        description: "Pragmatic schematics and routing of battery chargers, IoT sensors, and customized professional microcontrollers with industry-grade noise immunity."
      },
      '5': {
        title: "5. Lithium-ion Battery Pack Assembly",
        subtitle: "Solar-powered Modules",
        description: "Highly precise Lithium 18650/32650 spot-welding processes with intelligent battery management systems (BMS) for 24/7 standalone execution."
      },
      '6': {
        title: "6. 2025 National Science Fair Award",
        subtitle: "First & Second General Delegation Prize",
        description: "Witnessing high school students partnering with VTE Electronics to achieve the top honors in the National Science and Engineering Fair."
      }
    };

    if (translations[item.id]) {
      return { ...item, ...translations[item.id] };
    }
    return item;
  };

  const startEdit = (item: GalleryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingItem(item);
    setFormTitle(item.title);
    setFormSubtitle(item.subtitle);
    setFormCategory(item.category);
    setFormDescription(item.description);
    setFormImgUrl(item.imgUrl);
  };

  const startCreate = () => {
    const newItem: GalleryItem = {
      id: `custom-${Date.now()}`,
      category: 'transparency',
      title: language === 'vi' ? 'Tư liệu mới' : 'New Media',
      subtitle: language === 'vi' ? 'Chú thích phụ' : 'Subtitle',
      imgUrl: 'https://images.unsplash.com/photo-1517055720413-77a270831841?auto=format&fit=crop&w=800&q=80',
      description: language === 'vi' ? 'Mô tả chi tiết hình ảnh tư liệu...' : 'Detailed description of the media...'
    };
    setEditingItem(newItem);
    setFormTitle('');
    setFormSubtitle('');
    setFormCategory('transparency');
    setFormDescription('');
    setFormImgUrl('');
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const updated: GalleryItem = {
      ...editingItem,
      title: formTitle || (language === 'vi' ? 'Tư liệu mới' : 'New Media'),
      subtitle: formSubtitle || 'VTE System',
      category: formCategory,
      description: formDescription || (language === 'vi' ? 'Chưa có mô tả.' : 'No description provided.'),
      imgUrl: formatImgUrl(formImgUrl) || 'https://images.unsplash.com/photo-1517055720413-77a270831841?auto=format&fit=crop&w=800&q=80'
    };

    const exists = items.some(x => x.id === editingItem.id);
    if (exists) {
      setItems(items.map(x => x.id === editingItem.id ? updated : x));
    } else {
      setItems([updated, ...items]);
    }

    setEditingItem(null);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const deleteMsg = language === 'vi'
      ? "Bạn có chắc chắn muốn xóa hình ảnh tư liệu này không?"
      : "Are you sure you want to delete this media item?";
    if (window.confirm(deleteMsg)) {
      setItems(items.filter(x => x.id !== id));
      if (selectedItem?.id === id) {
        setSelectedItem(null);
      }
    }
  };

  const categories = [
    { value: 'all', label: language === 'vi' ? "Tất cả tư liệu" : "All Materials" },
    { value: 'transparency', label: language === 'vi' ? "Hóa đơn & Pháp lý" : "Invoices & Legal" },
    { value: 'manufacturing', label: language === 'vi' ? "Xưởng in 3D / PCB" : "3D Print & PCB Shop" },
    { value: 'competition', label: language === 'vi' ? "Giải thưởng & Cuộc thi" : "Awards & Competitions" }
  ];

  const localizedItems = items.map(item => getLocalizedItem(item));

  const filteredItems = activeCategory === 'all'
    ? localizedItems
    : localizedItems.filter(item => item.category === activeCategory);

  return (
    <section id="trust-gallery" className="py-24 bg-[#05070c] relative overflow-hidden border-b border-slate-900">
      {/* Glows */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyber/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
              <ShieldCheck size={12} />
              <span>{language === 'vi' ? 'KHO TƯ LIỆU THỰC TẾ' : 'PHYSICAL ARCHIVES'}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight mb-4">
              {language === 'vi' ? 'Minh Bạch Sản Xuất & Thành Tựu' : 'Production Transparency & Achievements'}
            </h2>
            <p className="text-gray-400 max-w-2xl text-sm md:text-base">
              {language === 'vi' 
                ? 'Hình ảnh minh chứng thực tế cho hoạt động in 3D, đóng pin, thiết kế mạch PCB Altium và các văn bản hóa đơn đỏ xuất sắc. VTE nói không với mô hình giả lập.'
                : 'Real-world visual proof of 3D printing, battery fabrication, Altium PCB layout, and compliant VAT invoices. VTE delivers authentic manufacturing.'}
            </p>
          </div>

          {/* Live Customize Tool Controller */}
          <div className="flex flex-wrap gap-2.5 shrink-0 bg-slate-950/80 p-3 rounded-2xl border border-slate-900">
            <button
              onClick={() => {
                if (isEditorMode) {
                  setIsEditorMode(false);
                } else {
                  setShowPasswordModal(true);
                  setPasswordInput('');
                  setPasswordError('');
                }
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isEditorMode 
                  ? 'bg-cyber text-slate-950 shadow-[0_0_15px_rgba(0,204,255,0.25)]' 
                  : 'bg-slate-900 text-gray-400 border border-slate-800 hover:text-white'
              }`}
            >
              <Settings size={14} className={isEditorMode ? 'animate-spin' : ''} />
              <span>
                {isEditorMode 
                  ? (language === 'vi' ? 'Tắt Chỉnh Sửa' : 'Disable Editor') 
                  : (language === 'vi' ? 'Bật Tự Đăng Ảnh' : 'Enable Uploads')}
              </span>
            </button>
            {isEditorMode && (
              <>
                <button
                  onClick={startCreate}
                  className="flex items-center gap-1 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-slate-950 border border-green-500/20 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer"
                >
                  <Plus size={14} />
                  <span>{language === 'vi' ? 'Đăng Ảnh Mới' : 'Post New Media'}</span>
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-slate-950 border border-red-500/20 p-2 rounded-xl text-xs transition-all cursor-pointer"
                  title="Khôi phục gốc"
                >
                  <RotateCcw size={14} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Categories Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.value
                  ? 'bg-cyber text-slate-950 font-bold shadow-[0_0_15px_rgba(0,204,255,0.2)]'
                  : 'bg-slate-900/60 text-gray-400 hover:text-white border border-slate-900 hover:border-cyber/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => !isEditorMode && setSelectedItem(item)}
              className={`group bg-slate-950/60 rounded-2xl border overflow-hidden hover:scale-[1.02] transition-all duration-300 shadow-xl ${
                isEditorMode 
                  ? 'border-cyber/40 shadow-[0_0_15px_rgba(0,204,255,0.05)] cursor-default' 
                  : 'border-slate-900 hover:border-cyber/30 cursor-pointer'
              }`}
            >
              <div className="aspect-[16/10] w-full relative overflow-hidden bg-slate-900">
                <img
                  src={item.imgUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay details or edit control */}
                {isEditorMode ? (
                  <div className="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center gap-2.5 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={(e) => startEdit(item, e)}
                      className="bg-cyber hover:bg-white text-slate-950 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-1 shadow-lg"
                    >
                      <Settings size={14} />
                      {language === 'vi' ? 'Sửa Ảnh & Nội dung' : 'Edit Media & Content'}
                    </button>
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-1 shadow-lg"
                    >
                      <Trash2 size={14} />
                      {language === 'vi' ? 'Xóa tư liệu' : 'Delete media'}
                    </button>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-cyber/10 text-cyber border border-cyber/30 p-3 rounded-full hover:scale-110 active:scale-95 transition-all">
                      <Eye size={22} />
                    </div>
                  </div>
                )}
                
                <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-mono bg-slate-950/80 border border-cyber/30 rounded text-cyber uppercase">
                  {item.category === 'transparency' 
                    ? (language === 'vi' ? 'Pháp lý / Hóa đơn' : 'Legal / Invoices') 
                    : item.category === 'manufacturing' 
                      ? (language === 'vi' ? 'Xưởng sản xuất' : 'Workshop') 
                      : (language === 'vi' ? 'Thành tựu' : 'Achievements')}
                </span>
              </div>
              
              <div className="p-5 text-left relative">
                <span className="text-[10px] font-mono text-cyber uppercase tracking-wider">{item.subtitle}</span>
                <h4 className="text-white font-bold font-display text-sm md:text-base mt-1 line-clamp-1">{item.title}</h4>
                <p className="text-gray-300 text-xs mt-2 line-clamp-2 leading-relaxed">{item.description}</p>
                
                {isEditorMode && (
                  <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between">
                    <button
                      onClick={(e) => startEdit(item, e)}
                      className="text-cyber hover:underline text-xs font-bold uppercase cursor-pointer"
                    >
                      {language === 'vi' ? 'Sửa nhanh' : 'Quick edit'}
                    </button>
                    <span className="text-[9px] text-gray-600 font-mono">ID: {item.id.substring(0, 8)}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload/Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyber/30 rounded-3xl overflow-hidden max-w-xl w-full max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,204,255,0.2)] animate-fade-in-up">
            <div className="flex justify-between items-center bg-slate-950 p-5 border-b border-slate-800">
              <h3 className="text-md font-bold text-white font-display uppercase tracking-wider">
                {editingItem.id.startsWith('custom-') 
                  ? (language === 'vi' ? 'ĐĂNG ẢNH TƯ LIỆU MỚI' : 'UPLOAD NEW MEDIA ITEM') 
                  : (language === 'vi' ? 'CHỈNH SỬA TƯ LIỆU THỰC TẾ' : 'EDIT REAL-WORLD MEDIA')}
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all font-bold cursor-pointer"
              >
                {language === 'vi' ? 'Đóng ✕' : 'Close ✕'}
              </button>
            </div>
            
            <form onSubmit={saveEdit} className="overflow-y-auto p-6 space-y-5 text-left">
              {/* Image URL input */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2 font-mono">
                  {language === 'vi' ? 'ĐƯỜNG DẪN HÌNH ẢNH (URL) *' : 'IMAGE PATH (URL) *'}
                </label>
                <input
                  type="url"
                  required
                  value={formImgUrl}
                  onChange={(e) => setFormImgUrl(e.target.value)}
                  placeholder="https://i.imgur.com/... or image link"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50 font-mono"
                />
                <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
                  {language === 'vi'
                    ? '* Vui lòng upload ảnh của bạn lên một dịch vụ lưu trữ bên thứ 3 (ví dụ: Imgur, Postimages, vv.) rồi dán link trực tiếp vào đây.'
                    : '* Please upload your image to a third-party host (e.g. Imgur, Postimages, etc.) and paste the direct link here.'}
                </p>
                
                {formImgUrl && (
                  <div className="mt-3.5 aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 relative">
                    <img src={formImgUrl} alt="Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-80" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[8px] font-mono bg-slate-950/80 rounded border border-slate-800 text-gray-500">
                      {language === 'vi' ? 'Xem trước ảnh' : 'Preview'}
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                    {language === 'vi' ? 'Tiêu đề tư liệu *' : 'Media title *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder={language === 'vi' ? "Hệ thống máy in 3D..." : "3D Printer systems..."}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                    {language === 'vi' ? 'Chú thích ngắn *' : 'Short subtitle *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formSubtitle}
                    onChange={(e) => setFormSubtitle(e.target.value)}
                    placeholder={language === 'vi' ? "Xưởng cơ khí chính xác..." : "Precision mechanics..."}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                  {language === 'vi' ? 'Phân loại danh mục' : 'Category classification'}
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as any)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                >
                  <option value="transparency">{language === 'vi' ? 'Hóa đơn & Pháp lý' : 'Invoices & Legal'}</option>
                  <option value="manufacturing">{language === 'vi' ? 'Xưởng in 3D / PCB / Đóng pin' : '3D Print / PCB / Battery'}</option>
                  <option value="competition">{language === 'vi' ? 'Giải thưởng & Cuộc thi' : 'Awards & Competitions'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                  {language === 'vi' ? 'Mô tả chi tiết *' : 'Detailed description *'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder={language === 'vi' ? "Mô tả cụ thể hoạt động sản xuất..." : "Describe the production details..."}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                />
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 bg-slate-950 text-gray-400 border border-slate-800 rounded-xl text-xs font-bold uppercase hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                >
                  {language === 'vi' ? 'Hủy bỏ' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyber text-slate-950 rounded-xl text-xs font-bold uppercase hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,204,255,0.2)] cursor-pointer"
                >
                  {language === 'vi' ? 'Lưu thay đổi' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Password Verification Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyber/30 rounded-3xl overflow-hidden max-w-sm w-full p-6 shadow-[0_0_50px_rgba(0,204,255,0.2)] animate-fade-in-up text-left">
            <div className="flex items-center gap-2.5 text-cyber mb-4">
              <ShieldCheck size={20} className="animate-pulse" />
              <h3 className="text-sm font-bold font-display uppercase tracking-wider">
                {language === 'vi' ? 'XÁC THỰC QUYỀN TRUY CẬP' : 'ACCESS VERIFICATION'}
              </h3>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              {language === 'vi'
                ? 'Nhập mật khẩu quản trị viên để bật tính năng tự đăng tải ảnh và quản lý kho tư liệu.'
                : 'Enter admin password to enable self-upload and media archive management.'}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const normalized = passwordInput.trim().toLowerCase();
                if (normalized === 'vte' || normalized === 'vtedientu' || normalized === '123456') {
                  setIsEditorMode(true);
                  setShowPasswordModal(false);
                  setPasswordInput('');
                  setPasswordError('');
                } else {
                  setPasswordError(language === 'vi' ? 'Mật khẩu không chính xác!' : 'Incorrect password!');
                }
              }}
              className="space-y-4"
            >
              <div>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={language === 'vi' ? 'Mật khẩu (Gợi ý: vte)' : 'Password (Hint: vte)'}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50 font-mono"
                  autoFocus
                />
                {passwordError && (
                  <p className="text-[11px] text-red-500 mt-1.5 font-bold">{passwordError}</p>
                )}
              </div>
              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2 bg-slate-950 text-gray-400 border border-slate-800 rounded-xl text-xs font-bold uppercase hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                >
                  {language === 'vi' ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyber text-slate-950 rounded-xl text-xs font-bold uppercase hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,204,255,0.2)] cursor-pointer"
                >
                  {language === 'vi' ? 'Xác nhận' : 'Verify'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedItem && !isEditorMode && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyber/30 rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,204,255,0.15)]">
            <div className="flex justify-between items-center bg-slate-950 p-4 border-b border-slate-800">
              <span className="text-[10px] font-mono text-cyber uppercase tracking-wider">{selectedItem.subtitle}</span>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all font-bold cursor-pointer"
              >
                {language === 'vi' ? 'Đóng ✕' : 'Close ✕'}
              </button>
            </div>
            <div className="overflow-y-auto">
              <div className="aspect-[16/10] w-full relative bg-slate-950">
                <img
                  src={selectedItem.imgUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-left space-y-3">
                <h3 className="text-lg font-bold text-white font-display">{selectedItem.title}</h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">{selectedItem.description}</p>
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-gray-500">
                  <div className="flex items-center gap-1.5 text-cyber">
                    <ShieldCheck size={14} />
                    <span>
                      {language === 'vi' ? 'Chứng từ & Hình ảnh được xác thực bởi VTE' : 'Documents & Images verified by VTE'}
                    </span>
                  </div>
                  <span>ID: {selectedItem.id.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TrustGallery;
