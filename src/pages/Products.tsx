import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

// 产品数据类型定义
interface Product {
  id: number;
  name: string;
  series: string;
  description: string;
  category: string;
  categoryId: number;
  imageUrl: string;
  features?: string[];
  specifications?: {
    netWeight: string;
    packaging: string;
    shelfLife: string;
    storage: string;
  };
  applicationScenarios?: string[];
}

// 分类数据
const categories = [
  { id: 1, name: '奶基底', count: 8 },
  { id: 2, name: '风味奶盖', count: 3 },
  { id: 3, name: '奶浆', count: 21 },
  { id: 4, name: '冷冻软冰浆料', count: 2 },
];

// 产品数据 - 使用统一的图片源生成方式
const productData: Product[] = [
  // 奶基底（8款）
  {
    id: 1,
    name: '鲜酸奶浓缩乳',
    series: '常温UHT',
    description: '浓缩发酵工艺，奶香醇厚，适合奶盖与厚乳底料',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=yogurt%20concentrate%20product%2C%20dairy%20ingredient%2C%20beverage%20industry&sign=c5fb1bd2c30342f3d4264251103cd339',
    features: [
      '浓缩发酵工艺保留益生菌活性',
      '奶香醇厚口感顺滑',
      '适合奶盖与厚乳底料制作'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['手打奶盖', '厚乳奶茶', '酸奶饮品']
  },
  {
    id: 2,
    name: '云朵芝士厚乳',
    series: '常温UHT',
    description: '芝士风味浓郁，质地细腻，适合手打奶盖基底',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=cheese%20milk%20base%20product%2C%20dairy%20ingredient%2C%20smooth%20texture&sign=37bc127a29d2c7851b20d619131ac575',
    features: [
      '芝士风味浓郁持久',
      '质地细腻丝滑',
      '打发稳定性好'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['手打奶盖', '芝士奶茶', '甜品装饰']
  },
  {
    id: 3,
    name: '法式柠檬厚乳',
    series: '常温UHT',
    description: '清爽柠檬香气与浓厚乳脂平衡，适合夏季茶饮',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=lemon%20milk%20base%20product%2C%20summer%20beverage%2C%20refreshing%20taste&sign=c38effbaa5f31afb3aa9095e614cb25a',
    features: [
      '清爽柠檬香气与浓厚乳脂平衡',
      '口感酸甜适中',
      '适合夏季茶饮创新'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['柠檬茶', '果味奶茶', '冰沙']
  },
  {
    id: 4,
    name: '香椰丝绒厚乳',
    series: '常温UHT',
    description: '天然椰香融合丝滑乳脂，适合东南亚风味茶饮',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=coconut%20milk%20base%20product%2C%20Southeast%20Asian%20flavor%2C%20smooth%20texture&sign=816b9dbc1b1b3897bb7a1b50e2e6400d',
    features: [
      '天然椰香融合丝滑乳脂',
      '口感浓郁顺滑',
      '适合东南亚风味茶饮'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['椰香奶茶', '泰式茶饮', '甜品']
  },
  {
    id: 5,
    name: '综合莓果风味乳',
    series: '常温UHT',
    description: '混合红莓香气，颜色粉润，适合网红视觉茶饮',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=berry%20flavored%20milk%20product%2C%20pink%20color%2C%20social%20media%20popular&sign=ca02eea8d474db7f788183de82516fe6',
    features: [
      '混合红莓香气，颜色粉润',
      '酸甜可口',
      '适合网红视觉茶饮'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['莓果奶茶', '果味奶盖', '分层饮品']
  },
  {
    id: 6,
    name: '全乳脂奶基底',
    series: '常温UHT',
    description: '高乳脂含量，还原牛乳本味，适合拿铁与奶茶基底',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=high%20fat%20milk%20base%20product%2C%20coffee%20latte%20base%2C%20rich%20taste&sign=37320094351bf9db6ab4c4bedcbfb96e',
    features: [
      '高乳脂含量，还原牛乳本味',
      '口感醇厚',
      '适合拿铁与奶茶基底'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['拿铁', '奶茶', '咖啡饮品']},
  {
    id: 7,
    name: '港版奶基底（牛乳）',
    series: '常温UHT',
    description: '参照港式奶茶配比，浓香顺滑，经典不失衡',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Hong%20Kong%20style%20milk%20tea%20base%2C%20classic%20flavor%2C%20rich%20taste&sign=dd1e1d65a646523d7660af89769d301b',
    features: [
      '参照港式奶茶配比',
      '浓香顺滑，经典不失衡',
      '口感浓郁'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['港式奶茶', '丝袜奶茶', '经典奶茶']
  },
  {
    id: 8,
    name: '香草籽厚乳',
    series: '冷冻',
    description: '马达加斯加香草籽提取，香气真实，适合高端软冰底料',
    category: '奶基底',
    categoryId: 1,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=vanilla%20seed%20milk%20base%2C%20premium%20quality%2C%20ice%20cream%20base&sign=2d8eecbf47e2e149364ae106be1cbabd',
    features: [
      '马达加斯加香草籽提取',
      '香气真实自然',
      '适合高端软冰底料'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '冷冻袋包装',
      shelfLife: '冷冻18个月',
      storage: '≤-18℃冷冻保存'
    },
    applicationScenarios: ['软冰淇淋', '奶昔', '甜品']
  },
  
  // 风味奶盖（3款）
  {
    id: 9,
    name: '芝士奶盖（常温）',
    series: '常温UHT',
    description: '咸甜平衡，起泡稳定，适合各类手打奶盖设备',
    category: '风味奶盖',
    categoryId: 2,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=cheese%20foam%20product%2C%20room%20temperature%2C%20beverage%20topping&sign=34bf943f7029afef08621839f302b76b',
    features: [
      '咸甜平衡，口感丰富',
      '起泡稳定，打发率高',
      '适合各类手打奶盖设备'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温9个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['芝士奶盖茶', '水果茶顶料', '甜品装饰']
  },
  {
    id: 10,
    name: '芝士奶盖（冷冻）',
    series: '冷冻',
    description: '冷冻保鲜，解冻即用，品质还原度高',
    category: '风味奶盖',
    categoryId: 2,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=frozen%20cheese%20foam%20product%2C%20ready%20to%20use%20after%20thawing&sign=d926178cfbf97a54d9c8250cfdd2d486',
    features: [
      '冷冻保鲜，解冻即用',
      '品质还原度高',
      '操作便捷'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '冷冻袋包装',
      shelfLife: '冷冻12个月',
      storage: '≤-18℃冷冻保存'
    },
    applicationScenarios: ['芝士奶盖茶', '水果茶顶料', '甜品装饰']
  },
  {
    id: 11,
    name: '开心果风味奶盖',
    series: '冷冻',
    description: '开心果天然色泽，坚果香浓郁，高颜值网红款',
    category: '风味奶盖',
    categoryId: 2,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=pistachio%20flavored%20cheese%20foam%2C%20natural%20color%2C%20social%20media%20popular&sign=b0db96cd22aa1ec9027c08532e0a1a2d',
    features: [
      '开心果天然色泽，坚果香浓郁',
      '高颜值网红款',
      '口感丰富有层次'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '冷冻袋包装',
      shelfLife: '冷冻12个月',
      storage: '≤-18℃冷冻保存'
    },
    applicationScenarios: ['特色奶盖茶', '甜品装饰', '网红饮品']
  },
  
  // 奶浆（21款）
  {
    id: 12,
    name: '牛乳软冰浆料',
    series: '常温UHT',
    description: '经典牛乳底，口感绵密，适配主流软冰淇淋机',
    category: '奶浆',
    categoryId: 3,imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=milk%20soft%20ice%20cream%20base%2C%20classic%20flavor%2C%20smooth%20texture&sign=af5408a5687bc1891795f6a6918d635b',
    features: [
      '经典牛乳底，口感绵密',
      '适配主流软冰淇淋机',
      '出品稳定'
    ],
    specifications: {
      netWeight: '5kg/桶',
      packaging: '桶装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['软冰淇淋', '奶昔', '圣代']
  },
  {
    id: 13,
    name: '香草软冰浆料',
    series: '常温UHT',
    description: '香草风味清雅，甜度适中，通用基础款',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=vanilla%20soft%20ice%20cream%20base%2C%20mild%20flavor%2C%20versatile%20use&sign=8cd6c76f41a6f5a13161ab73da23b756',
    features: [
      '香草风味清雅，甜度适中',
      '通用基础款',
      '适配性强'
    ],
    specifications: {
      netWeight: '5kg/桶',
      packaging: '桶装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['软冰淇淋', '奶昔', '甜品']
  },
  {
    id: 14,
    name: '香芋软冰浆料',
    series: '常温UHT',
    description: '芋泥香气浓郁，紫色视觉，茶饮店热销款',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=taro%20soft%20ice%20cream%20base%2C%20purple%20color%2C%20popular%20in%20tea%20shops&sign=d797a959ea7384e5ebd338a959fd2012',
    features: [
      '芋泥香气浓郁，紫色视觉',
      '茶饮店热销款',
      '口感绵密'
    ],
    specifications: {
      netWeight: '5kg/桶',
      packaging: '桶装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['香芋冰淇淋', '香芋奶茶', '甜品']
  },
  // 奶饮系列（18款）
  {
    id: 15,
    name: '宇治抹茶',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=matcha%20milk%20drink%20mix%2C%20instant%20preparation%2C%20tea%20shop%20use&sign=2fd023bf7b235d3d1c3f5943c3f7c133',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['抹茶拿铁', '抹茶奶茶', '甜品']
  },
  {
    id: 16,
    name: '草莓牛奶',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=strawberry%20milk%20drink%20mix%2C%20instant%20preparation%2C%20tea%20shop%20use&sign=be3af44399c0b32e623b3798fe1c207c',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['草莓牛奶', '草莓奶茶', '甜品']
  },
  {
    id: 17,
    name: '巧克力榛子',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=chocolate%20hazelnut%20milk%20drink%20mix%2C%20instant%20preparation%2C%20rich%20flavor&sign=39512e1e5a62b6d80f15f6f507307bad',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['巧克力奶茶', '热可可', '甜品']
  },
  {
    id: 18,
    name: '奶盐可可',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=salty%20milk%20cocoa%20drink%20mix%2C%20instant%20preparation%2C%20unique%20flavor&sign=429ec3630fa47c1ac4205467bce98383',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['奶盐可可', '特色热饮', '甜品']
  },
  {
    id: 19,
    name: '焦香黑芝麻',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=roasted%20black%20sesame%20milk%20drink%20mix%2C%20instant%20preparation%2C%20nutty%20flavor&sign=4340bc8233cb4f12ca3196c243e4dbab',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['黑芝麻奶茶', '养生茶饮', '甜品']
  },
  {
    id: 20,
    name: '海盐焦糖',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=sea%20salt%20caramel%20milk%20drink%20mix%2C%20instant%20preparation%2C%20sweet%20and%20salty&sign=3b729b4712b000e8a46a3d7da8214944',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['海盐焦糖奶茶', '特色饮品', '甜品']
  },
  {
    id: 21,
    name: '玫瑰荔枝',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=rose%20lychee%20milk%20drink%20mix%2C%20instant%20preparation%2C%20fragrant%20flavor&sign=eba160abeee1916455b5310417573d7d',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['玫瑰荔枝奶茶', '果味茶饮', '甜品']
  },
  {
    id: 22,
    name: '奶香芋头',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=milky%20taro%20milk%20drink%20mix%2C%20instant%20preparation%2C%20popular%20flavor&sign=b51a028a55737d997e3bd90b0db1b23c',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['香芋奶茶', '甜品', '特色饮品']
  },
  {
    id: 23,
    name: '璃笔奶茶',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=glass%20pen%20milk%20tea%20mix%2C%20instant%20preparation%2C%20special%20tea%20drink&sign=7c3bd78f3c2d1a582a6e336eab03d982',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['璃笔奶茶', '特色茶饮', '甜品']
  },
  {
    id: 24,
    name: '芒果椰蓉',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=mango%20coconut%20milk%20drink%20mix%2C%20instant%20preparation%2C%20tropical%20flavor&sign=4eedff0d2216a95f86c814299b7d4b1d',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['芒果椰蓉奶茶', '果味茶饮', '甜品']
  },
  {
    id: 25,
    name: '榛烤甘蔗',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=roasted%20sugarcane%20with%20hazelnut%20milk%20drink%20mix%2C%20instant%20preparation%2C%20unique%20flavor&sign=f556781192eb67a987782078f8797379',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['榛烤甘蔗奶茶', '特色茶饮', '甜品']
  },
  {
    id: 26,
    name: '海盐椰子',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=sea%20salt%20coconut%20milk%20drink%20mix%2C%20instant%20preparation%2C%20tropical%20flavor&sign=f01afb9c5b784530a7999f1875149527',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['海盐椰子奶茶', '特色茶饮', '甜品']
  },
  {
    id: 27,
    name: '橄榄李子',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=olive%20plum%20milk%20drink%20mix%2C%20instant%20preparation%2C%20unique%20flavor&sign=2ee13fa12d474d44a1db6d79efcc36cf',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['橄榄李子奶茶', '特色茶饮', '甜品']
  },
  {
    id: 28,
    name: '清柠荔枝',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=lemon%20lychee%20milk%20drink%20mix%2C%20instant%20preparation%2C%20refreshing%20flavor&sign=5d9eeceb9d8c0cd4b426b03a025b18d6',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['清柠荔枝奶茶', '果味茶饮', '甜品']
  },
  {
    id: 29,
    name: '可乐必胜',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=cola%20milk%20drink%20mix%2C%20instant%20preparation%2C%20creative%20flavor&sign=ca661ec3884af3e7093a608ddadc27b0',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['可乐奶茶', '特色饮品', '创意茶饮']
  },
  {
    id: 30,
    name: '桂花蜜醋',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=osmanthus%20honey%20vinegar%20milk%20drink%20mix%2C%20instant%20preparation%2C%20healthy%20flavor&sign=018cf136cf21cdd011770142ed20b21c',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['桂花蜜醋奶茶', '特色茶饮', '健康饮品']
  },
  {
    id: 31,
    name: '薰衣草茶',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=lavender%20milk%20tea%20mix%2C%20instant%20preparation%2C%20floral%20flavor&sign=161d5283d669fbe5894b776c24aa1bdb',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['薰衣草奶茶', '花香茶饮', '甜品']
  },
  {
    id: 32,
    name: '咸香黑芝麻',
    series: '奶饮系列',
    description: '即冲即用，风味稳定，适合奶茶店快速出品',
    category: '奶浆',
    categoryId: 3,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=salty%20black%20sesame%20milk%20drink%20mix%2C%20instant%20preparation%2C%20nutritious%20flavor&sign=c04e8fdc99605143a2c964890a5f8303',
    features: [
      '即冲即用，操作便捷',
      '风味稳定',
      '适合奶茶店快速出品'
    ],
    specifications: {
      netWeight: '1kg/袋',
      packaging: '铝箔袋包装',
      shelfLife: '常温12个月',
      storage: '常温干燥避光'
    },
    applicationScenarios: ['咸香黑芝麻奶茶', '养生茶饮', '甜品']
  },
  
  // 冷冻软冰浆料（2款）
  {
    id: 33,
    name: '各式风味软冰浆料',
    series: '冷冻',
    description: '多规格桶装，适配各品牌软冰淇淋机，风味稳定',
    category: '冷冻软冰浆料',
    categoryId: 4,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=assorted%20flavor%20soft%20ice%20cream%20base%2C%20frozen%20product%2C%20various%20flavors&sign=ff83ca07c07a94e1f8ee37411f9e5c53',
    features: [
      '多规格桶装，适配各品牌软冰淇淋机',
      '风味稳定',
      '操作便捷'
    ],
    specifications: {
      netWeight: '10kg/桶',
      packaging: '桶装',
      shelfLife: '冷冻18个月',
      storage: '≤-18℃冷冻保存'
    },
    applicationScenarios: ['软冰淇淋', '奶昔', '圣代']
  },
  {
    id: 34,
    name: '水牛乳冻感冰料',
    series: '冷冻',
    description: '水牛乳高脂配方，冰感细腻，适合高端冰品定位',
    category: '冷冻软冰浆料',
    categoryId: 4,
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=buffalo%20milk%20ice%20cream%20base%2C%20frozen%20product%2C%20premium%20quality&sign=2593e4f899ec2dfeebe9fdaf32f75f12',
    features: [
      '水牛乳高脂配方',
      '冰感细腻，口感醇厚',
      '适合高端冰品定位'
    ],
    specifications: {
      netWeight: '10kg/桶',
      packaging: '桶装',
      shelfLife: '冷冻18个月',
      storage: '≤-18℃冷冻保存'
    },
    applicationScenarios: ['高端软冰淇淋', '冰品甜品', '特色饮品']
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
                <Link to="/" className="text-[#523178] font-[400] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors">首页</Link>
                <Link to="/about" className="text-[#523178] font-[400] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors">关于优蕾</Link>
                <Link to="/products" className="text-[#523178] font-[500] tracking-[0.1em] mx-[20px] hover:text-[#B884CB] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-[#FFB990]">产品中心</Link>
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
                className="text-[#523178] font-[400] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                关于优蕾
              </Link>
              <Link 
                to="/products" 
                className="text-[#523178] font-[500] tracking-[0.1em] py-2 border-b border-[rgba(82,49,120,0.1)] hover:text-[#B884CB] transition-colors"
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

// 分类菜单组件
const CategoryMenu: React.FC<{ 
  categories: typeof categories; 
  selectedCategory: number; 
  onSelectCategory: (id: number) => void;
  isMobile?: boolean;
}> = ({ categories, selectedCategory, onSelectCategory, isMobile = false }) => {
  if (isMobile) {
    return (
      <div className="mb-6">
        <select
          className="w-full p-3 border border-[rgba(82,49,120,0.15)] rounded-md bg-white text-[#523178] focus:outline-none focus:ring-2 focus:ring-[#B884CB]/30"
          value={selectedCategory}
          onChange={(e) => onSelectCategory(Number(e.target.value))}
        >
          <option value={0}>全部分类</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}（{category.count}款）
            </option>
          ))}
        </select>
      </div>
    );
  }
  
   return (
    <div className="bg-white rounded-[12px] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-6 sticky top-24 border border-[rgba(82,49,120,0.15)]">
           <h3 className="text-[#B884CB] text-xs uppercase tracking-[0.2em] mb-4 font-[var(--font-display)] font-[600] italic">产品分类</h3>
           <ul className="space-y-2">
         <li>
           <button
             className={`flex items-center justify-between w-full py-2 px-3 rounded-md transition-colors ${
               selectedCategory === 0 
                 ? 'bg-[#FAF7FC] font-medium border-l-4 border-[#B884CB] shadow-sm' 
                 : 'hover:bg-[#FAF7FC]'
             }`}
             onClick={() => onSelectCategory(0)}
           >
             <span>全部分类</span>
             <span className="text-xs text-[#8B6FA8]">34款</span>
           </button>
         </li>
         {categories.map(category => (
           <li key={category.id}>
             <button
               className={`flex items-center justify-between w-full py-2 px-3 rounded-md transition-colors ${
                 selectedCategory === category.id 
                   ? 'bg-[#FAF7FC] font-medium border-l-4 border-[#B884CB] shadow-sm' 
                   : 'hover:bg-[#FAF7FC]'
               }`}
               onClick={() => onSelectCategory(category.id)}
             >
               <span>{category.name}</span><span className="text-xs text-[#8B6FA8]">{category.count}款</span>
             </button>
           </li>
         ))}
       </ul>
    </div>
  );
};

// 产品卡片组件
const ProductCard: React.FC<{ 
  product: Product; 
  onViewDetail: (product: Product) => void;
}> = ({ product, onViewDetail }) => {
  return (
     <div
       className="bg-white rounded-[12px] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] border border-[rgba(82,49,120,0.15)]"
     >
       <div className="h-[200px] overflow-hidden">
         <img 
           src={product.imageUrl} 
           alt={product.name} 
           className="w-full h-full object-cover"
         />
       </div>
                <div className="p-6 bg-white">
                  <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] text-lg tracking-[0.1em] mb-2">{product.name}</h3>
                  <span className="inline-block px-3 py-1 bg-white text-[#B884CB] text-xs tracking-[0.08em] rounded-full mb-3 border border-[rgba(82,49,120,0.15)] font-[300]">
                    {product.series}
                  </span>
                  <p className="text-[#2D1B4E] text-sm font-[300] tracking-[0.05em] mb-4 line-clamp-2">{product.description}</p>
         <button
           className="text-[#B884CB] font-medium flex items-center hover:text-[#523178] transition-colors"
           onClick={() => onViewDetail(product)}
         >
           查看详情 <i className="fa-solid fa-chevron-right ml-1 text-xs"></i>
         </button>
       </div>
     </div>
   );
};

// 产品详情抽屉组件
const ProductDetailDrawer: React.FC<{ 
  product: Product | null; 
  isOpen: boolean; 
  onClose: () => void;
  onInquiry: (product: Product) => void;
}> = ({ product, isOpen, onClose, onInquiry }) => {
  if (!product || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* 抽屉内容 */}
      <div 
        className="absolute top-0 right-0 h-full w-full md:w-[480px] max-w-[100vw] bg-white overflow-y-auto z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button 
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white text-[#B884CB] border border-[rgba(82,49,120,0.15)] z-10"
          onClick={onClose}
        >
          <i className="fa-solid fa-times"></i>
        </button>
        
        {/* 产品图片 */}
        <div className="h-[320px] overflow-hidden">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>
        
         {/* 产品信息 */}
         <div className="p-6">
           <h2 className="text-[#523178] font-[var(--font-serif)] font-[600] text-2xl tracking-[0.1em] mb-2">{product.name}</h2>
           <div className="flex items-center text-sm text-[#8B6FA8] mb-4 font-[300] tracking-[0.05em]">
             <span>{product.category}</span>
             <span className="mx-2">/</span>
             <span>{product.series}</span>
           </div>
          
            {/* 产品特点 */}
            <div className="mb-6">
              <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] tracking-[0.1em] mb-3">产品特点</h3>
              <ul className="space-y-2">
                {product.features?.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-circle-check text-[#B884CB] mt-1 mr-2 text-sm"></i>
                    <span className="text-sm text-[#2D1B4E] font-[300] tracking-[0.05em]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          
           {/* 规格参数 */}
           <div className="mb-6">
             <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] tracking-[0.1em] mb-3">规格参数</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex">
                  <span className="text-[#8B6FA8] w-20">净含量:</span>
                  <span className="text-[#2D1B4E] font-[300] tracking-[0.05em]">{product.specifications?.netWeight}</span>
                </div>
                <div className="flex">
                  <span className="text-[#8B6FA8] w-20">包装规格:</span>
                  <span className="text-[#2D1B4E] font-[300] tracking-[0.05em]">{product.specifications?.packaging}</span>
                </div>
                <div className="flex"><span className="text-[#8B6FA8] w-20">保质期:</span>
                  <span className="text-[#2D1B4E] font-[300] tracking-[0.05em]">{product.specifications?.shelfLife}</span>
                </div>
                <div className="flex">
                  <span className="text-[#8B6FA8] w-20">储存条件:</span>
                  <span className="text-[#2D1B4E] font-[300] tracking-[0.05em]">{product.specifications?.storage}</span>
                </div>
              </div>
           </div>
          
           {/* 适用场景 */}
           <div className="mb-8">
             <h3 className="text-[#523178] font-[var(--font-serif)] font-[600] tracking-[0.1em] mb-3">适用场景</h3>
             <div className="flex flex-wrap gap-2">
                {product.applicationScenarios?.map((scenario, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-white text-[#523178] text-xs tracking-[0.08em] rounded-full border border-[rgba(82,49,120,0.15)] font-[300]"
                  >
                    {scenario}
                  </span>
                ))}
             </div>
           </div>
          
           {/* 询价按钮 */}
           <button
             className="w-full py-3 bg-[#FFB990] text-[#523178] font-[500] tracking-[0.15em] rounded-md hover:bg-[#F0A070] transition-colors"
             onClick={() => onInquiry(product)}
           >
             立即询价
           </button>
        </div>
      </div>
    </div>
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
              <li><Link to="/products" className="text-white">产品中心</Link></li>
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
export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 从URL参数中获取初始分类
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    if (categoryParam) {
      setSelectedCategory(Number(categoryParam));
    }
  }, [location.search]);

  // 根据选中的分类筛选产品
  const filteredProducts = selectedCategory === 0 
    ? productData 
    : productData.filter(product => product.categoryId === selectedCategory);

  // 处理查看产品详情
  const handleViewDetail = (product: Product) => {
    setCurrentProduct(product);
    setIsDrawerOpen(true);
  };

  // 处理立即询价
  const handleInquiry = (product: Product) => {
    setIsDrawerOpen(false);
    navigate(`/contact?product=${encodeURIComponent(product.name)}`);
  };

  return (
    <div className="min-h-screen bg-white font-[Noto_Sans_SC] text-[#523178]">
      <Navbar />
      
      <main>
        {/* 主体内容 */}
        <section className="pt-24 pb-12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
              {/* 左侧分类菜单 - 仅桌面显示 */}
              <div className="hidden lg:block">
                <CategoryMenu 
                  categories={categories} 
                  selectedCategory={selectedCategory} 
                  onSelectCategory={setSelectedCategory} 
                />
              </div>
              
              {/* 右侧产品列表 */}
              <div>
                {/* 移动端分类选择器 */}
                <CategoryMenu 
                  categories={categories} 
                  selectedCategory={selectedCategory} 
                  onSelectCategory={setSelectedCategory} 
                  isMobile={true} 
                />
                
                {/* 产品数量显示 */}
                <div className="mb-6 text-sm text-[#8B6FA8]">
                  共 {filteredProducts.length} 款产品
                </div>
                
                {/* 产品网格 */}<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onViewDetail={handleViewDetail} 
                    />
                  ))}
                </div>
                
                {/* 无产品时的空状态 */}
                {filteredProducts.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="text-[#B884CB]/30 text-6xl mb-4">
                      <i className="fa-solid fa-box-open"></i>
                    </div>
                    <h3 className="text-[#523178] font-medium mb-2">暂无产品</h3>
                    <p className="text-[#8B6FA8] text-sm max-w-md">
                      当前分类下暂无产品，请选择其他分类或稍后再来查看。
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      {/* 产品详情抽屉 */}
      <ProductDetailDrawer 
        product={currentProduct} 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)}
        onInquiry={handleInquiry}
      />
    </div>
  );
}