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
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm transition-colors">
      {/* Container chính giới hạn chiều ngang, cao h-24 đúng chuẩn */}
      <div className="w-full max-w-[1880px] mx-auto px-4 md:px-8 h-24 flex items-center justify-between">
        
        {/* === PHẦN TRÁI: Menu Mobile & Logo Thương Hiệu === */}
        <div className="flex items-center gap-4">
          {/* Nút Hamburger chỉ xuất hiện trên thiết bị di động */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-1 text-black hover:text-gray-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>

          {/* Khối hiển thị Logo kèm chữ phụ đề */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/logo-hoang-nha.png" 
              alt="Hoàng Nhã Logo" 
              className="h-14 md:h-16 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="flex flex-col text-left">
              <span className="text-lg md:text-xl font-serif font-bold text-black tracking-widest uppercase leading-tight">
                Hoàng Nhã
              </span>
              <span className="text-[9px] text-gray-500 tracking-wider uppercase font-semibold">
                Thời trang & Phụ kiện
              </span>
            </div>
          </Link>
        </div>

        {/* === PHẦN GIỮA: Menu điều hướng chính (Theo ảnh mẫu) === */}
        <nav className="hidden lg:flex items-center gap-8 font-bold text-black text-base">
          <Link to="/categories" className="hover:opacity-60 transition-opacity">Thể loại</Link>
          <Link to="/new-arrivals" className="hover:opacity-60 transition-opacity">Hàng mới</Link>
          <Link to="/products/nam" className="hover:opacity-60 transition-opacity">Nam</Link>
          <Link to="/products/nu" className="hover:opacity-60 transition-opacity">Nữ</Link>
          <Link to="/products/do-ngu" className="hover:opacity-60 transition-opacity">Đồ ngủ</Link>
        </nav>

        {/* === PHẦN PHẢI: Thanh tìm kiếm & Nhóm icon tính năng thuần === */}
        <div className="flex items-center gap-6">
          
          {/* Thanh tìm kiếm dạng gạch dưới - Ẩn trên mobile nhỏ, hiện từ md */}
          <div className="hidden md:flex items-center border-b border-black pb-1 w-40 lg:w-48">
            <input
              type="text"
              className="w-full bg-transparent text-center text-xs font-bold tracking-widest text-black placeholder-black outline-none"
              placeholder="TÌM KIẾM"
            />
            <button className="text-black hover:opacity-60 transition-opacity ml-1" aria-label="Tìm kiếm">
              <Search size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Nhóm Icon tương tác (Giản lược text để khớp thiết kế tối giản) */}
          <div className="flex items-center gap-4 text-black">
            
            {/* Gọi Ngay (Chỉ hiển thị icon mảnh) */}
            <a href="tel:0123456789" className="hover:opacity-60 transition-opacity" aria-label="Hotline">
              <Phone size={22} strokeWidth={1.5} />
            </a>

            {/* Tài Khoản (Giữ nguyên logic Dropdown khi hover) */}
            {isAuthenticated ? (
              <div className="relative group cursor-pointer py-1">
                <div className="hover:opacity-60 transition-opacity">
                  <User size={22} strokeWidth={1.5} />
                </div>
                {/* Dropdown Menu Đăng xuất */}
                <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-gray-100 shadow-lg rounded-md hidden group-hover:block z-50">
                  <div className="px-4 py-2 text-xs text-gray-400 border-b border-gray-50 truncate max-w-full">
                    {user?.full_name || 'Tài khoản'}
                  </div>
                  <Link to="/profile" className="block px-4 py-2 text-sm text-black hover:bg-gray-50">Hồ sơ</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                    Đăng xuất
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="hover:opacity-60 transition-opacity" aria-label="Đăng nhập">
                <User size={22} strokeWidth={1.5} />
              </Link>
            )}

            {/* Giỏ Hàng (Giữ nguyên badge số lượng) */}
            <Link to="/cart" className="relative p-1 hover:opacity-60 transition-opacity" aria-label="Giỏ hàng">
              <ShoppingCart size={22} strokeWidth={1.5} />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white rounded-full w-[16px] h-[16px] flex items-center justify-center text-[9px] font-bold">
                  {cartItems}
                </span>
              )}
            </Link>

            {/* Yêu thích (Ẩn trên màn hình hẹp, hiện trên màn lớn) */}
            <Link to="/wishlist" className="hidden xl:block p-1 hover:opacity-60 transition-opacity" aria-label="Yêu thích">
              <Heart size={22} strokeWidth={1.5} />
            </Link>

          </div>
        </div>

      </div>

      {/* === MOBILE MENU DROP DOWN (Giữ nguyên logic điều hướng mobile của bạn) === */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white pb-4">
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
            <Link to="/categories" className="text-black font-medium py-3 border-b border-gray-50">Thể loại</Link>
            <Link to="/new-arrivals" className="text-black font-medium py-3 border-b border-gray-50">Hàng mới</Link>
            <Link to="/products/nam" className="text-black font-medium py-3 border-b border-gray-50">Nam</Link>
            <Link to="/products/nu" className="text-black font-medium py-3 border-b border-gray-50">Nữ</Link>
            <Link to="/products/do-ngu" className="text-black font-medium py-3 border-b border-gray-50">Đồ ngủ</Link>
            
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
                <Link to="/login" className="flex items-center gap-2 text-black py-2">
                  <User size={20} /> Đăng nhập / Đăng ký
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};