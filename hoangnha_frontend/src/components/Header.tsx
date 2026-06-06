import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, Phone, Heart, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCartStore } from '../stores/store';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const cartItems = useCartStore((state) => state.getItemCount());

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm transition-colors">
      {/* Container chính với max-width 1880px */}
      <div className="w-full max-w-[1880px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        
        {/* === PHẦN TRÁI: Menu & Logo === */}
        <div className="flex items-center gap-6 md:gap-12">
          {/* Nút Menu Hamburger */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-black hover:text-gray-600 transition-colors"
          >
            {isOpen ? <X size={32} strokeWidth={1.5} /> : <Menu size={32} strokeWidth={1.5} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            {/* Thay thế src bằng đường dẫn logo thực tế của bạn */}
            <img 
              src="/logo-hoang-nha.png" 
              alt="Hoàng Nhã Logo" 
              className="h-14 md:h-16 object-contain"
              onError={(e) => {
                // Fallback nếu không tìm thấy ảnh logo
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            {/* Fallback Text Logo */}
            <div className="hidden text-center">
              <span className="text-xl md:text-2xl font-serif font-bold text-black tracking-widest uppercase">
                Hoàng Nhã
              </span>
            </div>
          </Link>
        </div>

        {/* === PHẦN GIỮA: Thanh tìm kiếm === */}
        <div className="hidden lg:flex flex-1 max-w-[600px] mx-8 items-end border-b border-black pb-1">
          <span className="font-bold text-black uppercase tracking-widest whitespace-nowrap mr-4 text-sm md:text-base">
            Tìm Kiếm
          </span>
          <input
            type="text"
            className="flex-1 w-full outline-none bg-transparent text-black"
            placeholder=""
          />
          <button className="p-1 text-black hover:text-gray-600 transition-colors">
            <Search size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* === PHẦN PHẢI: Actions (Gọi ngay, Tài khoản, Giỏ hàng, Yêu thích) === */}
        <div className="flex items-center gap-5 lg:gap-8">
          
          {/* Gọi Ngay */}
          <a href="tel:0123456789" className="hidden lg:flex items-center gap-2 text-black hover:text-gray-600 transition-colors">
            <Phone size={24} strokeWidth={1.5} />
            <span className="font-medium text-[15px]">Gọi Ngay</span>
          </a>

          {/* Tài Khoản */}
          {isAuthenticated ? (
            <div className="hidden lg:flex items-center gap-2 text-black hover:text-gray-600 transition-colors cursor-pointer group relative">
              <User size={24} strokeWidth={1.5} />
              <span className="font-medium text-[15px] max-w-[100px] truncate">
                {user?.full_name || 'Tài Khoản'}
              </span>
              
              {/* Dropdown Đăng xuất */}
              <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-gray-100 shadow-lg rounded-md hidden group-hover:block">
                <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-50">Hồ sơ</Link>
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                  Đăng xuất
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="hidden lg:flex items-center gap-2 text-black hover:text-gray-600 transition-colors">
              <User size={24} strokeWidth={1.5} />
              <span className="font-medium text-[15px]">Tài Khoản</span>
            </Link>
          )}

          {/* Giỏ Hàng */}
          <Link to="/cart" className="relative text-black hover:text-gray-600 transition-colors p-1">
            <ShoppingCart size={24} strokeWidth={1.5} />
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white rounded-full w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold">
                {cartItems}
              </span>
            )}
          </Link>

          {/* Yêu Thích (Wishlist) */}
          <Link to="/wishlist" className="text-black hover:text-gray-600 transition-colors p-1 hidden sm:block">
            <Heart size={24} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* === MOBILE MENU DROP DOWN === */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white animate-slide-up pb-4">
          <div className="px-4 py-4 border-b border-gray-100 flex items-center">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="flex-1 outline-none bg-gray-50 px-4 py-2 rounded-l-md"
            />
            <button className="bg-black text-white px-4 py-2 rounded-r-md">
              <Search size={20} />
            </button>
          </div>
          <nav className="flex flex-col px-4 pt-2">
            <Link to="/" className="text-black font-medium py-3 border-b border-gray-50">Trang chủ</Link>
            <Link to="/products" className="text-black font-medium py-3 border-b border-gray-50">Sản phẩm</Link>
            <Link to="/categories" className="text-black font-medium py-3 border-b border-gray-50">Danh mục</Link>
            
            <div className="pt-4 flex flex-col gap-2">
              <a href="tel:0123456789" className="flex items-center gap-2 text-black py-2">
                <Phone size={20} /> Hotline hỗ trợ
              </a>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="flex items-center gap-2 text-black py-2">
                    <User size={20} /> Hồ sơ của tôi
                  </Link>
                  <button onClick={handleLogout} className="text-left text-red-600 font-medium py-2">
                    Đăng xuất
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="flex items-center gap-2 text-black py-2">
                    <User size={20} /> Đăng nhập / Đăng ký
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};