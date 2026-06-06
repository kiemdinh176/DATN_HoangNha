import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Smartphone, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-black text-white mt-20 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Top Contact Section */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-32 mb-10">
          <div className="flex items-center gap-3">
            <Smartphone size={28} />
            <span className="text-sm">Hotline: 0979026169</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={28} />
            <span className="text-sm">Hoangnhashop.com</span>
          </div>
        </div>

        {/* Top Divider */}
        <div className="border-t border-gray-800 mb-12"></div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          
          {/* Newsletter & Socials */}
          <div className="md:col-span-4 flex flex-col items-center mb-8 md:mb-0">
            <h3 className="text-xl font-medium mb-8 text-center leading-snug">
              ĐĂNG KÝ NHẬN TIN<br />KHUYẾN MÃI
            </h3>
            <div className="relative w-full max-w-xs mb-8">
              <input 
                type="email" 
                placeholder="Nhập email của bạn" 
                className="bg-transparent w-full pb-2 border-b border-gray-600 outline-none text-sm text-gray-300 placeholder-gray-500 pr-10"
              />
              <button className="absolute right-0 top-0 text-white hover:text-gray-300 transition-colors">
                <Mail size={24} />
              </button>
            </div>
            <div className="flex gap-4 items-center">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Facebook size={28} fill="white" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Instagram size={28} />
              </a>
              {/* Tiktok Custom Icon */}
              <a href="#" className="w-7 h-7 rounded-full border border-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              {/* Zalo Custom Icon */}
              <a href="#" className="w-7 h-7 bg-white text-black text-[10px] font-bold flex items-center justify-center rounded-sm hover:opacity-80 transition-opacity">
                Zalo
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            {/* Khám Phá */}
            <div>
              <h4 className="font-bold text-base mb-6">KHÁM PHÁ</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><Link to="#" className="hover:text-white transition-colors">Áo khoác</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Áo thun</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Váy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Đầm</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Tạp chí thời trang</Link></li>
              </ul>
            </div>

            {/* Về Couple TX */}
            <div>
              <h4 className="font-bold text-base mb-6">VỀ COUPLE TX</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><Link to="#" className="hover:text-white transition-colors">Giới thiệu</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Công nghệ sản xuất</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Hệ thống cửa hàng</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Cơ hội việc làm</Link></li>
              </ul>
            </div>

            {/* Tài Khoản */}
            <div>
              <h4 className="font-bold text-base mb-6">TÀI KHOẢN</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><Link to="#" className="hover:text-white transition-colors">Đăng nhập/ Đăng ký</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Lịch sử mua hàng</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Danh sách địa chỉ</Link></li>
              </ul>
            </div>

            {/* Hỗ Trợ Khách Hàng */}
            <div>
              <h4 className="font-bold text-base mb-6">HỖ TRỢ KHÁCH HÀNG</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><Link to="#" className="hover:text-white transition-colors">Điều khoản sử dụng</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Chính sách bảo mật</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Chính sách đổi hàng</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Chính sách bảo hành</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Thanh toán VNPAY</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Hướng dẫn chọn size</Link></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Divider & Company Info */}
        <div className="border-t border-gray-800 pt-8 relative flex items-center justify-center">
          <p className="text-sm text-gray-300 uppercase text-center">
            CÔNG TY HOÀNG NHÃ COUPLE TX - MST: 0979026169
          </p>
          
          {/* Nút cuộn lên giữ nguyên từ logic cũ, đặt tinh tế ở góc phải */}
          <button
            onClick={scrollToTop}
            className="absolute right-0 w-10 h-10 rounded bg-gray-900 hover:bg-gray-800 flex items-center justify-center transition-colors"
            aria-label="Cuộn lên đầu trang"
          >
            <ArrowUp size={18} />
          </button>
        </div>

      </div>
    </footer>
  );
};