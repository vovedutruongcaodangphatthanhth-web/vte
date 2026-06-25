import React, { useState, useEffect, useRef } from 'react';
import { Calendar, User, ArrowRight, X, BookOpen, Settings, Plus, Trash2, RotateCcw, Cpu, Layers, Bot, Code2, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string; // Stored as a simple string, paragraphs split by newlines
  image: string;
  date: string;
  author: string;
  category: string;
}

const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "1. Top 5 Cảm Biến Thông Dụng Nhất Trong Các Dự Án KHKT",
    excerpt: "Tổng hợp các loại cảm biến giá rẻ, dễ sử dụng và hiệu quả cao cho các dự án IoT và Robot của học sinh.",
    date: "12/02/2025",
    author: "Admin VTE",
    category: "Kiến Thức",
    image: "https://images.pexels.com/photos/32894960/pexels-photo-32894960.jpeg?auto=compress&cs=tinysrgb&w=900&h=500&fit=crop",
    content: "Trong các cuộc thi Khoa học Kỹ thuật (KHKT), việc lựa chọn cảm biến phù hợp quyết định đến 50% sự thành công của dự án. Dưới đây là 5 loại cảm biến \"quốc dân\" mà mọi đội thi nên biết:\n\n- DHT11/DHT22: Cảm biến nhiệt độ và độ ẩm, giá thành rẻ, dễ lập trình với Arduino.\n- HC-SR04: Cảm biến siêu âm đo khoảng cách, không thể thiếu trong các robot tránh vật cản.\n- MQ Series (MQ-2, MQ-135): Cảm biến khí gas, khói, chất lượng không khí.\n- Cảm biến độ ẩm đất: Dành cho các dự án nông nghiệp thông minh (Smart Farm).\n- Cảm biến chuyển động PIR: Dùng trong các hệ thống chống trộm hoặc bật đèn tự động.\n\nTại Điện tử VTE, chúng tôi luôn có sẵn các module này cùng code mẫu hướng dẫn chi tiết."
  },
  {
    id: 2,
    title: "2. Hướng Dẫn Làm Mạch In PCB Tại Nhà Đơn Giản",
    excerpt: "Các bước chi tiết để tự làm mạch in thủ công (PCB) giúp dự án của bạn trông chuyên nghiệp hơn.",
    date: "10/02/2025",
    author: "Kỹ Thuật VTE",
    category: "Tutorial",
    image: "https://images.pexels.com/photos/38145576/pexels-photo-38145576.jpeg?auto=compress&cs=tinysrgb&w=900&h=500&fit=crop",
    content: "Thay vì sử dụng breadboard dây nhợ lằng nhằng, một mạch in (PCB) sẽ giúp sản phẩm dự thi của bạn gọn gàng và ổn định hơn rất nhiều. Quy trình ủi mạch cơ bản gồm:\n\n1. Thiết kế: Sử dụng Altium, Eagle hoặc EasyEDA để vẽ mạch.\n2. In mạch: In file thiết kế lên giấy in nhiệt (giấy decal đế vàng).\n3. Ủi mạch: Dùng bàn ủi nhiệt độ cao để chuyển mực từ giấy sang phíp đồng.\n4. Ăn mòn: Sử dụng dung dịch Fe2Cl3 hoặc bột sắt để loại bỏ phần đồng thừa.\n5. Khoan & Hàn: Khoan lỗ chân linh kiện và hàn.\n\nNếu bạn gặp khó khăn, Điện tử VTE có dịch vụ đặt mạch in 2 lớp công nghiệp lấy nhanh."
  },
  {
    id: 3,
    title: "3. ESP32 vs Arduino: Nên Chọn Vi Điều Khiển Nào?",
    excerpt: "So sánh chi tiết sức mạnh, giá thành và ứng dụng của hai dòng chip phổ biến nhất hiện nay.",
    date: "05/02/2025",
    author: "Admin VTE",
    category: "Phần Cứng",
    image: "https://www.espressif.com/sites/default/files/banner/esp-devkits-banner3.jpg",
    content: "Arduino Uno R3 là huyền thoại cho người mới bắt đầu, nhưng ESP32 đang dần chiếm lĩnh thị trường nhờ tích hợp WiFi và Bluetooth. Vậy khi nào nên dùng loại nào?\n\nChọn Arduino khi:\n- Bạn mới bắt đầu học lập trình nhúng.\n- Dự án đơn giản, không cần kết nối Internet.\n- Cần sự ổn định cao và cộng đồng hỗ trợ khổng lồ.\n\nChọn ESP32 khi:\n- Dự án IoT (Internet of Things) cần WiFi/BLE.\n- Cần tốc độ xử lý nhanh (2 nhân) và nhiều bộ nhớ hơn.\n- Dự án có Camera (ESP32-CAM) hoặc xử lý âm thanh."
  }
];

