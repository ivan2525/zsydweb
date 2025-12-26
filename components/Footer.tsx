
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-32 pb-16 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-cloud text-white text-2xl"></i>
              </div>
              <span className="text-2xl font-black tracking-tight text-white uppercase">
                CloudMoth <span className="text-cyan-400">云蝶软件</span>
              </span>
            </div>
            <p className="text-slate-500 max-w-sm mb-10 leading-loose">
              中山云蝶软件信息技术有限公司是领先的数字化转型合作伙伴。我们专注于用前沿技术赋能行业创新，构建更智能的未来。
            </p>
            <div className="flex gap-5">
              {[
                { icon: 'fa-weixin', color: 'hover:text-green-400' },
                { icon: 'fa-weibo', color: 'hover:text-red-400' },
                { icon: 'fa-linkedin-in', color: 'hover:text-blue-400' },
                { icon: 'fa-github', color: 'hover:text-white' }
              ].map((s, i) => (
                <a key={i} href="#" className={`w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-slate-500 transition-all ${s.color} hover:border-white/20`}>
                  <i className={`fab ${s.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-lg">产品中心</h4>
            <ul className="space-y-5 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">云原生中台</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">智能数据湖</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">AI视觉识别</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">IoT边缘计算网关</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-lg">加入我们</h4>
            <ul className="space-y-5 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">社会招聘</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">校园招聘</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">实习计划</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">员工福利</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 text-lg">联系我们</h4>
            <ul className="space-y-5 text-slate-500 text-sm">
              <li className="flex items-center gap-3">
                <i className="fas fa-location-dot text-cyan-400"></i>
                <span>广东省中山市翠亨新区核心区</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-phone text-cyan-400"></i>
                <span>0760-8888-XXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-envelope text-cyan-400"></i>
                <span>contact@cloudmoth.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-slate-600 text-xs font-bold tracking-widest uppercase">
            &copy; 2024 中山云蝶软件信息技术有限公司 版权所有
          </div>
          <div className="flex gap-12 text-slate-600 text-[10px] uppercase tracking-[0.3em] font-black">
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors">服务协议</a>
            <a href="#" className="hover:text-white transition-colors">粤ICP备XXXXXXX号</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
