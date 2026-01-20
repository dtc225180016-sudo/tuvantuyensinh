
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-brand-gold text-brand-blue'
        : 'text-white hover:bg-brand-blue/50'
    }`;

  return (
    <header className="bg-brand-blue shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-white text-2xl font-bold">
              Tư vấn Tuyển sinh
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClasses}>Trang chủ</NavLink>
              <NavLink to="/majors" className={navLinkClasses}>Ngành học</NavLink>
              <NavLink to="/faq" className={navLinkClasses}>FAQ</NavLink>
              <NavLink to="/consultation" className={navLinkClasses}>Đăng ký tư vấn</NavLink>
            </div>
          </div>
          <div className="hidden md:block">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-brand-light text-sm">Chào, {user.email}</span>
                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-red-600"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-brand-gold text-brand-blue px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-400 transition-colors"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