const Blog: React.FC = () => {
  const { language } = useLanguage();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Custom states for Live Customization
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('vte_blog_posts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Direct assignment, no formatting needed as we are hardcoding valid URLs
        return parsed;
      } catch (e) {
        return DEFAULT_POSTS;
      }
    }
    return DEFAULT_POSTS;
  });
  const [isEditorMode, setIsEditorMode] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formImage, setFormImage] = useState('');

  // Lock scroll when modal is open and reset modal scroll to top
  const modalRefCallback = (node: HTMLDivElement | null) => {
    if (node) {
      node.scrollTop = 0;
    }
  };

  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedPost]);

  useEffect(() => {
    localStorage.setItem('vte_blog_posts', JSON.stringify(posts));
  }, [posts]);

  const handleReset = () => {
    const confirmMsg = language === 'vi' 
      ? "Bạn có chắc muốn khôi phục danh sách bài viết về mặc định?"
      : "Are you sure you want to restore the blog posts to default?";
    if (window.confirm(confirmMsg)) {
      setPosts(DEFAULT_POSTS);
      localStorage.removeItem('vte_blog_posts');
    }
  };

  const getLocalizedPost = (post: BlogPost) => {
    if (language === 'vi') return post;
    
    const translations: Record<number, Partial<BlogPost>> = {
      1: {
        title: "1. Top 5 Most Common Sensors in Science Fair Projects",
        excerpt: "A compilation of cheap, easy-to-use, and highly effective sensors for student IoT and Robot projects.",
        category: "Knowledge",
        content: "In Science and Engineering Fairs (STEM), selecting the right sensor determines 50% of your project's success. Here are 5 'national' sensors that every team should know:\n\n- DHT11/DHT22: Temperature and humidity sensor, inexpensive, easy to program with Arduino.\n- HC-SR04: Ultrasonic sensor for measuring distance, indispensable for obstacle-avoiding robots.\n- MQ Series (MQ-2, MQ-135): Gas, smoke, and air quality sensors.\n- Soil Moisture Sensor: Dedicated to smart agricultural projects (Smart Farm).\n- PIR Motion Sensor: Used in anti-theft systems or automated light activation.\n\nAt VTE Electronics, we always stock these modules along with detailed sample code guides."
      },
      2: {
        title: "2. Simple Guide to Making PCB at Home",
        excerpt: "Detailed steps to handcraft your own printed circuit board (PCB) to make your project look highly professional.",
        category: "Tutorial",
        content: "Instead of using messy breadboards and wires, a printed circuit board (PCB) will make your competition product much cleaner and more stable. The basic transfer etching process includes:\n\n1. Design: Use Altium, Eagle, or EasyEDA to draw the schematic and layout.\n2. Printing: Print the layout onto thermal transfer paper (yellow decal paper).\n3. Heat Transfer: Use a high-temperature iron to transfer toner from paper to copper clad laminate.\n4. Etching: Use FeCl3 solution or iron powder to remove excess copper.\n5. Drilling & Soldering: Drill component holes and solder components.\n\nIf you experience difficulties, VTE Electronics offers quick-turn, high-quality industrial 2-layer PCB fabrication services."
      },
      3: {
        title: "3. ESP32 vs Arduino: Which Microcontroller to Choose?",
        excerpt: "Detailed comparison of performance, price, and applications of the two most popular chip families today.",
        category: "Hardware",
        content: "Arduino Uno R3 is a legend for beginners, but ESP32 is gradually dominating the market thanks to built-in WiFi and Bluetooth. So when should you use which?\n\nChoose Arduino when:\n- You are just starting to learn embedded programming.\n- The project is simple and does not require an Internet connection.\n- You need high stability and a massive supporting community.\n\nChoose ESP32 when:\n- Your IoT (Internet of Things) project requires WiFi/BLE.\n- You need fast dual-core processing speeds and more memory.\n- The project features a Camera (ESP32-CAM) or audio processing."
      }
    };

    if (translations[post.id]) {
      return { ...post, ...translations[post.id] };
    }
    return post;
  };

  const startEdit = (post: BlogPost, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingPost(post);
    setFormTitle(post.title);
    setFormExcerpt(post.excerpt);
    setFormCategory(post.category);
    setFormAuthor(post.author);
    setFormContent(post.content);
    setFormImage(post.image);
  };

  const startCreate = () => {
    const newPost: BlogPost = {
      id: Date.now(),
      title: language === 'vi' ? 'Bài viết mới' : 'New Post',
      excerpt: language === 'vi' ? 'Mô tả ngắn gọn về bài viết...' : 'Brief description...',
      category: language === 'vi' ? 'Kiến Thức' : 'Knowledge',
      author: 'Admin VTE',
      content: language === 'vi' ? 'Nội dung chi tiết bài viết...' : 'Detailed content...',
      image: 'https://i.postimg.cc/1XkmHp2J/1782385052474-2074044646378298811-8414016855830935991-614ed007228660609a74cadd9d303748.jpg',
      date: new Date().toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')
    };
    setEditingPost(newPost);
    setFormTitle('');
    setFormExcerpt('');
    setFormCategory(language === 'vi' ? 'Kiến Thức' : 'Knowledge');
    setFormAuthor('Admin VTE');
    setFormContent('');
    setFormImage('');
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;

    const updated: BlogPost = {
      ...editingPost,
      title: formTitle || (language === 'vi' ? 'Bài viết mới' : 'New Post'),
      excerpt: formExcerpt || (language === 'vi' ? 'Tóm tắt bài viết...' : 'Summary...'),
      category: formCategory || (language === 'vi' ? 'Kiến Thức' : 'Knowledge'),
      author: formAuthor || 'Admin VTE',
      content: formContent || 'Nội dung chi tiết...',
            image: formImage || (editingPost.id === 1 ? 'https://images.unsplash.com/photo-1517055720413-77a270831841?auto=format&fit=crop&w=600&q=80' : editingPost.id === 2 ? 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&w=600&q=80' : editingPost.id === 3 ? 'https://images.unsplash.com/photo-1615840287214-7fe58a8f3685?auto=format&fit=crop&w=600&q=80' : 'https://images.unsplash.com/photo-1517055720413-77a270831841?auto=format&fit=crop&w=600&q=80'),
      date: editingPost.date || new Date().toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')
    };

    const exists = posts.some(x => x.id === editingPost.id);
    if (exists) {
      setPosts(posts.map(x => x.id === editingPost.id ? updated : x));
    } else {
      setPosts([updated, ...posts]);
    }

    setEditingPost(null);
  };

  const handleDelete = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const deleteMsg = language === 'vi'
      ? "Bạn có chắc chắn muốn xóa bài viết này không?"
      : "Are you sure you want to delete this post?";
    if (window.confirm(deleteMsg)) {
      setPosts(posts.filter(x => x.id !== id));
      if (selectedPost?.id === id) {
        setSelectedPost(null);
      }
    }
  };

  const localizedPosts = posts.map(post => getLocalizedPost(post));

  return (
    <section id="blog" className="py-24 bg-[#05070c] relative overflow-hidden border-b border-slate-900">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
              <BookOpen size={12} />
              <span>{language === 'vi' ? 'CHIA SẺ KIẾN THỨC' : 'KNOWLEDGE SHARING'}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight mb-4 text-left">
              {language === 'vi' ? 'Góc Kỹ Thuật & Cẩm Nang' : 'Technical Corner & Handbook'}
            </h2>
            <p className="text-gray-400 max-w-2xl text-left text-sm md:text-base">
              {language === 'vi' 
                ? 'Cập nhật những xu hướng công nghệ mới, hướng dẫn lập trình phần cứng và kinh nghiệm thực chiến từ đội ngũ kỹ sư Điện tử VTE.'
                : 'Stay updated with new tech trends, hardware programming tutorials, and hands-on experience from VTE Electronics engineers.'}
            </p>
          </div>

          {/* Editor controls */}
          <div className="flex flex-wrap gap-2.5 shrink-0 bg-slate-950/80 p-3 rounded-2xl border border-slate-900">
            <button
              onClick={() => setIsEditorMode(!isEditorMode)}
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
                  : (language === 'vi' ? 'Bật Đăng Bài' : 'Enable Blogging')}
              </span>
            </button>
            {isEditorMode && (
              <>
                <button
                  onClick={startCreate}
                  className="flex items-center gap-1 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-slate-950 border border-green-500/20 px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer"
                >
                  <Plus size={14} />
                  <span>{language === 'vi' ? 'Viết Bài Mới' : 'Write New Post'}</span>
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-slate-950 border border-red-500/20 p-2 rounded-xl text-xs transition-all cursor-pointer"
                  title="Khôi phục mặc định"
                >
                  <RotateCcw size={14} />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {localizedPosts.map((post) => (
            <div 
              key={post.id} 
              className={`bg-slate-950/60 rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col h-full group shadow-lg ${
                isEditorMode 
                  ? 'border-cyber/40' 
                  : 'border-slate-900 hover:border-cyber/30'
              }`}
            >
              <div className="relative overflow-hidden aspect-[16/10] bg-slate-900">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-cyber text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded font-mono uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow text-left">
                <div className="flex items-center gap-4 text-[10px] font-mono text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={12} />
                    <span>{post.author}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-white mb-2 line-clamp-2 group-hover:text-cyber transition-colors font-display leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>
                
                {isEditorMode ? (
                  <div className="mt-auto pt-4 border-t border-slate-900 flex justify-between gap-2.5">
                    <button
                      onClick={(e) => startEdit(post, e)}
                      className="text-cyber hover:underline text-xs font-bold uppercase cursor-pointer"
                    >
                      {language === 'vi' ? 'Sửa bài viết' : 'Edit post'}
                    </button>
                    <button
                      onClick={(e) => handleDelete(post.id, e)}
                      className="text-red-400 hover:text-red-500 text-xs font-bold uppercase cursor-pointer"
                    >
                      {language === 'vi' ? 'Xóa' : 'Delete'}
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1 text-cyber font-bold text-xs uppercase hover:gap-2 transition-all mt-auto cursor-pointer"
                  >
                    {language === 'vi' ? 'Đọc tiếp' : 'Read more'} <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Learning resources directories */}
        <div className="mt-24 pt-16 border-t border-slate-900 text-left" id="learning-resources-section">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber/10 text-cyber border border-cyber/20 rounded-md text-xs font-bold font-mono uppercase mb-4">
              <Cpu size={12} />
              <span>{language === 'vi' ? 'TÀI LIỆU & TỰ HỌC' : 'RESOURCES & SELF-LEARNING'}</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-bold text-white font-display tracking-tight mb-3 text-center">
              {language === 'vi' ? 'Thư Viện Tài Liệu Công Nghệ' : 'Technology Library'}
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-xs sm:text-sm text-center">
              {language === 'vi' 
                ? 'Tổng hợp các nguồn tài nguyên chất lượng cao về hệ sinh thái Arduino, ESP32, chatbot AI XiaoZhi và kiến thức lập trình nền tảng dành riêng cho học sinh và cộng đồng VTE.'
                : 'A compilation of high-quality resources on the Arduino/ESP32 ecosystem, XiaoZhi AI chatbot, and foundational programming knowledge customized for students and the VTE community.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category 1: Arduino & ESP32 */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 hover:border-cyber/50 hover:bg-slate-950/80 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,204,255,0.15)] shadow-cyber/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyber border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Cpu size={20} />
                </div>
                <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center justify-between">
                  <span>Arduino & ESP32</span>
                  <span className="text-[10px] font-mono text-cyan-500 font-normal lowercase">
                    {language === 'vi' ? '6 tài liệu' : '6 docs'}
                  </span>
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a 
                      href="https://docs.arduino.cc/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Tài liệu Arduino chính thức' : 'Official Arduino Docs'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://docs.arduino.cc/learn/starting-guide/getting-started-indigo/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Bắt đầu với Arduino' : 'Getting Started with Arduino'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://docs.arduino.cc/software/ide-v2/tutorials/getting-started-ide-v2/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Hướng dẫn Arduino IDE 2' : 'Arduino IDE 2 Tutorial'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://docs.arduino.cc/language-reference/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Tham khảo lệnh Arduino' : 'Arduino Language Reference'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://docs.espressif.com/projects/arduino-esp32/en/latest/getting_started.html" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Lập trình ESP32 bằng Arduino' : 'ESP32 Arduino Guide'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://arduino.vn/reference/howto" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Tự học Arduino tiếng Việt' : 'Arduino.vn Vietnamese'}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 2: Mô phỏng & Thiết kế */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 hover:border-cyber/50 hover:bg-slate-950/80 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,204,255,0.15)] shadow-cyber/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Layers size={20} />
                </div>
                <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center justify-between">
                  <span>{language === 'vi' ? 'Mô phỏng & Mạch' : 'Circuits & Sims'}</span>
                  <span className="text-[10px] font-mono text-purple-400 font-normal lowercase">
                    {language === 'vi' ? '2 công cụ' : '2 tools'}
                  </span>
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a 
                      href="https://wokwi.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Mô phỏng Arduino trên Wokwi' : 'Wokwi Online Simulator'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://www.tinkercad.com/learn/circuits" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Học mạch điện Tinkercad' : 'Tinkercad Circuits Tutorial'}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 3: XiaoZhi AI Robot */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 hover:border-cyber/50 hover:bg-slate-950/80 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,204,255,0.15)] shadow-cyber/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-400 border border-green-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Bot size={20} />
                </div>
                <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center justify-between">
                  <span>AI Robot XiaoZhi</span>
                  <span className="text-[10px] font-mono text-green-400 font-normal lowercase">
                    {language === 'vi' ? '3 tài nguyên' : '3 resources'}
                  </span>
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a 
                      href="https://github.com/78/xiaozhi-esp32" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Mã nguồn XiaoZhi ESP32 (GitHub)' : 'XiaoZhi ESP32 Source (GitHub)'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://xiaozhi.dev/en/docs/development/esp-idf-setup/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Cài đặt ESP-IDF cho XiaoZhi' : 'ESP-IDF Setup for XiaoZhi'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://blog.deviot.vn/posts/esp32/huong-dan-tu-lam-chatbot-ai-xiaozhi" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Hướng dẫn XiaoZhi tiếng Việt' : 'XiaoZhi Vietnamese Tutorial'}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category 4: Lập trình cơ bản */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-2xl p-6 hover:border-cyber/50 hover:bg-slate-950/80 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,204,255,0.15)] shadow-cyber/5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Code2 size={20} />
                </div>
                <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider mb-4 border-b border-slate-900 pb-2 flex items-center justify-between">
                  <span>{language === 'vi' ? 'Học lập trình' : 'Programming'}</span>
                  <span className="text-[10px] font-mono text-amber-400 font-normal lowercase">
                    {language === 'vi' ? '4 trang học' : '4 sites'}
                  </span>
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a 
                      href="https://developer.mozilla.org/en-US/docs/Learn_web_development" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Lập trình web với MDN' : 'Web Dev with MDN'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://www.w3schools.com/tutorials/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Tài liệu cơ bản W3Schools' : 'W3Schools Core Tutorials'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://www.freecodecamp.org/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>{language === 'vi' ? 'Tự học freeCodeCamp' : 'Self-learn freeCodeCamp'}</span>
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://www.programiz.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyber hover:drop-shadow-[0_0_6px_rgba(0,204,255,0.8)] text-xs sm:text-sm transition-all duration-200 flex items-start gap-1.5 group/link"
                    >
                      <ExternalLink size={12} className="mt-0.5 shrink-0 text-gray-600 group-hover/link:text-cyber group-hover/link:scale-110 transition-transform" />
                      <span>Python, C, C++, JS Programiz</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Detail Modal */}
        {selectedPost && !isEditorMode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
            <div 
              ref={modalRefCallback}
              className="bg-slate-900 border border-cyber/20 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative z-10 shadow-[0_0_50px_rgba(0,204,255,0.15)] animate-fade-in-up"
            >
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 bg-slate-950 text-gray-400 p-2 rounded-full hover:text-white transition-all border border-slate-800 z-10 cursor-pointer font-bold"
              >
                ✕
              </button>
              
              <div className="h-48 sm:h-64 w-full relative bg-slate-950">
                <img 
                  src={selectedPost.image} 
                  alt={selectedPost.title} 
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex items-end p-6 sm:p-8 text-left">
                    <div>
                        <span className="bg-cyber text-slate-950 text-[10px] font-bold font-mono px-2 py-0.5 rounded mb-2 inline-block uppercase tracking-wider">
                            {getLocalizedPost(selectedPost).category}
                        </span>
                        <h2 className="text-lg md:text-2xl font-bold text-white font-display leading-tight tracking-tight">
                            {getLocalizedPost(selectedPost).title}
                        </h2>
                    </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 text-left">
                <div className="flex items-center gap-4 sm:gap-6 text-xs font-mono text-gray-500 mb-6 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>{selectedPost.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={14} />
                    <span>
                      {language === 'vi' ? `Tác giả: ${selectedPost.author}` : `Author: ${selectedPost.author}`}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base whitespace-pre-line">
                  {getLocalizedPost(selectedPost).content}
                </div>

                <div className="mt-10 pt-6 border-t border-slate-800 flex justify-end">
                    <button 
                        onClick={() => setSelectedPost(null)}
                        className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-gray-300 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                    >
                        {language === 'vi' ? 'Đóng bài viết' : 'Close post'}
                    </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upload/Edit Modal */}
        {editingPost && (
          <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-cyber/30 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,204,255,0.2)] animate-fade-in-up">
              <div className="flex justify-between items-center bg-slate-950 p-5 border-b border-slate-800">
                <h3 className="text-md font-bold text-white font-display uppercase tracking-wider">
                  {editingPost.id > 1000000000000 
                    ? (language === 'vi' ? 'VIẾT BÀI BÁO / KIẾN THỨC MỚI' : 'WRITE NEW BLOG / ARTICLE') 
                    : (language === 'vi' ? 'SỬA ĐỔI BÀI VIẾT' : 'EDIT BLOG POST')}
                </h3>
                <button
                  onClick={() => setEditingPost(null)}
                  className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all font-bold cursor-pointer"
                >
                  {language === 'vi' ? 'Đóng ✕' : 'Close ✕'}
                </button>
              </div>
              
              <form onSubmit={saveEdit} className="overflow-y-auto p-6 space-y-5 text-left">
                {/* Image URL input */}
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2 font-mono">
                    {language === 'vi' ? 'ĐƯỜNG DẪN ẢNH BÌA BÀI VIẾT (URL) *' : 'ARTICLE COVER IMAGE (URL) *'}
                  </label>
                  <input
                    type="url"
                    required
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="https://i.imgur.com/... or image link"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50 font-mono"
                  />
                  <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
                    {language === 'vi'
                      ? '* Vui lòng upload ảnh bìa bài viết của bạn lên một dịch vụ lưu trữ bên thứ 3 (ví dụ: Imgur, Postimages, vv.) rồi dán link trực tiếp vào đây.'
                      : '* Please upload your cover image to a third-party host (e.g. Imgur, Postimages, etc.) and paste the direct link here.'}
                  </p>
                  
                  {formImage && (
                    <div className="mt-3.5 aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 relative">
                      <img src={formImage} alt="Preview" className="w-full h-full object-cover opacity-80" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[8px] font-mono bg-slate-950/80 rounded border border-slate-800 text-gray-500">
                        {language === 'vi' ? 'Xem trước ảnh bìa' : 'Cover preview'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                      {language === 'vi' ? 'Tiêu đề bài viết *' : 'Post title *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder={language === 'vi' ? "Top 5 cảm biến phổ biến..." : "Top 5 common sensors..."}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                      {language === 'vi' ? 'Chuyên mục (Category) *' : 'Category *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      placeholder={language === 'vi' ? "Kiến Thức, Tutorial, Phần Cứng..." : "Knowledge, Tutorial, Hardware..."}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                      {language === 'vi' ? 'Tác giả *' : 'Author *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formAuthor}
                      onChange={(e) => setFormAuthor(e.target.value)}
                      placeholder="Admin VTE..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                      {language === 'vi' ? 'Tóm tắt ngắn (Excerpt) *' : 'Short excerpt *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formExcerpt}
                      onChange={(e) => setFormExcerpt(e.target.value)}
                      placeholder={language === 'vi' ? "Mô tả ngắn gọn hiển thị..." : "Short summary..."}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                    {language === 'vi' ? 'Nội dung chi tiết (Mỗi dòng là một đoạn văn) *' : 'Detailed content (Each line is a paragraph) *'}
                  </label>
                  <textarea
                    required
                    rows={8}
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder={language === 'vi' ? "Viết nội dung bài viết..." : "Write detailed content here..."}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-gray-200 outline-none focus:border-cyber/50 font-sans leading-relaxed"
                  />
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingPost(null)}
                    className="px-4 py-2 bg-slate-950 text-gray-400 border border-slate-800 rounded-xl text-xs font-bold uppercase hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                  >
                    {language === 'vi' ? 'Hủy bỏ' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-cyber text-slate-950 rounded-xl text-xs font-bold uppercase hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,204,255,0.2)] cursor-pointer"
                  >
                    {language === 'vi' ? 'Lưu bài viết' : 'Save article'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
