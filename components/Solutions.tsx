
import React from 'react';

const solutions = [
  {
    title: '智能云原生开发',
    desc: '基于微服务架构与容器化技术，为企业构建高可用、可扩展的云端基础设施。',
    icon: 'fa-cloud-bolt',
    color: 'from-cyan-400 to-blue-600',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: '企业级AI集成',
    desc: '深度学习与大语言模型应用，助力企业实现自动化决策、智能客服及知识库构建。',
    icon: 'fa-brain',
    color: 'from-purple-400 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: '工业万物互联',
    desc: '打通OT与IT，实现设备实时监控、数据分析与预测性维护，驱动智能制造。',
    icon: 'fa-microchip',
    color: 'from-emerald-400 to-teal-600',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: '数字化转型咨询',
    desc: '全方位的顶层架构设计，帮助传统行业重塑业务流程，挖掘数据价值。',
    icon: 'fa-chart-network',
    color: 'from-orange-400 to-pink-600',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  }
];

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="scroll-mt-32">
      <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
        <div className="max-w-2xl">
          <h4 className="text-cyan-400 font-bold tracking-[0.4em] text-xs mb-4 uppercase">Business Focus</h4>
          <h2 className="text-4xl md:text-6xl font-black leading-tight text-white">
            核心<span className="text-cyan-400">业务板块</span>
          </h2>
          <p className="text-slate-500 mt-6 text-lg font-light">我们通过前沿技术，解决最复杂的商业挑战。</p>
        </div>
        <button className="text-slate-400 hover:text-white transition-colors flex items-center gap-3 group font-bold">
          探索更多方案 <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {solutions.map((item, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-[2.5rem] glass-panel border-white/5 card-hover transition-all duration-700">
            <div className="absolute inset-0 z-0">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-30 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-10 h-full flex flex-col justify-end min-h-[480px]">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-8 shadow-2xl group-hover:rotate-12 transition-transform`}>
                <i className={`fas ${item.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-2xl font-black mb-4 text-white group-hover:text-cyan-400 transition-colors">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-200 transition-colors mb-8">
                {item.desc}
              </p>
              
              <div className="pt-8 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                <a href="#" className="text-cyan-400 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
                  查看详情 <i className="fas fa-plus text-[10px]"></i>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Solutions;
