
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 transition-all duration-300">
      {/* Logo Section */}
      <div className="flex items-center gap-4 cursor-pointer group">
        {/* 自定义 SVG 图标，模拟用户提供的蓝色菱形花瓣图标 */}
        <div className="w-12 h-12 transition-transform group-hover:scale-110 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 5L15 40C15 40 30 45 50 45C70 45 85 40 85 40L50 5Z" fill="#0EA5E9"/>
            <path d="M50 95L15 60C15 60 30 55 50 55C70 55 85 60 85 60L50 95Z" fill="#0EA5E9"/>
            <path d="M10 50L45 15C45 15 40 30 40 50C40 70 45 85 45 85L10 50Z" fill="#0EA5E9" className="opacity-80"/>
            <path d="M90 50L55 15C55 15 60 30 60 50C60 70 55 85 55 85L90 50Z" fill="#0EA5E9" className="opacity-80"/>
            <circle cx="50" cy="50" r="5" fill="white" className="opacity-50"/>
          </svg>
        </div>
        
        <div className="flex flex-col justify-center">
          <span className="text-2xl font-black tracking-widest text-white drop-shadow-md leading-none">CLOUDMOTH</span>
          {/* 公司名称更新为全称，且字号进一步调大 */}
          <span className="text-[16px] md:text-[18px] text-sky-300 font-bold mt-1 tracking-[0.15em] whitespace-nowrap opacity-95 drop-shadow-sm">
            中山云蝶软件技术有限公司
          </span>
        </div>
      </div>

      {/* Center Links */}
      <div className="hidden lg:flex items-center gap-2">
        {['智能智造', '智慧财务', '供应链', 'ISV生态', '云原生'].map((item) => (
          <a
            key={item}
            href="#"
            className="px-5 py-2 text-sm font-semibold text-white hover:bg-white/10 rounded-full transition-all tracking-wide drop-shadow-sm"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <a href="#" className="hidden sm:block px-5 py-2 text-sm font-semibold text-white hover:bg-white/10 rounded-full transition-all drop-shadow-sm">
          咨询热线
        </a>
        <a href="#" className="px-5 py-2 text-sm font-semibold text-white hover:bg-white/10 rounded-full transition-all drop-shadow-sm">
          账户
        </a>
        <button className="lg:hidden px-5 py-2 text-sm font-semibold text-white hover:bg-white/10 rounded-full">
          菜单
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
