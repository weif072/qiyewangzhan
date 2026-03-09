import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// 认证数据
const certificationsData = [
  { id: 1, name: "FSSC 22000 v6", fullName: "全球食品安全基准（GFSI认可）", shortName: "FSSC" },
  { id: 2, name: "BRCGS A级", fullName: "英国零售商协会全球食品安全标准A级", shortName: "BRC" },
  { id: 3, name: "ISO 9001", fullName: "质量管理体系国际标准", shortName: "ISO" },
  { id: 4, name: "ISO 14001", fullName: "环境管理体系国际标准", shortName: "ISO" },
  { id: 5, name: "ISO 45001", fullName: "职业健康安全管理体系", shortName: "ISO" },
  { id: 6, name: "ISO 50001", fullName: "能源管理体系国际标准", shortName: "ISO" },
  { id: 7, name: "SMETA", fullName: "Sedex社会责任审核（4支柱）", shortName: "SME" },
  { id: 8, name: "Halal", fullName: "伊斯兰清真认证", shortName: "HAL" },
  { id: 9, name: "RSPO", fullName: "可持续棕榈油供应链认证", shortName: "RSP" }
];

// 导航栏组件
const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 处理语言菜单点击
  const handleLanguageClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLanguageMenuOpen(!languageMenuOpen);
  };

  // 处理移动端菜单点击
  const handleMobileMenuClick = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // 点击其他区域关闭语言菜单
  useEffect(() => {
    const handleClickOutside = () => {
      if (languageMenuOpen) {
        setLanguageMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [languageMenuOpen]);

  return (
    <>
      {/* 主导航栏 */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-[64px] ${
          scrolled 
            ? 'bg-[rgba(255,255,255,0.95)] border-b border-[rgba(82,49,120,0.15)]' 
            : 'bg-[rgba(245,240,250,0.75)] backdrop-blur-[12px] border-b border-[rgba(82,49,120,0.1)]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-full">
          <div className="flex items-center justify-between h-full">
              {/* 左侧菜单 - 桌面版 */}
              <div className="hidden md:flex items-center">
                <Link to="/" className="text-[#523178] font-[400] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors">首页</Link>
                <Link to="/about" className="text-[#523178] font-[500] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-[#FFB990]">关于优蕾</Link>
                <Link to="/products" className="text-[#523178] font-[400] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors">产品中心</Link>
              </div>
              
              {/* 中间Logo */}
              <div className="flex-shrink-0">
                <Link to="/">
                  <img 
                    src="https://lf-code-agent.coze.cn/obj/x-ai-cn/267084961794/attachment/b9a78ad391d549418871657969a9fb21-removebg-preview_20260307191414.png" 
                    alt="优蕾logo" 
                    className="h-[48px] object-contain"
                  />
                </Link>
              </div>
              
              {/* 右侧菜单和语言切换 - 桌面版 */}
              <div className="hidden md:flex items-center">
                <Link to="/contact" className="text-[#523178] font-[400] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors">联系我们</Link>
                
                {/* 语言切换带下拉菜单 */}
                <div className="relative" onClick={handleLanguageClick}>
                  <button className="flex items-center text-[#523178] font-[400] tracking-[0.1em] hover:text-[#B884CB] transition-colors px-3 py-1">
                    <span className="mr-1">🌐</span>
                    <span>简体中文</span>
                    <span className="ml-1">▾</span>
                  </button>
                  
                  {/* 下拉菜单 */}
                  {languageMenuOpen && (
                    <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg overflow-hidden z-10">
                      <Link to="/" className="block px-4 py-2 text-sm text-[#523178] hover:bg-[#f3f4f6]">简体中文</Link>
                      <Link to="/" className="block px-4 py-2 text-sm text-[#523178] hover:bg-[#f3f4f6]">English</Link>
                    </div>
                  )}
                </div>
              </div>
              
              {/* 移动端菜单按钮 */}
              <button 
                className="md:hidden text-[#523178] hover:text-[#B884CB] transition-colors"
                onClick={handleMobileMenuClick}
                aria-label="Menu"
              >
                <i className="fa-solid fa-bars text-2xl"></i>
              </button>
          </div>
        </div>
      </nav>
      
       {/* 移动端导航菜单 */}
      {mobileMenuOpen && (
        <div className="fixed top-[64px] left-0 right-0 z-40 bg-white shadow-lg border-b border-[rgba(82,49,120,0.15)] md:hidden">
          <div className="p-4">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-[#523178] font-[400] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                首页
              </Link>
              <Link 
                to="/about" 
                className="text-[#523178] font-[500] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                关于优蕾
              </Link>
              <Link 
                to="/products" 
                className="text-[#523178] font-[400] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                产品中心
              </Link>
              <Link 
                to="/contact" 
                className="text-[#523178] font-[400] tracking-[0.1em] py-2 hover:text-[#B884CB] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                联系我们
              </Link>
            </div>
            
            {/* 移动端语言切换 */}
            <div className="mt-4 border-t border-[rgba(82,49,120,0.1)] pt-4">
              <div className="flex items-center justify-between">
                <span className="text-[#523178] font-[400] tracking-[0.1em]">语言</span>
                <div className="flex space-x-4">
                  <Link 
                    to="/" 
                    className="text-[#523178] font-[500] text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    简体中文
                  </Link>
                  <Link 
                    to="/" 
                    className="text-[#8B6FA8] font-[400] text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    English
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// 公司介绍区块组件
const CompanyProfile: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 左侧图片 */}
          <div className="rounded-[12px] overflow-hidden h-[380px] shadow-[0_2px_16px_rgba(0,0,0,0.06)]">
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=dairy%20processing%20factory%2C%20exterior%20view%2C%20modern%20building%2C%20clean%20environment%2C%20high%20standard&sign=bdbcc3718f69bf12cb56c755da2e92af" 
              alt="优蕾食品工厂外观" 
              className="w-full h-full object-cover"
            />
          </div>
          
           {/* 右侧文字 */}
           <div>
              <div className="text-[#B884CB] text-xs uppercase tracking-[0.2em] mb-2 font-[var(--font-display)] font-[600] italic">
                COMPANY PROFILE
              </div>
              <h2 className="text-[#523178] font-[var(--font-serif)] font-[600] text-2xl md:text-3xl tracking-[0.1em] mb-3">
                优蕾食品简介
              </h2>
              <div className="w-16 h-1 bg-[#B884CB] mb-6"></div>
              
              <div className="text-[#2D1B4E] mb-8 font-[300] leading-[1.9] tracking-[0.05em]">
                <p className="mb-4">
                  优蕾食品创立于2006年，总部位于上海，在浙江嘉兴建有现代化生产基地，在上海设立研发中心，累计投资2.5亿人民币。作为专注于茶饮与餐饮渠道的乳品创新企业，我们长期服务全球头部茶饮连锁品牌，提供定制化乳基底、奶盖、奶浆及软冰浆料等核心原料产品。
                </p>
                <p>
                  作为连锁茶饮品牌的核心配方伙伴，我们深度参与客户的产品研发周期，从配方设计、风味优化到量产稳定，提供完整的端到端解决方案。我们相信，真正好的供应商，是品牌的隐形合伙人。
                </p>
              </div>
             
              {/* 数字亮点 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">2006</p>
                  <p className="text-sm text-[#8B6FA8] mt-1">品牌创立</p>
                </div>
                <div className="text-center">
                  <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">2.5亿</p>
                  <p className="text-sm text-[#8B6FA8] mt-1">工厂总投资</p>
                </div>
                <div className="text-center">
                  <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">10万级</p>
                  <p className="text-sm text-[#8B6FA8] mt-1">洁净生产标准</p>
                </div>
                <div className="text-center">
                  <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">18+</p>
                  <p className="text-sm text-[#8B6FA8] mt-1">奶饮风味系列</p>
                </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

// 工厂介绍区块组件
const FactoryIntroduction: React.FC = () => {
  return (
     <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
         {/* 标题 */}
         <div className="text-center mb-16">
           <h2 
             className="text-[#523178] font-[var(--font-serif)] font-[600] text-2xl md:text-3xl tracking-[0.1em] mb-3"
           >
             现代化生产基地
           </h2>
           <div 
             className="w-16 h-1 bg-[#B884CB] mx-auto"
           ></div>
         </div>
        
        {/* 内容区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          {/* 左侧文字 */}
          <div>
            <div className="space-y-6 leading-relaxed">
               <p className="text-[#2D1B4E] font-[300] leading-[1.9] tracking-[0.05em]">
                 优蕾工厂位于浙江省嘉兴市秀洲区油车港镇，是一座融汇GMP标准打造的现代化乳品智造基地。全厂配备专业空气净化系统，核心生产区域达到10万级洁净标准，从厂房布局到设备选型，都以严格的卫生和过程控制为原则，确保产品纯净、品质稳定。
               </p>
               <p className="text-[#2D1B4E] font-[300] leading-[1.9] tracking-[0.05em]">
                 我们全面运行HACCP食品安全体系，并建立了覆盖人员，设备，原料、空气、水、包装、仓储和虫害防控的八大卫生管理模块，配合定期审核与检查，实现全流程可追溯、风险可控。如今，工厂已引入A驱动的智能管理系统，对配方执行、工艺参数、环境状态和批次流转进行全程数字化监控。
               </p>
               <p className="text-[#2D1B4E] font-[300] leading-[1.9] tracking-[0.05em]">
                 通过实时数据分析与智能预警，不仅提升了生产稳定性与效率，也为产品的恒定如一提供了坚实的技术保障。依托这一高标准的智造体系，工厂具备了高端乳制品的综合生产能力，可稳定供应冰淇淋奶浆、风味奶基底、发酵型酸奶等对工艺与洁净环境要求严苛的系列产品，持续为茶饮、咖啡和快餐连锁品牌提供可靠、灵活的乳品解决方案。在快速变化的市场环境中，我们坚持一件事:用可靠的体系和稳定的交付，守住每一杯饮品的好味道一一做客户值得长期托付的乳品共创伙伴。
               </p>
            </div>
          </div>
          
          {/* 右侧图片 */}
          <div className="relative">
            <div 
              className="rounded-[12px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.1)] border border-[rgba(82,49,120,0.15)]"
            >
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=modern%20dairy%20processing%20plant%2C%20clean%20environment%2C%20advanced%20equipment%2C%20GMP%20standard&sign=a96ae7838976d0aedbce57c9a6285ec9"alt="现代化生产基地" 
                className="w-full h-auto"
              />
            </div>
            
            {/* 底部标签 */}
            <div className="flex flex-wrap gap-3 mt-6 justify-center">
              <span className="px-4 py-2 border border-[rgba(82,49,120,0.15)] rounded-full text-sm text-[#523178]">GMP标准</span>
              <span className="px-4 py-2 border border-[rgba(82,49,120,0.15)] rounded-full text-sm text-[#523178]">HACCP认证</span>
              <span className="px-4 py-2 border border-[rgba(82,49,120,0.15)] rounded-full text-sm text-[#523178]">AI数字化追踪</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 资质认证展示区块组件
const CertificationsSection: React.FC = () => {
  return (
     <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
         {/* 标题 */}
         <div className="text-center mb-12">
           <h2 className="text-[#523178] font-[var(--font-serif)] font-[600] text-2xl md:text-3xl tracking-[0.1em] mb-3">
             国际认证体系
           </h2>
           <p className="text-[#8B6FA8] font-[300] tracking-[0.05em] max-w-2xl mx-auto">
             通过多项国际权威认证，为合作伙伴提供可靠的品质与合规保障
           </p>
         </div>
        
        {/* 认证卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {certificationsData.map((cert) => (
               <div
                 key={cert.id}
                 className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-6 text-center transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] border border-[rgba(82,49,120,0.15)]"
               >
                 <div className="w-20 h-20 rounded-full border-2 border-[#B884CB] flex items-center justify-center mx-auto mb-4">
                   <span className="text-[#B884CB] font-medium text-xl">{cert.shortName}</span>
                 </div>
                  <h3 className="text-[#523178] font-[600] tracking-[0.1em] mb-2">{cert.name}</h3>
                  <p className="text-[#8B6FA8] text-xs font-[300] tracking-[0.05em]">{cert.fullName}</p>
                </div>
          ))}
        </div>
        
        {/* 补充声明 */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-[#8B6FA8] text-sm italic max-w-3xl mx-auto">
            以上所有认证均已通过第三方外部机构审核，认证证书可应合作方要求提供。
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// 行动召唤区块组件
const CTA: React.FC = () => {
  return (
     <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 text-center">
         <h2 
           className="text-[#523178] font-[var(--font-serif)] font-[600] text-3xl md:text-4xl tracking-[0.1em] mb-4"
         >
           想了解更多？
         </h2>
        
         <p 
           className="text-[#2D1B4E] text-lg font-[300] leading-[1.9] tracking-[0.05em] mb-10 max-w-2xl mx-auto"
         >
           联系我们的销售团队，获取产品资料、工厂参观邀约或定制合作洽谈
         </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
           <Link 
             to="/contact" 
             className="px-8 py-3 bg-[#FFB990] text-[#523178] font-[500] tracking-[0.15em] rounded-md hover:bg-[#F0A070] transition-colors duration-300"
           >
             立即联系
           </Link>
           <Link 
             to="/products" 
             className="px-8 py-3 border-2 border-[#523178] text-[#523178] font-[500] tracking-[0.15em] rounded-md hover:bg-[#FAF7FC] transition-colors duration-300"
           >
             查看产品
           </Link>
        </div>
      </div>
    </section>
  );
};

// 页脚组件
const Footer: React.FC = () => {
  return (
    <footer className="bg-[#523178] pt-16 pb-8 text-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* 第一行：三栏 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* 左栏：Logo和简介 */}
          <div>
            <div className="text-white font-serif text-2xl mb-4">优蕾</div>
            <p className="text-white/70 text-sm leading-relaxed">
              专注乳品原料创新，为茶饮与餐饮品牌提供端到端的定制化解决方案
            </p>
          </div>
          
          {/* 中栏：快速导航 */}
          <div>
            <div className="text-white font-medium mb-4">快速导航</div>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white/70 hover:text-[#FFB990] transition-colors">首页</Link></li>
              <li><Link to="/products" className="text-white/70 hover:text-[#FFB990] transition-colors">产品中心</Link></li>
              <li><Link to="/about" className="text-white">关于优蕾</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-[#FFB990] transition-colors">联系我们</Link></li>
            </ul>
          </div>
          
          {/* 右栏：社交媒体 */}
          <div>
            <div className="text-white font-medium mb-4">关注我们</div>
            <div className="flex space-x-4">
              <div className="relative group">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer">
                  <i className="fa-brands fa-weixin text-white"></i>
                </div>
                <div className="absolute -top-44 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white p-2 rounded shadow-lg">
                  <div className="w-40 h-40 bg-white flex items-center justify-center">
                    <span className="text-[#523178] text-xs">微信公众号二维码</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45"></div>
                </div>
              </div>
              <div className="relative group">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer">
                  <i className="fa-brands fa-instagram text-white"></i>
                </div>
                <div className="absolute -top-44 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white p-2 rounded shadow-lg">
                  <div className="w-40 h-40 bg-white flex items-center justify-center">
                    <span className="text-[#523178] text-xs">小红书二维码</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 第二行：版权信息 */}
        <div className="text-center pt-8 border-t border-white/20">
          <p className="text-white/60 text-sm">
            © 2025 优蕾食品（浙江）有限公司 All Rights Reserved | 浙ICP备XXXXXXXX号
          </p>
        </div>
      </div>
    </footer>
  );
};

// 主页面组件
export default function About() {
  return (
    <div className="min-h-screen bg-white font-[Noto_Sans_SC] text-[#523178]">
      <Navbar />
      
      <main className="pt-24">
        <CompanyProfile />
        <FactoryIntroduction />
        <CertificationsSection />
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}