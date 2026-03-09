import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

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
                <Link to="/about" className="text-[#523178] font-[400] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors">关于优蕾</Link>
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
                <Link to="/contact" className="text-[#523178] font-[500] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-[#FFB990]">联系我们</Link>
                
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
                className="text-[#523178] font-[400] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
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
                className="text-[#523178] font-[500] tracking-[0.1em] py-2 hover:text-[#B884CB] transition-colors"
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

// 公司联系卡片组件
const CompanyContactCards: React.FC = () => {
  const companies = [
    {
      id: 1,
      tag: "贸易 & 销售",
      name: "上海优蕾贸易有限公司",
      topBorderColor: "#FFB990",
      address: "上海市浦东新区张江高科技园区科苑路88号",
      phone: "021-12345678",
      email: "sales@youlei-foods.com",
      functions: "产品订购、商务合作、品牌定制洽谈"
    },
    {
      id: 2,
      tag: "生产 & 工厂",
      name: "优蕾食品（浙江）有限公司",
      topBorderColor: "#B884CB",
      address: "浙江省嘉兴市经济技术开发区振兴路99号",
      phone: "0573-87654321",
      email: "factory@youlei-foods.com",
      functions: "工厂参观预约、生产合规咨询、样品寄送"
    }
  ];

  return (
     <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.06)] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] border border-[rgba(82,49,120,0.15)]"
            >
              {/* 顶部色条 */}
              <div className="h-1" style={{ backgroundColor: company.topBorderColor }}></div>
              
              {/* 卡片内容 */}
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-white text-[#B884CB] text-xs rounded-full mb-4 border border-[rgba(82,49,120,0.15)]">
                  {company.tag}
                </div>
                 <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] text-xl tracking-[0.1em] mb-6">{company.name}</h3>
                  
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-[#B884CB] mr-3 mt-1">📍</span>
                    <span className="text-[#2D1B4E]">{company.address}</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-[#B884CB] mr-3">📞</span>
                    <span className="text-[#2D1B4E]">{company.phone}</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-[#B884CB] mr-3">📧</span>
                    <span className="text-[#2D1B4E]">{company.email}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#B884CB] mr-3 mt-1">💬</span>
                    <span className="text-[#2D1B4E]">{company.functions}</span>
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 联系方式展示组件
const ContactInfoSection: React.FC = () => {
  return (
     <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
         <div className="text-center mb-12">
           <h2 className="text-[#523178] font-[var(--font-serif)] font-[600] text-2xl md:text-3xl tracking-[0.1em] mb-3">联系我们</h2>
           <div className="w-16 h-1 bg-[#B884CB] mx-auto mb-6"></div>
           <p className="text-[#8B6FA8] font-[300] tracking-[0.05em] max-w-2xl mx-auto">
             您可以通过以下方式与我们取得联系，我们将尽快回复您的咨询
           </p>
         </div>
        
        <div className="max-w-2xl mx-auto">
          {/* 扫码关注 */}
          <div className="mb-16">
             <div className="text-[#B884CB] text-sm font-[300] tracking-[0.05em] mb-6 text-center">扫码关注</div>
             <div className="flex justify-center space-x-12">
              <div className="text-center">
                <div className="w-36 h-36 bg-white rounded-[8px] flex items-center justify-center mb-3 shadow-sm border border-[rgba(82,49,120,0.15)]">
                  <img src="https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=WeChat%20QR%20code%20placeholder%2C%20clean%2C%20minimal%2C%20dairy%20company&sign=bf1b5a37073df7b7ff8b0f7042c7a602" 
                    alt="微信公众号二维码" 
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <p className="text-[#8B6FA8] text-sm">微信公众号</p>
              </div>
              <div className="text-center">
                <div className="w-36 h-36 bg-white rounded-[8px] flex items-center justify-center mb-3 shadow-sm border border-[rgba(82,49,120,0.15)]">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Xiaohongshu%20QR%20code%20placeholder%2C%20clean%2C%20minimal%2C%20dairy%20company&sign=d9ab603339067b4f17facfb30be55292" 
                    alt="小红书二维码" 
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <p className="text-[#8B6FA8] text-sm">小红书</p>
              </div>
            </div>
          </div>
          
          {/* 工作时间 */}
          <div className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-8 mb-12 border border-[rgba(82,49,120,0.15)]">
             <div className="text-[#523178] font-[500] text-lg mb-4">服务时间</div>
             <ul className="space-y-4">
               <li className="flex"><span className="text-[#B884CB] mr-4 text-xl">•</span>
                 <span className="text-[#2D1B4E] font-[300] tracking-[0.05em]">周一至周五 9:00 - 18:00（北京时间）</span>
               </li>
               <li className="flex items-start">
                 <span className="text-[#B884CB] mr-4 text-xl mt-1">•</span>
                 <span className="text-[#2D1B4E] font-[300] tracking-[0.05em]">节假日：重要节假日可通过邮件联系，我们将在节后第一个工作日回复</span>
               </li>
             </ul>
          </div>
          
          {/* 联系建议卡片 */}
           <div className="border-2 border-[#B884CB] bg-white rounded-[12px] p-6">
             <p className="text-[#2D1B4E] italic font-[300] tracking-[0.05em]">
               💡 想更快获得回复？建议您直接拨打我们的联系电话，或通过邮件详细描述您的需求
             </p>
           </div>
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
              <li><Link to="/about" className="text-white/70 hover:text-[#FFB990] transition-colors">关于优蕾</Link></li>
              <li><Link to="/contact" className="text-white">联系我们</Link></li>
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
                    <img 
                      src="https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=WeChat%20QR%20code%20placeholder%2C%20clean%2C%20minimal%2C%20dairy%20company&sign=bf1b5a37073df7b7ff8b0f7042c7a602" 
                      alt="微信公众号二维码" 
                      className="w-full h-full object-contain p-4"
                    />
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
                    <img 
                      src="https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Xiaohongshu%20QR%20code%20placeholder%2C%20clean%2C%20minimal%2C%20dairy%20company&sign=d9ab603339067b4f17facfb30be55292" 
                      alt="小红书二维码" 
                      className="w-full h-full object-contain p-4"
                    /></div><div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45"></div>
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
export default function Contact() {
  return (
    <div className="min-h-screen bg-white font-[Noto_Sans_SC] text-[#523178]">
      <Navbar />
      
      <main className="pt-24">
        <CompanyContactCards />
        <ContactInfoSection />
      </main>
      
      <Footer />
    </div>
  );
}