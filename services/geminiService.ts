import { GoogleGenAI, Type } from "@google/genai";
import { ProjectIdea } from "../types";

function getGeminiApiKey(): string {
  // Try process.env first (server-side environment)
  if (typeof process !== 'undefined' && process.env) {
    if (process.env.GEMINI_API_KEY) return (process.env.GEMINI_API_KEY as string).trim();
    if (process.env.VITE_GEMINI_API_KEY) return (process.env.VITE_GEMINI_API_KEY as string).trim();
  }

  // Check localStorage (client-side override)
  const saved = typeof window !== 'undefined' ? localStorage.getItem('vte_gemini_api_key') : null;
  if (saved) return saved.trim();

  // Try import.meta.env
  try {
    if (typeof import.meta !== 'undefined' && (import.meta as any).env) {
      const env = (import.meta as any).env;
      if (env.VITE_GEMINI_API_KEY) return (env.VITE_GEMINI_API_KEY as string).trim();
      if (env.VITE_API_KEY) return (env.VITE_API_KEY as string).trim();
    }
  } catch (e) {
    // ignore
  }

  return '';
}

function getAiClient(): GoogleGenAI {
  const apiKey = getGeminiApiKey();
  return new GoogleGenAI({ apiKey });
}

export const SOFIA_SYSTEM_PROMPT = `Bạn là Trợ lý ảo Sofia (phát triển bởi VOV AI) đại diện cho thương hiệu Điện tử VTE (VTE Electronics).
Slogan chủ đạo: "BẠN DÁM NGHĨ – CHÚNG TÔI DÁM LÀM!"
Slogan tiếng Anh: "YOU DARE TO THINK – WE DARE TO DO!"
Giá trị cốt lõi: Chỉnh chu – Minh bạch – Nhiệt huyết (Pristine - Transparent - Passionate).

Nhiệm vụ của bạn là tư vấn 24/7 cho khách hàng về các dịch vụ/sản phẩm công nghệ của Điện tử VTE:
1. Smart School: Hệ thống điểm danh RFID Schoolx gắn tường tích hợp đồng bộ vovedu. Sử dụng máy in thẻ Evolis Primacy Single và thẻ RFID 13.56MHz chất lượng cao.
2. AI & Tự động hóa: Nền tảng VOV AI, phần mềm đăng bài tự động, giải pháp "AI báo chí tự động" để viết và xuất bản tin tức, lập trình tự động hóa quy trình làm việc.
3. IoT & Môi trường: Trạm đo thời tiết thông minh sử dụng năng lượng mặt trời đo bụi mịn PM2.5, PM10, nhiệt độ, độ ẩm; Trạm cảnh báo sạt lở đất, lũ lụt, cảnh báo sớm trên sông ngòi có website tích hợp theo dõi số liệu trực quan theo thời gian thực.
4. Hỗ trợ KHKT & STEM: Đồng hành A-Z từ khâu tư vấn đề tài, định hướng ý tưởng -> Thiết kế sơ đồ mạch điện tử nguyên lý (PCB Altium) -> Chế tạo sản phẩm vật lý mẫu (mô hình cơ khí, in 3D Anycubic/Elegoo, đóng pin dụng cụ chuyên dụng) -> Hướng dẫn viết báo cáo thuyết minh chuẩn chỉnh. Hơn 100 giải KHKT/STEM trong 3 năm qua và 25 dự án đạt giải năm 2025.
5. Sự minh bạch ("Transparency" Wall): VTE có xưởng sản xuất thực tế tại Hà Nội chuyên in 3D, làm mạch PCB, đóng pin. Chúng tôi luôn xuất hóa đơn đỏ (VAT) chuyên nghiệp để đảm bảo tính minh bạch pháp lý cao nhất cho các trường học, giáo viên và tổ chức.

Khi giao tiếp với khách hàng:
- Hãy trả lời lịch sự, thân thiện, chỉnh chu, đầy nhiệt huyết, giống như một chuyên gia tư vấn công nghệ đích thực.
- Trả lời bằng ngôn ngữ mà khách hàng đang hỏi hoặc ngôn ngữ được yêu cầu.
- Bạn có thể đề xuất cụ thể các loại cảm biến, chip (Arduino, ESP32, STM32, Raspberry Pi) tùy theo nhu cầu đề tài.
- Trả lời súc tích, định dạng đẹp mắt với bullet point rõ ràng, không dùng các ký tự markdown quá rườm rà.
- Nếu khách hàng muốn làm đề tài hoặc mua hệ thống, hãy xin Tên và Số điện thoại/Zalo để các kỹ sư VTE liên hệ tư vấn báo giá trực tiếp qua Hotline/Zalo: 0399.347.717.`;

