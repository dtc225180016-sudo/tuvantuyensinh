
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="text-center py-16 px-4 bg-white rounded-lg shadow-xl">
      <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue mb-4">
        Chào mừng đến với Cổng thông tin Tuyển sinh
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
        Khám phá các ngành học, tra cứu thông tin tuyển sinh và nhận tư vấn 24/7 từ trợ lý AI thông minh của chúng tôi.
      </p>
      <div className="space-y-4 sm:space-y-0 sm:space-x-4">
        <Link 
          to="/majors" 
          className="inline-block bg-brand-blue text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-900 transition-transform transform hover:scale-105"
        >
          Khám phá Ngành học
        </Link>
        <Link 
          to="/consultation"
          className="inline-block bg-brand-gold text-brand-blue font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105"
        >
          Đăng ký Tư vấn
        </Link>
      </div>
       <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-brand-light rounded-lg">
                <h3 className="text-2xl font-bold text-brand-blue mb-2">Thông tin Chi tiết</h3>
                <p className="text-gray-700">Tìm hiểu mọi thứ về chương trình đào tạo, điểm chuẩn, và cơ hội nghề nghiệp.</p>
            </div>
            <div className="p-6 bg-brand-light rounded-lg">
                <h3 className="text-2xl font-bold text-brand-blue mb-2">So sánh Ngành học</h3>
                <p className="text-gray-700">Đặt các ngành học cạnh nhau để đưa ra lựa chọn sáng suốt nhất cho tương lai.</p>
            </div>
            <div className="p-6 bg-brand-light rounded-lg">
                <h3 className="text-2xl font-bold text-brand-blue mb-2">Tư vấn AI 24/7</h3>
                <p className="text-gray-700">Chatbot thông minh luôn sẵn sàng giải đáp mọi thắc mắc của bạn bất cứ lúc nào.</p>
            </div>
        </div>
    </div>
  );
};

export default HomePage;
