
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Section from './components/Section';
import AIAssistant from './components/AIAssistant';
import FooterMinimal from './components/FooterMinimal';

const App: React.FC = () => {
  return (
    <div className="relative">
      <Navbar />
      
      <div className="snap-container">
        {/* 第一屏：品牌主视觉 */}
        <Section 
          title="云蝶智造"
          subtitle="金蝶ISV合作伙伴 · 驱动企业数字化蝶变"
          bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
          primaryBtn="定制解决方案"
          secondaryBtn="了解云蝶"
          isMain={true}
        />

        {/* 第二屏：智慧工厂/供应链 */}
        <Section 
          title="智慧供应链"
          subtitle="实时协同，精细化成本控制"
          bgImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070"
          primaryBtn="立即试用"
          secondaryBtn="查看详情"
        />

        {/* 第三屏：智能财务 */}
        <Section 
          title="业财一体化"
          subtitle="让财务管理更简单、更合规、更智能"
          bgImage="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2011"
          primaryBtn="预约演示"
          secondaryBtn="成功案例"
        />

        {/* 第四屏：金蝶ISV生态 */}
        <Section 
          title="生态赋能"
          subtitle="深度集成金蝶云·星空，打造闭环生态"
          bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069"
          primaryBtn="开发者中心"
          secondaryBtn="加入我们"
        >
          <FooterMinimal />
        </Section>
      </div>

      <AIAssistant />
    </div>
  );
};

export default App;
