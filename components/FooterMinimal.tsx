
import React from 'react';

const FooterMinimal: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center gap-8 py-6 text-[12px] font-medium text-slate-300/80 drop-shadow-sm">
      <span className="text-white/60">CloudMoth © 2024</span>
      <a href="#" className="hover:text-white transition-colors">隐私与法律</a>
      <a href="#" className="hover:text-white transition-colors">联系我们</a>
      <a href="#" className="hover:text-white transition-colors">资质证书</a>
      <a href="#" className="hover:text-white transition-colors">金蝶ISV合作伙伴</a>
      <a href="#" className="hidden sm:inline hover:text-white transition-colors opacity-60">粤ICP备XXXXXX号</a>
    </div>
  );
};

export default FooterMinimal;
