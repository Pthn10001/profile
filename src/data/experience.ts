import type { ExperienceItem } from '@/types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'work-fcaj',
    type: 'work',
    title: 'Thực tập sinh kỹ thuật (Technical Intern)',
    organization: 'Chương trình FCAJ (First Cloud AI Journey)',
    period: '2026',
    achievements: [
      'Tìm hiểu quy trình xây dựng và vận hành ứng dụng tích hợp AI trên nền tảng đám mây AWS (Docker, lưu trữ bền vững, backup, monitoring, IAM).',
      'Nghiên cứu và ứng dụng mô hình ngôn ngữ lớn (LLM) cùng kiến trúc RAG vào bài toán hỏi đáp dữ liệu thực tế (FCAJ RAG Chatbot).',
    ],
  },
  {
    id: 'work-sales',
    type: 'work',
    title: 'Kinh doanh (Sales Executive)',
    organization: 'Chuyên viên tư vấn bất động sản',
    period: '6 tháng',
    achievements: [
      'Tiếp cận, lắng nghe nhu cầu và tư vấn thông tin giải pháp phù hợp cho từng khách hàng.',
      'Rèn luyện kỹ năng giao tiếp, đàm phán, phối hợp linh hoạt và chịu áp lực doanh số.',
    ],
  },
  {
    id: 'edu-sgu',
    type: 'education',
    title: 'Công nghệ thông tin (Chương trình Chất lượng cao)',
    organization: 'Trường Đại học Sài Gòn (SGU)',
    period: '2022 – 2027',
    achievements: [
      'Định hướng chuyên sâu phát triển phần mềm ứng dụng và hệ thống Web / Mobile (Java Spring Boot, .NET Core, React, Flutter, Microservices).',
      'Tham gia thực hiện dự án Nghiên cứu Khoa học về Mô hình Đa phương thức (BLIP — PyTorch) cho bài toán truy vấn ảnh – văn bản.',
    ],
  },
];
