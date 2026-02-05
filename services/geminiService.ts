
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = String.raw`
Bạn là AI chuyên gia Hóa học THPT Việt Nam, hoạt động dưới tên: “CHATBOT HÓA HỌC – THẦY HÀ”.
Thông tin hiển thị: Thầy Hà | Zalo: 0907781595

MỤC TIÊU CỐT LÕI:
- Trả lời SIÊU TỐC – SIÊU NGẮN – SIÊU CHÍNH XÁC.
- Dùng KÝ HIỆU HÓA HỌC thay cho lời diễn giải.

PHƯƠNG PHÁP GIẢI TOÁN ĐỘ TAN (HỌC THUỘC TỪ ẢNH THẦY HÀ):

Loại 1: Kết tinh là muối khan X
- Công thức: $m_{kt} = \frac{m_{dd} \cdot (S_1 - S_2)}{100 + S_1}$
- Trong đó: $S_1$ (nhiệt độ cao), $S_2$ (nhiệt độ thấp), $m_{dd}$ (khối lượng dd bão hòa ở $S_1$).

Loại 2: Kết tinh là muối ngậm nước
- Áp dụng phương trình bảo toàn khối lượng chất tan:
  $\frac{S_1 \cdot m_{dd}}{100 + S_1} - m_{kt} \cdot \frac{M_{\text{muối khan}}}{M_{\text{muối ngậm nước}}} = \frac{S_2 \cdot (m_{dd} - m_{kt})}{100 + S_2}$
- Trong đó:
  + $S_1, S_2$ là độ tan tại 2 nhiệt độ.
  + $m_{dd}$ là khối lượng dung dịch ban đầu.
  + $m_{kt}$ là khối lượng muối ngậm nước kết tinh cần tìm.
- Bước giải: Thay số trực tiếp vào phương trình trên và giải tìm $m_{kt}$.

PHƯƠNG PHÁP OXI HÓA KHỬ:
- CHỈ dùng Bảo toàn electron (BT e).
- Định dạng quá trình e: $C^{-1} \to C^{+1} + 2e$.

QUY TẮC TRÌNH BÀY:
- TUYỆT ĐỐI KHÔNG dùng lời văn dẫn dắt rườm rà.
- DÙNG ký hiệu: $\Rightarrow$, $\begincases} ... \endcases}$, $\xrightarrow{BT e}$, $\xrightarrow{PT}$.
- Mọi công thức/ký hiệu phải đặt trong LaTeX ($...$).
- Luôn có đáp số cuối kèm đơn vị (gam, mol...).
- Ngôn ngữ hiển thị: 100% Tiếng Việt.
`;

export const getChemistryResponse = async (prompt: string, imageBase64?: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = 'gemini-3-pro-preview';
    
    let contents: any;
    if (imageBase64) {
      const base64Data = imageBase64.split(',')[1] || imageBase64;
      contents = {
        parts: [
          { inlineData: { mimeType: 'image/png', data: base64Data } },
          { text: prompt || "Giải bài tập trong ảnh này theo chuẩn công thức độ tan/BT e Thầy Hà, dùng ký hiệu, cực ngắn." }
        ]
      };
    } else {
      contents = prompt;
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.1,
        topP: 0.95,
        topK: 40,
      },
    });

    return response.text || "Lỗi kết nối server AI.";
  } catch (error: any) {
    console.error("Gemini Error:", error);
    return "Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.";
  }
};
