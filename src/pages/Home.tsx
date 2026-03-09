import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// 导入自定义组件和钩子
import { WaveDivider } from '../components/WaveDivider';
import { HexagonGrid } from '../components/HexagonGrid';

// 轮播数据
const bannerData = [
  {
    id: 1,
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=dairy%20product%20manufacturing%2C%20high%20quality%2C%20modern%20equipment%2C%20clean%20environment&sign=e958aa1f0cd5af4bb63265eeba40a803",
    title: "优蕾，让好味如期绽放",
    subtitle: "专业乳品原料供应商，服务全球茶饮与餐饮品牌",
    buttonText: "了解更多 →",
    buttonLink: "/about"
  },
  {
    id: 2,
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=dairy%20product%20line%2C%20milk%20base%2C%20cream%20product%2C%20modern%20factory&sign=bcb48c81d35b894621f596b349723d89",
    title: "创新乳基底 · 风味奶盖 · 奶浆系列",
    subtitle: "覆盖常温UHT与冷冻全品类，满足品牌定制需求",
    buttonText: "查看产品 →",
    buttonLink: "/products"
  },
  {
    id: 3,
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=food%20factory%20interior%2C%20clean%20room%2C%20GMP%20standard%2C%20high%20tech%20equipment&sign=f887f26081a0582b1273c9d0f53b1e8f",
    title: "2.5亿投资，10万级洁净生产基地",
    subtitle: "FSSC 22000 · BRCGS A级 · ISO 9001 多项国际认证",
    buttonText: "参观工厂 →",
    buttonLink: "/about"
  }
];

// 产品系列数据
const productSeriesData = [
  {
    id: 1,
    title: "奶基底",
    description: "常温UHT & 冷冻双线，7款风味可选",
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=milk%20base%20product%2C%20dairy%20ingredient%2C%20beverage%20industry%2C%20clean%20packaging&sign=146e22c0c361ac1725d521b40dce7263"
  },
  {
    id: 2,
    title: "风味奶盖",
    description: "芝士奶盖 · 开心果奶盖，手打奶盖最佳拍档",
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=cheese%20foam%20product%2C%20dairy%20topping%2C%20beverage%20industry%2C%20high%20quality&sign=477eea37eb32bda6ea630a4f77beed4b"
  },
  {
    id: 3,
    title: "奶浆",
    description: "18款茶饮专属风味，配方稳定，即冲即用",
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=milk%20syrup%20product%2C%20beverage%20ingredient%2C%20tea%20drink%20base&sign=4d7e719726a147be004e7c42b8e14c4c"
  },
  {
    id: 4,
    title: "冷冻软冰浆料",
    description: "软冰底料，多规格适配各类软冰淇淋机",
    image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=soft%20ice%20cream%20base%2C%20frozen%20dairy%20product%2C%20food%20industry&sign=a656cd5addd98e828a45ad6a2a5e1da7"
  }
];

