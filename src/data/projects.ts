import type { ProjectItem } from '@/types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'fcaj-rag-chat',
    title: 'FCAJ RAG Chatbot — Hỏi Đáp Tài Liệu AI trên AWS',
    summary:
      'Xây dựng chatbot hỏi đáp dữ liệu PDF sử dụng kiến trúc RAG; xử lý trích xuất văn bản, lập chỉ mục vector và tối ưu truy vấn theo ngữ cảnh, triển khai Docker trên AWS.',
    description:
      'Dự án thuộc chương trình First Cloud AI Journey (FCAJ), phát triển ứng dụng RAG hỏi đáp tài liệu dựa trên Kotaemon kết hợp LLM / LangChain và Vector DB. Hệ thống cho phép tải lên tài liệu PDF, tìm kiếm ngữ nghĩa và trả lời kèm trích dẫn chính xác, được đóng gói Docker và vận hành chuẩn trên AWS.',
    role: 'Thực tập sinh kỹ thuật (FCAJ Program)',
    highlights: [
      'Thiết kế luồng xử lý trích xuất văn bản (chunking), lập chỉ mục Vector DB và tối ưu truy vấn theo ngữ cảnh.',
      'Tích hợp mô hình ngôn ngữ lớn (LLM / LangChain) trả lời kèm trích dẫn nguồn từ tài liệu tải lên.',
      'Đóng gói Docker và triển khai trên AWS với lưu trữ bền vững, sao lưu, giám sát và phân quyền IAM.',
    ],
    tags: ['Python', 'RAG', 'LangChain', 'Vector DB', 'Docker', 'AWS'],
    thumbnailUrl: '/images/project-devnotes.svg?v=2',
    repoUrl: 'https://github.com/ngocchau04/fcaj-rag-chat',
    featured: true,
    year: 2026,
  },
  {
    id: 'microservices-webbansach',
    title: 'Microservices-webbansach — Hệ Thống Bán Sách',
    summary:
      'Xây dựng hệ thống bán sách kiến trúc Microservices độc lập tích hợp AI Chatbot gợi ý sách; thiết kế giao diện mua sắm và trang quản trị.',
    description:
      'Hệ thống thương mại điện tử bán sách thiết kế theo kiến trúc Microservices tách biệt gồm Web Frontend, API Gateway và các dịch vụ chuyên biệt (identity, catalog, checkout, media, notification, reporting, support) kèm trợ lý AI Chatbot hỗ trợ tra cứu và gợi ý sách.',
    role: 'Phát triển hệ thống & Giao diện',
    highlights: [
      'Xây dựng backend Microservices độc lập (Spring Boot / API Gateway) dễ mở rộng và bảo trì.',
      'Tích hợp AI Chatbot hỗ trợ truy vấn và gợi ý sách thông minh cho người dùng.',
      'Thiết kế cổng mua sắm (Storefront) và trang quản trị (Admin Portal) đóng gói bằng Docker.',
    ],
    tags: ['Java', 'Spring Boot', 'Microservices', 'React', 'Docker'],
    thumbnailUrl: '/images/project-commerce.svg?v=2',
    repoUrl: 'https://github.com/ngocchau04/Microservices-webbansach',
    featured: true,
    year: 2026,
  },
  {
    id: 'foodfast-delivery',
    title: 'Delivery — Quản Lý & Giao Nhận (FoodFast)',
    summary:
      'Phát triển dashboard theo dõi trạng thái đơn hàng; thiết kế các endpoint RESTful API tính toán lộ trình, phân quyền người dùng và thanh toán VNPay.',
    description:
      'Ứng dụng web đặt và quản lý giao nhận đơn hàng xây dựng với Java 21 / Spring Boot, React / Thymeleaf và MySQL. Cung cấp 3 phân hệ cho Khách hàng, Nhà hàng và Quản trị viên, hỗ trợ theo dõi trạng thái đơn hàng, quản lý giao hàng/drone, phân quyền và thanh toán trực tuyến VNPay.',
    role: 'Phát triển Web & RESTful API',
    highlights: [
      'Phát triển dashboard theo dõi trạng thái xử lý và giao nhận đơn hàng theo thời gian thực.',
      'Thiết kế các endpoint RESTful API phục vụ tính toán lộ trình và phân quyền người dùng (Spring Security).',
      'Tích hợp thanh toán VNPay, quản lý thực đơn/đánh giá và đóng gói Docker.',
    ],
    tags: ['React', 'Java', 'Spring Boot', 'RESTful API', 'MySQL', 'Docker'],
    thumbnailUrl: '/images/project-sentinel.svg?v=2',
    repoUrl: 'https://github.com/thang0316/delivery',
    featured: true,
    year: 2026,
  },
  {
    id: 'grocery-shopping-app',
    title: 'Grocery-Shopping-App — Ứng Dụng Mua Sắm Thực Phẩm',
    summary:
      'Phát triển mô-đun quản trị mobile bằng Flutter & Dart theo dõi sản phẩm, kho hàng và đơn bán lẻ; tối ưu giao diện thao tác dữ liệu kết nối RESTful API.',
    description:
      'Hệ thống ứng dụng di động mua sắm thực phẩm đa nền tảng kết hợp Flutter/Dart (`mobile_app`) và Java Backend (`backend`), kèm tài liệu thiết kế cơ sở dữ liệu (`Database_Design.md`). Tập trung vào trải nghiệm quản trị kho hàng, danh mục sản phẩm và xử lý đơn hàng bán lẻ trên di động.',
    role: 'Phát triển Mobile App (Flutter / Dart)',
    highlights: [
      'Phát triển mô-đun quản trị mobile theo dõi tồn kho, danh mục sản phẩm và xử lý đơn hàng khách hàng.',
      'Tối ưu giao diện thao tác dữ liệu mượt mà trên di động và tích hợp đồng bộ qua RESTful API.',
      'Chuẩn hóa thiết kế cơ sở dữ liệu và đóng gói môi trường bằng Docker.',
    ],
    tags: ['Flutter', 'Dart', 'RESTful API', 'Java', 'Docker'],
    thumbnailUrl: '/images/project-shortlink.svg?v=2',
    repoUrl: 'https://github.com/Grocery-App-Dev-Team/Grocery-Shopping-App',
    featured: false,
    year: 2026,
  },
  {
    id: 'nckh-blip-multimodal',
    title: 'Nghiên Cứu Mô Hình Đa Phương Thức (BLIP — NCKH)',
    summary:
      'Phân tích kiến trúc mã nguồn mô hình thị giác – ngôn ngữ BLIP; tinh chỉnh (fine-tune) checkpoint trên tập dữ liệu cho bài toán truy vấn ảnh – văn bản.',
    description:
      'Đề tài Nghiên cứu Khoa học (NCKH) tập trung vào học sâu đa phương thức (Multimodal Deep Learning) sử dụng PyTorch và kiến trúc BLIP. Dự án phân tích cấu trúc mã nguồn mô hình thị giác – ngôn ngữ và thực nghiệm tinh chỉnh (fine-tuning) trên Jupyter Notebook cho bài toán suy luận và truy vấn chéo ảnh – văn bản.',
    role: 'Thành viên nhóm Nghiên cứu Khoa học',
    highlights: [
      'Phân tích kiến trúc mô hình thị giác – ngôn ngữ (Vision-Language Model) BLIP.',
      'Tinh chỉnh pretrained checkpoints bằng PyTorch trên tập dữ liệu đa phương thức cho bài toán truy vấn ảnh – văn bản.',
      'Ghi nhận đầy đủ quy trình thực nghiệm và đánh giá mô hình trong `NCKH.ipynb`.',
    ],
    tags: ['Python', 'PyTorch', 'BLIP', 'Jupyter Notebook'],
    thumbnailUrl: '/images/project-taskflow.svg?v=2',
    repoUrl: 'https://github.com/Khoi123345/NCKH',
    featured: false,
    year: 2026,
  },
  {
    id: 'website-bakery',
    title: 'WebsiteBakery — Website Cửa Hàng Bánh (PHP MVC)',
    summary:
      'Website bán bánh trực tuyến xây dựng theo kiến trúc MVC thuần bằng PHP, CSS và JavaScript với trang khách hàng và trang quản trị tách biệt.',
    description:
      'Website thương mại điện tử cửa hàng bánh tổ chức theo mô hình Model–View–Controller (`app/controllers`, `app/models`, `app/views`, `public/`), phân tách rõ khu vực mua sắm cho khách hàng (`index.php`) và trang quản trị sản phẩm/tổng quan (`admin.php`).',
    role: 'Thành viên nhóm phát triển',
    highlights: [
      'Tổ chức mã nguồn rõ ràng theo kiến trúc PHP MVC tách biệt Controller, Model và View.',
      'Xây dựng đầy đủ trang người dùng và trang quản trị sản phẩm, đơn hàng.',
    ],
    tags: ['PHP', 'JavaScript', 'HTML/CSS'],
    thumbnailUrl: '/images/project-uikit.svg?v=2',
    repoUrl: 'https://github.com/Julian12504/WebsiteBakery',
    featured: false,
    year: 2026,
  },
];
