
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* 科技背景图 */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072" 
          alt="Future Tech" 
          className="w-full h-full object-cover opacity-50 scale-110 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/80"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-3 px-5 py-2 mb-8 rounded-full glass-panel border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-[0.3em] animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
          驱动数字经济 &middot; 中山云蝶软件
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
          引领<span className="text-glow text-white">云端蝶变</span><br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">
            重塑数字未来
          </span>
        </h1>

        <p className="max-w-3xl mx-auto text-lg md:text-2xl text-slate-400 mb-14 leading-relaxed font-light">
          中山云蝶软件信息技术有限公司，立足湾区，服务全球。<br />
          提供领先的云原生架构、行业AI集成及万物互联终端解决方案。
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <button className="group w-full sm:w-auto px-12 py-5 bg-white text-slate-950 rounded-2xl font-black text-lg shadow-2xl hover:bg-cyan-400 transition-all transform hover:-translate-y-1">
            探索解决方案 <i className="fas fa-chevron-right ml-3 text-sm group-hover:translate-x-1 transition-transform"></i>
          </button>
          <button className="w-full sm:w-auto px-12 py-5 glass-panel border border-white/20 hover:border-cyan-500/50 text-white rounded-2xl font-black text-lg transition-all transform hover:-translate-y-1">
            了解我们
          </button>
        </div>

        {/* 关键指标 */}
        <div className="mt-28 grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto pt-16 border-t border-white/10">
          {[
            { label: '服务客户', value: '300+' },
            { label: '核心专利', value: '150+' },
            { label: '研发人员', value: '85%' },
            { label: '覆盖行业', value: '12' }
          ].map((stat) => (
            <div key={stat.label} className="text-center group cursor-default">
              <div className="text-3xl md:text-5xl font-black text-white mb-2 group-hover:text-cyan-400 transition-colors">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-slate-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部装饰 */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent"></div>
    </section>
  );
};

export default Hero;
