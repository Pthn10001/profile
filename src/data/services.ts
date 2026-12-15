import type { FaqItem, ProcessStep, ServiceItem } from '@/types/portfolio';

export const servicesData: ServiceItem[] = [
  {
    id: 'thiet-ke-web-ca-nhan',
    title: 'Thiết kế Web cá nhân & Landing Page',
    subtitle: 'Giao diện hiện đại, chuẩn SEO, tốc độ tải nhanh trên mọi thiết bị.',
    description:
      'Xây dựng website giới thiệu bản thân (Portfolio/CV online), trang giới thiệu dịch vụ, cửa hàng nhỏ hoặc Landing Page sự kiện. Mã nguồn sạch, dễ tự chỉnh sửa nội dung sau khi bàn giao.',
    pricingLabel: 'Liên hệ báo giá',
    suitableFor: [
      'Cá nhân, freelancer, sinh viên muốn có trang Portfolio / Profile chuyên nghiệp',
      'Chủ shop, dịch vụ cá nhân cần Landing Page giới thiệu và kéo khách về Zalo/Facebook',
    ],
    deliverables: [
      'Giao diện thiết kế responsive mượt trên Mobile, Tablet và Desktop',
      'Tối ưu tốc độ tải trang, chuẩn SEO cơ bản (Meta, OpenGraph)',
      'Tích hợp nút liên hệ nhanh (Zalo, Facebook, Gọi điện, Email)',
      'Hỗ trợ triển khai (deploy) lên Vercel / Netlify / Hosting và hướng dẫn cập nhật',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    icon: 'globe',
    featured: true,
  },
  {
    id: 'phat-trien-tool-ho-tro',
    title: 'Phát triển Tool hỗ trợ & Automation',
    subtitle: 'Tự động hóa tác vụ lặp lại, xử lý dữ liệu nhanh và tiết kiệm thời gian.',
    description:
      'Thiết kế và lập trình các công cụ tiện ích chạy trên Web hoặc Desktop/CLI theo đúng bài toán thực tế của bạn: tổng hợp dữ liệu, chuyển đổi định dạng file, tự động hóa thao tác hoặc tích hợp API/AI.',
    pricingLabel: 'Liên hệ báo giá',
    suitableFor: [
      'Người làm việc văn phòng, kinh doanh online cần tự động hóa thao tác lặp lại',
      'Nhóm kỹ thuật / sinh viên cần công cụ hỗ trợ kiểm thử, xử lý dữ liệu hoặc báo cáo',
    ],
    deliverables: [
      'Phân tích bài toán và chốt đầu vào/đầu ra rõ ràng trước khi lập trình',
      'Công cụ gọn nhẹ, có hướng dẫn sử dụng chi tiết bằng Tiếng Việt',
      'Xử lý các trường hợp lỗi dữ liệu biên để vận hành ổn định',
      'Hỗ trợ chỉnh sửa và bảo hành lỗi kỹ thuật sau bàn giao',
    ],
    techStack: ['Python', 'TypeScript', 'Node.js', 'Next.js', 'REST API'],
    icon: 'wrench',
    featured: true,
  },
  {
    id: 'code-thue-theo-yeu-cau',
    title: 'Dịch vụ Code thuê theo yêu cầu',
    subtitle: 'Xây dựng ứng dụng Web/Mobile, REST API, Microservices và tính năng tùy chỉnh.',
    description:
      'Nhận phát triển trọn gói hoặc từng phân hệ (Frontend, Backend API, Mobile App, tích hợp AI/RAG) theo tài liệu đặc tả. Cam kết cấu trúc mã nguồn rõ ràng, dễ đọc, có tài liệu hướng dẫn chạy và giải thích luồng xử lý.',
    pricingLabel: 'Liên hệ báo giá',
    suitableFor: [
      'Khách hàng cần xây dựng MVP, hệ thống quản lý nội bộ hoặc nâng cấp chức năng mới',
      'Sinh viên / nhóm dự án cần hỗ trợ kỹ thuật, hoàn thiện module hoặc tối ưu hệ thống',
    ],
    deliverables: [
      'Mã nguồn đầy đủ trên Git, chia cấu trúc Clean Code rõ ràng',
      'Tài liệu hướng dẫn cài đặt, chạy dự án và mô tả API/luồng chính',
      'Demo tiến độ từng giai đoạn để kiểm tra sát yêu cầu thực tế',
      'Hỗ trợ fix bug phát sinh trong phạm vi đã chốt',
    ],
    techStack: ['Java Spring Boot', 'Next.js', 'React', 'Flutter', 'PostgreSQL', 'Docker'],
    icon: 'code',
    featured: true,
  },
];

export const workProcessSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Tiếp nhận yêu cầu',
    description:
      'Trao đổi nhanh qua Zalo, Facebook, Điện thoại hoặc Email để nắm rõ mục tiêu, chức năng mong muốn và thời hạn dự kiến.',
  },
  {
    step: '02',
    title: 'Tư vấn & Báo giá',
    description:
      'Đề xuất giải pháp kỹ thuật tối ưu, chốt rõ phạm vi đầu ra (scope), lộ trình bàn giao và báo giá phù hợp bài toán.',
  },
  {
    step: '03',
    title: 'Triển khai & Demo',
    description:
      'Phát triển theo từng mốc rõ ràng, gửi bản demo xem trước để bạn kiểm tra trực tiếp và điều chỉnh kịp thời.',
  },
  {
    step: '04',
    title: 'Bàn giao & Hỗ trợ',
    description:
      'Bàn giao đầy đủ mã nguồn, hướng dẫn sử dụng/triển khai và tiếp tục hỗ trợ kỹ thuật nếu phát sinh lỗi trong phạm vi đã chốt.',
  },
];

export const serviceFaqs: FaqItem[] = [
  {
    question: 'Tại sao các dịch vụ để "Liên hệ báo giá" thay vì giá cố định?',
    answer:
      'Mỗi website, tool hoặc yêu cầu lập trình đều có độ phức tạp, số lượng chức năng và thời hạn khác nhau. Trao đổi nhanh giúp báo giá sát thực tế nhất để bạn không phải trả thêm cho những phần không cần thiết.',
  },
  {
    question: 'Tôi cần chuẩn bị gì trước khi nhắn hỏi báo giá?',
    answer:
      'Bạn chỉ cần mô tả ngắn gọn ý tưởng (muốn làm web gì / tool giải quyết việc gì), ví dụ tham khảo nếu có và thời gian mong muốn hoàn thành. Nếu chưa rõ kỹ thuật, mình sẽ tư vấn từ đầu.',
  },
  {
    question: 'Sau khi bàn giao có được hỗ trợ chỉnh sửa hoặc sửa lỗi không?',
    answer:
      'Có. Mọi sản phẩm bàn giao đều đi kèm hướng dẫn sử dụng/cài đặt và được hỗ trợ sửa lỗi kỹ thuật trong phạm vi chức năng đã thống nhất.',
  },
  {
    question: 'Liên hệ qua kênh nào sẽ được phản hồi nhanh nhất?',
    answer:
      'Nhanh nhất là nhắn Zalo hoặc gọi trực tiếp qua số 0783 872 425, hoặc nhắn tin Facebook. Với yêu cầu cần đính kèm nhiều tài liệu, bạn có thể gửi qua Email Phanthnhien27@gmail.com.',
  },
];
