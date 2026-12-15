import type { SkillGroup } from '@/types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Ngôn ngữ lập trình',
    description: 'Nền tảng lập trình đa ngôn ngữ cho Web, Mobile, Backend và AI.',
    items: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'C#' },
      { name: 'Dart' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'HTML/CSS' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Hệ thống',
    description: 'Thiết kế hệ thống tách biệt, xây dựng API và kiến trúc Microservices.',
    items: [
      { name: 'Spring Boot' },
      { name: '.NET Core' },
      { name: 'Microservices' },
      { name: 'RESTful API' },
    ],
  },
  {
    id: 'frontend-mobile',
    category: 'Frontend & Mobile',
    description: 'Phát triển giao diện Web tương tác và ứng dụng di động đa nền tảng.',
    items: [{ name: 'React' }, { name: 'Flutter' }],
  },
  {
    id: 'ai-data',
    category: 'Trí tuệ nhân tạo & Dữ liệu',
    description: 'Xây dựng hệ thống hỏi đáp RAG và tinh chỉnh mô hình đa phương thức.',
    items: [
      { name: 'RAG' },
      { name: 'LangChain' },
      { name: 'Vector DB' },
      { name: 'PyTorch' },
    ],
  },
  {
    id: 'databases',
    category: 'Cơ sở dữ liệu',
    description: 'Thiết kế lược đồ và truy vấn dữ liệu quan hệ & phi quan hệ.',
    items: [{ name: 'SQL / MySQL' }, { name: 'NoSQL (MongoDB)' }],
  },
  {
    id: 'tools-workflows',
    category: 'Công cụ & Quy trình',
    description: 'Đóng gói container, quản lý mã nguồn, kiểm thử API và tự động hóa.',
    items: [
      { name: 'Docker' },
      { name: 'Docker Compose' },
      { name: 'Git / GitHub' },
      { name: 'n8n' },
      { name: 'Postman' },
    ],
  },
];