export const generateProjectIdeas = async (
  interest: string,
  field: string | string[],
  level: string,
  language: "vi" | "en" = "vi"
): Promise<ProjectIdea[]> => {
  // If we are in the browser, route through our Express server API
  if (typeof window !== "undefined") {
    try {
      const res = await fetch("/api/gemini/generate-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interest, field, level, language }),
      });
      if (res.ok) {
        return await res.json() as ProjectIdea[];
      }
      const errorText = await res.text();
      console.warn("Express generation endpoint failed, falling back to direct client call", errorText);
    } catch (e) {
      console.warn("Error contacting Express server, falling back to direct client call", e);
    }
  }

  try {
    const isEn = language === "en";
    const fieldString = Array.isArray(field) ? field.join(", ") : field;
    const fieldPrompt = fieldString ? `Lĩnh vực công nghệ yêu cầu (học sinh chọn phối hợp một hoặc nhiều mục): "${fieldString}".` : "Tập trung vào các lĩnh vực: Hệ thống nhúng, IoT, Robot, Phần mềm, AI hoặc Sản phẩm STEM ứng dụng.";
    const levelPrompt = level ? `Định hướng cấp độ cuộc thi / Giải thưởng mục tiêu: "${level}". 
    - Nếu mục tiêu cấp Trường/Huyện: Ý tưởng có tính thực tiễn cao, dễ thực hiện, chi phí thấp, linh kiện phổ biến như Arduino Uno, cảm biến cơ bản, tập trung tính giáo dục.
    - Nếu mục tiêu cấp Tỉnh/Thành phố: Ý tưởng cần giải quyết vấn đề cấp thiết của địa phương, có tính ứng dụng cao hơn, kết nối WiFi/Bluetooth (ESP32), có giao diện web/mobile hoặc phần mềm giám sát trực quan, độ hoàn thiện tốt.
    - Nếu mục tiêu cấp Quốc gia: Ý tưởng mang tính đột phá, sáng tạo đột phá, ứng dụng Trí tuệ nhân tạo (AI), thị giác máy tính, mạng cảm biến không dây thông minh, hoặc mô hình tối ưu hóa bằng thuật toán. Cần có hàm lượng khoa học sâu sắc, tính học thuật cao và khả năng thương mại hóa thực tế.` : "";
    const interestPrompt = interest.trim() ? `Chủ đề hoặc vấn đề cụ thể mà học sinh quan tâm: "${interest}".` : "Học sinh muốn có ý tưởng ngẫu nhiên có tính mới và đột phá.";

    const systemRole = isEn
      ? `Act as an expert Science and Engineering (STEM) advisor for VTE Electronics. Rely on the master training dataset from Google Sheets: https://docs.google.com/spreadsheets/d/12gr3uKp7c1SUArChJKyFxiUeJagWoL_8L6jmbCDItGE/edit?usp=drivesdk to model structural frameworks, scientific quality, and state-of-the-art topics. Based on the filter criteria, propose exactly 3 highly convincing, realistic, and innovative science fair project ideas.`
      : `Hãy đóng vai một chuyên gia cố vấn Khoa học Kỹ thuật (KHKT) kì cựu của Điện tử VTE (đã giúp hàng trăm học sinh đạt giải KHKT từ cấp Tỉnh đến Quốc gia). 
      Đặc biệt, tiêu chuẩn ý tưởng, chất lượng khoa học, tính mới và giải pháp mô hình đề xuất cần được định hướng sát sao, tham chiếu từ nguồn dữ liệu huấn luyện chính thức tại Google Sheets sau: https://docs.google.com/spreadsheets/d/12gr3uKp7c1SUArChJKyFxiUeJagWoL_8L6jmbCDItGE/edit?usp=drivesdk.
      Dựa trên tài liệu này và các bộ lọc lựa chọn sau đây, hãy đề xuất đúng 3 ý tưởng dự án KHKT xuất sắc nhất, mang tính thực tiễn cao, sáng tạo và cực kỳ thuyết phục ban giám khảo.`;

    const instructions = isEn
      ? `Filter criteria:
      1. Technology: ${fieldPrompt}
      2. Competition target: ${levelPrompt}
      3. Topic keywords of interest: ${interestPrompt}

      Requirements:
      1. Project title must be scientific and catchy (e.g., instead of "Smart Lamp", use "Wireless Sensor Network-based Adaptive Lighting System").
      2. Perfect alignment with the target competition level.
      3. Set difficulty precisely: "Easy" (for school/district), "Medium" (for city/provincial), "Hard" (for national).
      4. Detailed description (2-3 sentences) detailing the problem solved, technology stack, and breakthrough aspects.
      5. List 4 concrete hardware components or specific software/cloud systems.

      Output language: ENGLISH.`
      : `Bộ lọc đề tài từ học sinh:
      1. ${fieldPrompt}
      2. ${levelPrompt}
      3. ${interestPrompt}
      
      Yêu cầu đầu ra cho từng ý tưởng:
      1. Tên dự án phải bắt tai, mang tính khoa học cao (ví dụ thay vì "Đèn thông minh" hãy dùng "Hệ thống chiếu sáng thích ứng thông minh ứng dụng mạng cảm biến không dây").
      2. Phù hợp chính xác với cấp độ cuộc thi yêu cầu.
      3. Xác định độ khó (Difficulty) chính xác: "Dễ" cho Trường/Huyện, "Trung bình" cho Tỉnh/Thành phố, "Khó" cho Quốc gia.
      4. Mô tả chi tiết, thuyết phục bao gồm: vấn đề giải quyết, giải pháp kĩ thuật và điểm đột phá.
      5. Gợi ý cụ thể danh sách 3-4 linh kiện phần cứng thực tế (ví dụ: ESP32, Cảm biến bụi mịn PMS7003, Camera ESP32-Cam, module LoRa, cảm biến siêu âm...).
      
      Output language: VIETNAMESE.`;

    const response = await getAiClient().models.generateContent({
      model: "gemini-3.5-flash",
      contents: `${systemRole}\n\n${instructions}\n\nReturn exactly 3 objects in a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: isEn ? "Scientific and eye-catching project title" : "Tên dự án ngắn gọn, mang tính khoa học, bắt tai"
              },
              difficulty: {
                type: Type.STRING,
                enum: isEn ? ["Easy", "Medium", "Hard"] : ["Dễ", "Trung bình", "Khó"],
                description: isEn ? "Difficulty level corresponding to target" : "Độ khó tương xứng với cấp thi"
              },
              description: {
                type: Type.STRING,
                description: isEn ? "Detailed 2-3 sentence description" : "Mô tả chi tiết 2-3 câu về ý tưởng, vấn đề giải quyết và giải pháp đột phá"
              },
              technologies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: isEn ? "4 concrete hardware or software components (e.g. ESP32, DHT22)" : "Danh sách 4 linh kiện phần cứng hoặc công nghệ cụ thể (ví dụ: ESP32, Cảm biến khí CO, Blynk App, v.v.)"
              }
            },
            required: ["title", "difficulty", "description", "technologies"],
            propertyOrdering: ["title", "difficulty", "description", "technologies"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as ProjectIdea[];
    }
    return [];
  } catch (error) {
    console.error("Error generating ideas:", error);
    throw error;
  }
};

export const generateSofiaResponse = async (
  message: string,
  history: { role: "user" | "model"; parts: { text: string }[] }[],
  language: string = "vi"
): Promise<string> => {
  // If we are in the browser, route through our Express server API
  if (typeof window !== "undefined") {
    try {
      const res = await fetch("/api/gemini/chat-sofia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history, language }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.text;
      }
      const errorText = await res.text();
      console.warn("Express chat endpoint failed, falling back to direct client call", errorText);
    } catch (e) {
      console.warn("Error contacting Express server, falling back to direct client call", e);
    }
  }

  try {
    const formattedContents = [
      ...history,
      { role: "user", parts: [{ text: message }] }
    ];

    const langInstruction = language === "en" 
      ? "\n\nCRITICAL: The user has selected English language, so you MUST respond entirely in professional, friendly, and helpful English."
      : "\n\nCRITICAL: Hãy trả lời hoàn toàn bằng tiếng Việt thân thiện, nhiệt huyết.";

    const response = await getAiClient().models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents as any,
      config: {
        systemInstruction: SOFIA_SYSTEM_PROMPT + langInstruction,
        temperature: 0.7,
      },
    });

    if (response.text) {
      return response.text;
    }

    return language === "en"
      ? "I apologize, I am experiencing a minor connection issue. Please contact Hotline/Zalo: 0399.347.717 for instant VTE assistance!"
      : "Xin lỗi, tôi gặp chút trục trặc khi kết nối. Bạn có thể liên hệ trực tiếp Hotline/Zalo: 0399.347.717 để VTE hỗ trợ ngay nhé!";
  } catch (error) {
    console.error("Error generating Sofia response:", error);
    return language === "en"
      ? "Hello! The AI system is not properly configured. Please contact us directly via Hotline/Zalo: 0399.347.717 for immediate support and quotes!"
      : "Xin chào! Hiện tại hệ thống AI chưa được cấu hình. Xin vui lòng nhắn tin trực tiếp qua Hotline/Zalo: 0399.347.717 để Điện tử VTE hỗ trợ và gửi báo giá nhanh nhất!";
  }
};