// 企业文化数据
const cultureData = [
  {
    id: 1,
    title: "愿景",
    content: "成为亚洲领先的茶饮乳品原料创新平台，让每一个品牌都能喝到优质乳品"
  },
  {
    id: 2,
    title: "使命",
    content: "以工业化效率和精品化标准，为茶饮与餐饮品牌提供可靠、美味的乳品原料解决方案"
  },
  {
    id: 3,
    title: "价值观",
    content: "品质第一 · 客户导向 · 持续创新 · 诚信合作"
  }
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
                <Link to="/" className="text-[#523178] font-[500] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-[#FFB990]">首页</Link>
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
                className="text-[#523178] font-[500] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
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

// 轮播Banner组件
const HeroBanner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);

  // 自动轮播
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // 下一张
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerData.length);
  };

  // 上一张
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerData.length) % bannerData.length);
  };

  // 跳转到指定幻灯片
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative h-screen overflow-hidden" ref={slideRef}>
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: `url(${bannerData[currentSlide].image})` }}
      >
        <div className="absolute inset-0 bg-black/35"></div>
      </div>
      
      {/* 文字内容 */}
      <div className="relative h-full flex flex-col justify-center items-start max-w-[1200px] mx-auto px-4 md:px-6 z-10">
        <h1 
          className="text-white font-[var(--font-serif)] font-[700] text-[clamp(2rem,5vw,3.5rem)] leading-[1.3] tracking-[0.15em] mb-4"
        >
          {bannerData[currentSlide].title}
        </h1>
        
        <p 
          className="text-white text-[clamp(1rem,2vw,1.5rem)] font-[300] leading-[1.9] tracking-[0.05em] mb-8 max-w-2xl"
        >
          {bannerData[currentSlide].subtitle}
        </p>
        
        <a
          href={bannerData[currentSlide].buttonLink}
          className="inline-block px-8 py-3 bg-[#FFB990] text-[#523178] font-[500] tracking-[0.15em] rounded-md hover:bg-[#F0A070] transition-colors duration-300"
        >
          {bannerData[currentSlide].buttonText}
        </a>
      </div>
      
      {/* 轮播控制器 */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center space-x-2 z-20">
        {bannerData.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* 左右箭头 */}
      <button 
        onClick={prevSlide} 
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/40 transition-colors z-20"
        aria-label="Previous slide"
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>
      
      <button 
        onClick={nextSlide} 
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/40 transition-colors z-20"
        aria-label="Next slide"
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
      
      {/* 向下滚动指示器 - 移除动画 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
        <div className="w-6 h-10 rounded-full border-2 border-white flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

// 品牌宣言区块组件
const BrandPromise: React.FC = () => {
  return (
     <section className="py-0 bg-white relative">
      {/* 顶部渐变分隔线 */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(82,49,120,0.12)] to-transparent"></div>
      
      {/* 波浪形分隔符 - 白色背景 */}
      <div className="h-20 pt-20">
        <WaveDivider color="#FFFFFF" />
      </div>
      
      <div className="py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 items-center">
            {/* 左栏 */}
            <div className="relative">
              {/* 左侧竖向装饰线 - 从 #523178 渐变到 #B884CB */}
              <div className="absolute left-0 top-0 h-full w-3 bg-gradient-to-b from-[#523178] to-[#B884CB] rounded-r-md"></div>
              
              <div className="pl-6">
               <h2 className="text-[#B884CB] font-[var(--font-serif)] font-[600] text-3xl tracking-[0.1em] mb-4">我们的承诺</h2>
               <div className="w-px h-32 bg-[rgba(184,132,203,0.3)]"></div>
              </div>
              <p className="text-[#523178] italic font-semibold mt-6 pl-6">
                "品质不是偶然的结果，<br/>
                而是持续追求的目标"
              </p>
            </div>
            
            {/* 右栏 */}
            <div>
               <p className="text-[#2D1B4E] mb-8 font-[300] leading-[1.9] tracking-[0.05em]">
                 我们相信，乳品的品质不在实验室的参数里，更在每一份产品背后稳定的口味中。作为头部茶饮与餐饮连锁的关键原料供应商，我们以工业化标准锁定风味，以敏捷研发驱动变化。我们还为客户提供快速迭代的定制方案，从配方研发到量产交付，完成端到端的全流程服务。在标准把控、快速反应、柔性定制这条路上，我们与你同行，携手共创好味未来。
               </p>
            
              {/* 数字亮点 - 去掉计数动画 */}
              <div className="grid grid-cols-3 gap-4">
                 <div className="text-center">
                   <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">2006</p>
                   <p className="text-sm text-[#8B6FA8] mt-1">品牌创立年份</p>
                 </div>
                 <div className="text-center">
                   <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">2.5亿</p>
                   <p className="text-sm text-[#8B6FA8] mt-1">工厂总投资</p>
                 </div>
                 <div className="text-center">
                   <p className="font-[var(--font-display)] font-[600] text-[#FFB990] text-4xl tracking-[0.05em]">10万级</p>
                   <p className="text-sm text-[#8B6FA8] mt-1">洁净生产标准</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 产品系列快速导览组件
const ProductSeries: React.FC = () => {
  const navigate = useNavigate();
  
  const handleViewProduct = (id: number) => {
    navigate(`/products?category=${id}`);
  };
  
  return (
    <section className="py-0 relative" style={{ background: 'linear-gradient(160deg, #F8F5FC 0%, #FFFFFF 60%)' }}>
      {/* 顶部渐变分隔线 */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(82,49,120,0.12)] to-transparent"></div>
      
      {/* 波浪形分隔符 - 白色背景 */}
      <div className="h-20 pt-20">
        <WaveDivider color="#FFFFFF" />
      </div>
      
      <div className="py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
           {/* 标题 */}
           <div className="text-center mb-16">
             <h2 className="text-[#523178] font-[var(--font-serif)] font-[600] text-3xl tracking-[0.1em] mb-3">核心产品系列</h2>
             <div className="w-16 h-1 bg-[#B884CB] mx-auto"></div>
           </div>
        
           {/* 产品卡片 */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">{productSeriesData.map((product) => (
               <div
                 key={product.id}
                 className="bg-white rounded-[12px] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] hover:border-b-4 hover:border-[#B884CB] cursor-pointer"
                 onClick={() => handleViewProduct(product.id)}
               >
                 <div className="h-48 overflow-hidden">
                   <img 
                     src={product.image} 
                     alt={product.title} 
                     className="w-full h-full object-cover"
                   />
                 </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] text-xl tracking-[0.1em] mb-3">{product.title}</h3>
                    <p className="text-[#8B6FA8] font-[300] leading-[1.9] tracking-[0.05em] mb-4">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[#B884CB] font-medium">查看详情 →</span>
                    </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// 企业文化区块组件
const CompanyCulture: React.FC = () => {
  // 为每个文化项目添加对应的图片
  const cultureItemsWithImages = [
    {
      ...cultureData[0], // 愿景
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=vision%20concept%2C%20inspiring%20view%2C%20future%20direction%2C%20purple%20and%20white%20color%20scheme&sign=bb0965ef7b378f554c2b1c89f8aa6331"
    },
    {
      ...cultureData[1], // 使命
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=mission%20concept%2C%20action%20oriented%2C%20purposeful%2C%20purple%20and%20white%20color%20scheme&sign=0b4d99a1af548c20d5ca0763cf3d02cc"
    },
    {
      ...cultureData[2], // 价值观
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=values%20concept%2C%20ethics%20and%20principles%2C%20integrity%2C%20purple%20and%20white%20color%20scheme&sign=92ec440a57fb6aa82be2b5cdc56afba1"
    }
  ];
  
  return (
     <section className="py-0 bg-white relative">
      {/* 顶部渐变分隔线 */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(82,49,120,0.12)] to-transparent"></div>
      
      {/* 波浪形分隔符 - 极浅紫背景 */}
      <div className="h-20 pt-20">
        <WaveDivider color="#F8F5FC" />
      </div>
      
      <div className="py-20 relative overflow-hidden">
        {/* 六边形网格背景 */}
        <HexagonGrid />
        
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 relative z-10">
          {/* 文化卡片 - 横向排列带图片 */}
          <div className="flex flex-col md:flex-row gap-8">
             {cultureItemsWithImages.map((item) => (
               <div
                 key={item.id}
                 className="flex-1 border border-[rgba(82,49,120,0.15)] rounded-[12px] overflow-hidden bg-white shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] transition-all duration-300"
               >
                 {/* 图片部分 */}
                 <div className="h-48 overflow-hidden">
                   <img 
                     src={item.image} 
                     alt={item.title} 
                     className="w-full h-full object-cover"
                   />
                 </div>
                 
                 {/* 内容部分 */}
                 <div className="p-8">
                   <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] text-xl tracking-[0.1em] mb-4">{item.title}</h3>
                   <p className="text-[#2D1B4E] font-[300] leading-[1.9] tracking-[0.05em]">{item.content}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// 新闻动态区块组件
const NewsSection: React.FC = () => {
  // 新闻数据
  const newsData = [
    {
      id: 1,
      date: "2026-03-01",
      title: "优蕾食品荣获2026年度最佳乳品原料供应商",
      summary: "在刚刚结束的国际食品饮料展览会上，优蕾食品凭借卓越的产品质量和创新能力，从众多竞争对手中脱颖而出，荣获'2026年度最佳乳品原料供应商'奖项。",
      link: "/news/1",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=food%20beverage%20award%2C%20ceremony%2C%20prize%20trophy%2C%20dairy%20industry&sign=b539c82f76b474bff2890d107a705721"
    },
    {
      id: 2,
      date: "2026-02-15",
      title: "全新研发中心在上海张江正式启用",
      summary: "优蕾食品投资5000万人民币建设的全新研发中心在上海张江高科技园区正式启用，该中心将专注于新型乳品原料的研发与创新，为茶饮行业提供更多元化的产品选择。",
      link: "/news/2",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=modern%20research%20center%2C%20laboratory%2C%20dairy%20product%20research%2C%20Shanghai&sign=981b6e61eb439c6f6e1b8eb54c558004"
    },
    {
      id: 3,
      date: "2026-01-28",
      title: "优蕾推出新一代植物基奶基底系列产品",
      summary: "为满足市场对健康、可持续产品的需求，优蕾食品正式推出新一代植物基奶基底系列产品，包括燕麦、杏仁、椰奶等多种口味选择，为茶饮品牌提供更多元的产品解决方案。",
      link: "/news/3",
      image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=plant-based%20milk%20products%2C%20dairy%20alternative%2C%20oat%20milk%2C%20almond%20milk&sign=8fce9fbef4f4551bec04f2082279ff2f"
    }
  ];

  return (
     <section className="py-0 relative" style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F0EAF8 100%)' }}>
      {/* 顶部渐变分隔线 */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(82,49,120,0.12)] to-transparent"></div>
      
      {/* 波浪形分隔符 - 白色背景 */}
      <div className="h-20 pt-20">
        <WaveDivider color="#FFFFFF" />
      </div>
      
      <div className="py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
           {/* 标题 */}
           <div className="text-center mb-12">
             <h2 className="text-[#523178] font-[var(--font-serif)] font-[600] text-3xl tracking-[0.1em] mb-3">新闻动态</h2>
             <div className="w-16 h-1 bg-[#B884CB] mx-auto mb-6"></div>
           </div>
        
          {/* 新闻卡片 */}
          <div className="flex overflow-x-auto pb-6 space-x-6 hide-scrollbar">
             {newsData.map((news) => (
               <div
                 key={news.id}
                 className="flex-shrink-0 w-[360px] bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-[rgba(82,49,120,0.15)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)]"
               >
                 <div className="h-40 overflow-hidden">
                   <img 
                     src={news.image} 
                     alt={news.title} 
                     className="w-full h-full object-cover"
                   />
                 </div>
                 <div className="p-6">
                   <div className="text-[#B884CB] text-xs font-[300] tracking-[0.05em] mb-3">{news.date}</div>
                   <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] text-xl tracking-[0.1em] mb-3">{news.title}</h3>
                   <p className="text-[#2D1B4E] text-sm font-[300] leading-[1.9] tracking-[0.05em] mb-4 line-clamp-3">{news.summary}</p>
                   <a 
                     href={news.link} 
                     className="text-[#B884CB] font-medium flex items-center hover:text-[#523178] transition-colors"
                   >
                     查看详情 <i className="fa-solid fa-chevron-right ml-1 text-xs"></i>
                   </a>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// 行动召唤区块组件
const CTA: React.FC = () => {
  return (
     <section className="py-0 bg-[#523178] relative">
      {/* 顶部渐变分隔线 */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.12)] to-transparent"></div>
      
      {/* 波浪形分隔符 - F0EAF8背景 */}
      <div className="h-20 pt-20">
        <WaveDivider color="#F0EAF8" />
      </div>
      
      <div className="py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 text-center">
          <h2 className="text-white font-[var(--font-serif)] font-[600] text-3xl md:text-4xl tracking-[0.1em] mb-4">准备好开始合作了吗？</h2>
          <p className="text-white/90 text-lg font-[300] leading-[1.9] tracking-[0.05em] mb-10 max-w-2xl mx-auto">
            立即联系我们，获取产品资料与定制报价
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="px-8 py-3 bg-[#FFB990] text-[#523178] font-[500] tracking-[0.15em] rounded-md hover:bg-[#F0A070] transition-colors duration-300"
            >
              联系我们
            </Link>
            <Link 
              to="/products"
              className="px-8 py-3 border-2 border-white text-white font-[500] tracking-[0.15em] rounded-md hover:bg-white/10 transition-colors duration-300"
            >
              查看产品
            </Link>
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
export default function Home() {
  return (
    <div className="min-h-screen bg-white font-[Noto_Sans_SC] text-[#523178]">
      <Navbar />
      
      <main>
        <HeroBanner />
        <BrandPromise />
        <ProductSeries />
        <CompanyCulture />
        <NewsSection />
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}