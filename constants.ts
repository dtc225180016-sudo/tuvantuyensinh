
import type { Major, FAQItem } from './types';

export const MAJORS_DATA: Major[] = [
  {
    id: 'cntt',
    name: 'Công nghệ Thông tin',
    code: '7480201',
    faculty: 'Khoa học Máy tính',
    description: 'Ngành Công nghệ thông tin đào tạo kiến thức nền tảng và chuyên sâu về phần mềm, phần cứng, mạng máy tính và an toàn thông tin.',
    trainingGoals: 'Đào tạo kỹ sư có khả năng phân tích, thiết kế, xây dựng và vận hành các hệ thống phần mềm, quản trị mạng và bảo mật.',
    curriculum: ['Nhập môn lập trình', 'Cấu trúc dữ liệu & giải thuật', 'Cơ sở dữ liệu', 'Mạng máy tính', 'An toàn thông tin', 'Phát triển web'],
    admissionCombinations: [
      { combination: 'A00 (Toán, Lý, Hóa)', quota: 150 },
      { combination: 'A01 (Toán, Lý, Anh)', quota: 100 }
    ],
    admissionScores: [
      { year: 2021, score: 26.5 },
      { year: 2022, score: 27.0 },
      { year: 2023, score: 27.25 }
    ],
    jobOpportunities: ['Lập trình viên', 'Kỹ sư phần mềm', 'Chuyên viên quản trị mạng', 'Chuyên viên an ninh mạng', 'Nhà phân tích dữ liệu'],
    tuition: 'Khoảng 25 triệu VNĐ/năm',
    scholarships: 'Học bổng khuyến khích học tập, học bổng doanh nghiệp cho sinh viên xuất sắc.',
    academicAdvisor: 'PGS. TS. Nguyễn Văn A'
  },
  {
    id: 'qtkd',
    name: 'Quản trị Kinh doanh',
    code: '7340101',
    faculty: 'Kinh tế & Quản lý',
    description: 'Ngành Quản trị Kinh doanh cung cấp kiến thức toàn diện về quản lý doanh nghiệp, marketing, tài chính, nhân sự và chiến lược kinh doanh.',
    trainingGoals: 'Đào tạo cử nhân có năng lực quản lý, điều hành và phát triển các hoạt động kinh doanh trong môi trường toàn cầu hóa.',
    curriculum: ['Kinh tế vi mô', 'Marketing căn bản', 'Quản trị nhân sự', 'Tài chính doanh nghiệp', 'Quản trị chiến lược', 'Luật kinh tế'],
    admissionCombinations: [
      { combination: 'A00 (Toán, Lý, Hóa)', quota: 80 },
      { combination: 'A01 (Toán, Lý, Anh)', quota: 70 },
      { combination: 'D01 (Toán, Văn, Anh)', quota: 100 }
    ],
    admissionScores: [
      { year: 2021, score: 25.0 },
      { year: 2022, score: 25.5 },
      { year: 2023, score: 25.75 }
    ],
    jobOpportunities: ['Chuyên viên marketing', 'Quản lý thương hiệu', 'Chuyên viên nhân sự', 'Nhà phân tích tài chính', 'Khởi nghiệp'],
    tuition: 'Khoảng 22 triệu VNĐ/năm',
    scholarships: 'Học bổng tài năng, học bổng trao đổi sinh viên quốc tế.',
    academicAdvisor: 'TS. Trần Thị B'
  },
  {
    id: 'nnanh',
    name: 'Ngôn ngữ Anh',
    code: '7220201',
    faculty: 'Ngoại ngữ',
    description: 'Ngành Ngôn ngữ Anh đào tạo chuyên sâu về tiếng Anh, văn hóa, văn học của các nước nói tiếng Anh, và các kỹ năng biên phiên dịch.',
    trainingGoals: 'Đào tạo cử nhân sử dụng thành thạo tiếng Anh, có kiến thức về văn hóa-xã hội, và có khả năng làm việc trong các lĩnh vực đòi hỏi ngoại ngữ.',
    curriculum: ['Ngữ âm - Âm vị học', 'Cú pháp học', 'Văn hóa Anh-Mỹ', 'Dịch thuật Anh-Việt', 'Tiếng Anh thương mại', 'Phương pháp giảng dạy tiếng Anh'],
    admissionCombinations: [
      { combination: 'D01 (Toán, Văn, Anh)', quota: 200 }
    ],
    admissionScores: [
      { year: 2021, score: 24.5 },
      { year: 2022, score: 25.0 },
      { year: 2023, score: 25.15 }
    ],
    jobOpportunities: ['Biên phiên dịch viên', 'Giáo viên tiếng Anh', 'Chuyên viên đối ngoại', 'Content creator', 'Hướng dẫn viên du lịch quốc tế'],
    tuition: 'Khoảng 20 triệu VNĐ/năm',
    scholarships: 'Học bổng cho sinh viên có chứng chỉ IELTS/TOEFL cao, học bổng trao đổi văn hóa.',
    academicAdvisor: 'ThS. Lê Hoàng C'
  }
];

export const FAQ_DATA: FAQItem[] = [
    {
        question: "Điều kiện xét tuyển học bạ của trường là gì?",
        answer: "Trường xét tuyển học bạ dựa trên tổng điểm trung bình 3 môn trong tổ hợp xét tuyển của 5 học kỳ (lớp 10, lớp 11, và học kỳ 1 lớp 12). Điều kiện cụ thể về điểm sàn và hạnh kiểm sẽ được công bố trong đề án tuyển sinh hàng năm."
    },
    {
        question: "Hồ sơ đăng ký xét tuyển gồm những gì?",
        answer: "Một bộ hồ sơ đăng ký xét tuyển thông thường bao gồm: Phiếu đăng ký xét tuyển (theo mẫu của trường), bản photo công chứng học bạ THPT, bản photo công chứng CMND/CCCD, giấy chứng nhận ưu tiên (nếu có), và lệ phí xét tuyển."
    },
    {
        question: "Các ngành nào yêu cầu học lực giỏi?",
        answer: "Một số ngành chất lượng cao hoặc ngành có tính cạnh tranh cao như Công nghệ Thông tin, Y khoa, Răng-Hàm-Mặt thường có yêu cầu cao hơn về học lực. Chi tiết sẽ được nêu rõ trong thông báo tuyển sinh."
    },
    {
        question: "Thời hạn đăng ký xét tuyển là khi nào?",
        answer: "Thời gian nhận hồ sơ xét tuyển được chia thành nhiều đợt. Thí sinh cần theo dõi thông báo chính thức trên website tuyển sinh của trường để không bỏ lỡ các mốc thời gian quan trọng."
    },
    {
        question: "Lệ phí xét tuyển là bao nhiêu?",
        answer: "Lệ phí xét tuyển thay đổi tùy theo phương thức và được quy định bởi Bộ Giáo dục & Đào tạo cũng như nhà trường. Thông tin chi tiết sẽ được cập nhật hàng năm trên trang tuyển sinh."
    }
];
