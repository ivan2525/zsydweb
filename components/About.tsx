
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-16 -left-16 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full"></div>
          <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
          
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 group">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
              alt="CloudMoth Team" 
              className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-2000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-10 left-10 right-10 glass-panel p-8 rounded-3xl border-white/10 backdrop-blur-2xl">
              <div className="flex items-center gap-5 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center shadow-lg">
                  <i className="fas fa-quote-left text-white text-lg"></i>
                </div>
                <div>
                  <div className="text-white font-black text-lg">“蝶变”源于不断的创新</div>
                  <div className="text-xs text-cyan-400 font-bold uppercase tracking-widest">CloudMoth Vision</div>
                </div>
              </div>
              <p className="text-slate-400 italic text-sm leading-relaxed">
                “我们不只是开发软件，我们是在构建驱动数字时代进化的生命力。”
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-cyan-400 font-bold tracking-[0.4em] text-xs mb-6 uppercase">Company Mission</h4>
          <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">
            关于<span className="text-glow text-white">云蝶软件</span>
          </h2>
          
          <div className="space-y-8 text-slate-400 leading-loose text-lg font-light">
            <p>
              <strong className="text-white font-bold">中山云蝶软件信息技术有限公司</strong> 是一家专注于高尖端软件技术研发与服务的创新型企业。我们致力于将最先进的数字技术转化为各行业的核心竞争力。
            </p>
            <p>
              作为粤港澳大湾区数字化转型的关键推动者，我们拥有一支由资深架构师和AI算法专家组成的国际化团队。在云原生、大数据分析及边缘计算领域拥有深厚的技术积淀。
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="group p-6 rounded-3xl border border-white/5 hover:border-cyan-500/30 hover:bg-white/5 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i className="fas fa-award text-cyan-400 text-xl"></i>
              </div>
              <h4 className="text-white font-black text-xl mb-2">卓越品质</h4>
              <p className="text-sm text-slate-500 leading-relaxed">连续三年获得行业级软件开发最佳创新奖。</p>
            </div>
            <div className="group p-6 rounded-3xl border border-white/5 hover:border-indigo-500/30 hover:bg-white/5 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i className="fas fa-bolt text-indigo-400 text-xl"></i>
              </div>
              <h4 className="text-white font-black text-xl mb-2">极速响应</h4>
              <p className="text-sm text-slate-500 leading-relaxed">敏捷开发流程，确保项目高标准、按时交付。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
