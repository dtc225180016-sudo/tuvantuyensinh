
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white mt-auto">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} University Admissions Portal. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-2">
            Địa chỉ: 123 Đường ABC, Quận XYZ, Thành phố HCM | Email: tuyensinh@university.edu.vn | Hotline: 1900 1234
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
