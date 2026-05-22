import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/db';
import Lead from '../../../models/Lead';

interface IncomingMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("❌ LỖI: Không tìm thấy GEMINI_API_KEY!");
      return NextResponse.json({ error: 'Chưa cấu hình API Key' }, { status: 500 });
    }

    // 1. Quét tin nhắn mới nhất của khách hàng để bắt Số Điện Thoại
    const lastUserMessage = messages[messages.length - 1]?.content || '';

    // Biểu thức chính quy (Regex) tự động nhận diện SĐT Việt Nam (9-11 chữ số)
    const phoneRegex = /(0[3|5|7|8|9])+([0-9]{8})\b/g;
    const hasPhone = lastUserMessage.match(phoneRegex);

    if (hasPhone) {
      try {
        // Kích hoạt kết nối tới cụm Cloud MongoDB
        await connectToDatabase();
        const phoneNumber = hasPhone[0];

        // Tạo một bản ghi mới lưu thẳng lên database cloud
        await Lead.create({
          phone: phoneNumber,
          note: `Khách cần tư vấn từ đoạn chat: "${lastUserMessage}"`
        });
        
        console.log(`📦 [MongoDB Cloud] Đã lưu thành công SĐT của khách: ${phoneNumber}`);
      } catch (dbError) {
        console.error('❌ Lỗi xử lý cơ sở dữ liệu MongoDB:', dbError);
      }
    }

    // 2. Thiết lập cấu hình AI cho Gemini 2.5 Flash
    const systemInstruction = `Bạn là trợ lý ảo thông minh của dự án EV-Car (Hệ thống showroom xe điện). 
Nhiệm vụ của bạn là tư vấn, giải đáp thông tin về các dòng xe điện như VinFast (VF 3, VF 5, VF 7, VF 8, VF 9...) một cách thân thiện. 
Hãy cố gắng hướng khách hàng để lại thông tin tư vấn (Tên, Số điện thoại) nếu họ có nhu cầu mua xe hoặc lái thử.`;

    const validMessages = messages.filter((m: IncomingMessage) => m.content && m.content.trim() !== '');

    const formattedContents = validMessages.map((m: IncomingMessage) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    // 3. Gọi REST API của Google Gemini
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: formattedContents,
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: { temperature: 0.7, maxOutputTokens: 800 }
        })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json({ error: 'Google API Error', details: errText }, { status: response.status });
    }

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Tôi chưa tìm được câu trả lời thích hợp.';

    return NextResponse.json({ text: aiText });

  } catch (error) {
    console.error('❌ Lỗi sập hệ thống API Chat:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}