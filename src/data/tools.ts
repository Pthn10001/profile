import type { ToolItem } from '@/types/portfolio';

/**
 * DỮ LIỆU MẪU CHUẨN CHO TRANG `/cong-cu`
 * Chủ sở hữu có thể thay thế trực tiếp các mục bên dưới bằng danh sách tool thật
 * và đổi `status` sang `'available'` kèm `demoUrl` khi phát hành sản phẩm.
 */
export const toolsData: ToolItem[] = [
  {
    id: 'tool-auto-data-cleaner',
    name: 'Tool Chuẩn hóa & Tổng hợp File Excel / CSV',
    summary:
      'Mẫu giải pháp tự động gộp nhiều file báo cáo, lọc trùng lặp, chuẩn hóa định dạng ngày/số và xuất file tổng hợp chỉ trong vài giây.',
    category: 'Tự động hóa',
    status: 'sample',
    features: [
      'Gộp hàng loạt file CSV/Excel theo cấu trúc cột tùy chỉnh',
      'Tự động phát hiện dòng lỗi, trùng mã hoặc thiếu dữ liệu',
      'Xuất báo cáo tổng hợp sạch sẵn sàng nhập hệ thống',
    ],
    tags: ['Python', 'Automation', 'Excel/CSV'],
    pricingLabel: 'Liên hệ báo giá',
  },
  {
    id: 'tool-web-scraper-monitor',
    name: 'Tool Thu thập & Theo dõi Dữ liệu Web',
    summary:
      'Mẫu giải pháp thu thập thông tin công khai định kỳ (giá sản phẩm, tin đăng, danh mục) và xuất bảng theo dõi hoặc gửi thông báo tự động.',
    category: 'Tự động hóa',
    status: 'sample',
    features: [
      'Lập lịch kiểm tra dữ liệu theo khung giờ mong muốn',
      'Lọc theo từ khóa và xuất dữ liệu ra Excel / JSON',
      'Hỗ trợ mở rộng gửi cảnh báo khi dữ liệu thay đổi',
    ],
    tags: ['Python', 'Node.js', 'Automation'],
    pricingLabel: 'Liên hệ báo giá',
  },
  {
    id: 'tool-portfolio-generator',
    name: 'Bộ Khung Tạo Bio Link & Web Cá Nhân Nhanh',
    summary:
      'Mẫu tiện ích tạo trang giới thiệu cá nhân tích hợp nút Zalo, Facebook, gọi điện và danh mục dịch vụ tối ưu cho di động.',
    category: 'Tiện ích Web',
    status: 'custom',
    features: [
      'Bố cục tối ưu xem trên điện thoại từ link Zalo/Facebook/TikTok',
      'Tùy biến màu sắc, ảnh đại diện và danh sách nút liên hệ',
      'Tốc độ tải cực nhanh, không tốn chi phí duy trì máy chủ',
    ],
    tags: ['Next.js', 'TypeScript', 'Web Tool'],
    pricingLabel: 'Liên hệ báo giá',
  },
  {
    id: 'tool-ai-doc-assistant',
    name: 'Tool Trợ lý Hỏi Đáp Tài Liệu Nội Bộ (AI / RAG)',
    summary:
      'Mẫu giải pháp nạp tài liệu PDF/Word/Markdown để tra cứu nhanh nội dung, tóm tắt ý chính và trả lời câu hỏi theo ngữ cảnh.',
    category: 'AI & Hỗ trợ',
    status: 'custom',
    features: [
      'Tìm kiếm ngữ nghĩa trong kho tài liệu học tập hoặc nội bộ',
      'Trích dẫn đoạn nguồn giúp kiểm chứng câu trả lời chính xác',
      'Có thể tùy chỉnh giao diện Web riêng theo nhu cầu',
    ],
    tags: ['AI/RAG', 'Python', 'Web Tool'],
    pricingLabel: 'Liên hệ báo giá',
  },
];
