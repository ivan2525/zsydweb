
import React from 'react';

interface SectionProps {
  title: string;
  subtitle: string;
  bgImage: string;
  primaryBtn: string;
  secondaryBtn: string;
  isMain?: boolean;
  children?: React.Node;
}

const Section: React.FC<SectionProps> = ({ 
  title, 
  subtitle, 
  bgImage, 
  primaryBtn, 
  secondaryBtn, 
  isMain = false,
  children 
}) => {
  return (
    <section className="snap-section">
      {/* Background Image with optimized dark overlay */}
      <div className="absolute inset-0 z-0">
        <img src={bgImage} alt={title} className="bg-video-overlay" />
        {/* 增加了一层渐变遮罩，确保顶部导航和中间文字清晰 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20"></div>
        <div className="absolute inset-0 bg-sky-950/20 backdrop-brightness-90"></div>
      </div>

      {/* Content Top - 调整为白色以匹配特斯拉深色背景风格 */}
      <div className="relative z-10 text-center fade-in-up">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-white drop-shadow-2xl">{title}</h1>
        <p className="text-base md:text-lg text-slate-100 font-medium underline underline-offset-8 decoration-1 cursor-pointer hover:decoration-2 transition-all drop-shadow-lg opacity-90">
          {subtitle}
        </p>
      </div>

      {/* Buttons Bottom */}
      <div className="relative z-10 w-full max-w-2xl px-6 flex flex-col sm:flex-row gap-5 mb-24">
        <button className="flex-1 py-3 text-sm font-bold rounded-full tesla-btn bg-white/90 text-slate-900 hover:bg-white transition-all shadow-xl">
          {primaryBtn}
        </button>
        <button className="flex-1 py-3 text-sm font-bold rounded-full tesla-btn bg-[#171a20]/60 text-white border border-white/10 hover:bg-[#171a20]/80 backdrop-blur-md transition-all">
          {secondaryBtn}
        </button>
      </div>

      {/* Floating children like Footer */}
      {children && (
        <div className="absolute bottom-4 w-full left-0 z-10">
          {children}
        </div>
      )}

      {/* Tesla Scroll Down Indicator */}
      {isMain && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white opacity-80">
          <i className="fas fa-chevron-down text-2xl"></i>
        </div>
      )}
    </section>
  );
};

export default Section;
