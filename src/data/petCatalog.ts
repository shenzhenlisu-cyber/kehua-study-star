import type { PetFoodItem, PetStateDoc } from '../types/learning';

export const PET_FOOD_CATALOG: PetFoodItem[] = [
  {
    id: 'warm_milk',
    name: '温热羊奶碗',
    emoji: '🥛',
    xpCost: 30,
    growthGain: 12,
    protectionGain: 8,
    tag: '轻盈入门',
    accent: 'milk',
    description: '香甜顺滑的温热羊奶，答完摸底就能给小猫垫垫肚子。',
    catReaction: '咕噜咕噜～热乎乎的羊奶最舒服啦，元气立刻回满！'
  },
  {
    id: 'crispy_fish',
    name: '酥脆小鱼干',
    emoji: '🐟',
    xpCost: 60,
    growthGain: 28,
    protectionGain: 14,
    tag: '侧重养成',
    accent: 'fish',
    description: '高钙酥脆小鱼干，最受猫咪欢迎的日常成长加餐。',
    catReaction: '咔嚓咔嚓！小鱼干太香啦，感觉个子又长高了一截！'
  },
  {
    id: 'chicken_freeze',
    name: '鲜嫩鸡肉冻干',
    emoji: '🍗',
    xpCost: 100,
    growthGain: 40,
    protectionGain: 30,
    tag: '均衡营养',
    accent: 'meat',
    description: '高蛋白鲜肉冻干，养成值与保护值均衡提升。',
    catReaction: '喵呜～营养超级均衡！今天一定陪嘉英把错题全消灭！'
  },
  {
    id: 'salmon_can',
    name: '深海三文鱼罐头',
    emoji: '🍣',
    xpCost: 160,
    growthGain: 75,
    protectionGain: 45,
    tag: '豪华成长',
    accent: 'salmon',
    description: '深海三文鱼主食罐头，大幅飙升养成值，加速猫咪进化！',
    catReaction: '哇塞是三文鱼大罐头！浑身充满学霸能量，离进化更近一步啦！'
  },
  {
    id: 'catnip_shield_cake',
    name: '星耀猫薄荷护盾糕',
    emoji: '🧁',
    xpCost: 200,
    growthGain: 60,
    protectionGain: 85,
    tag: '强效守护',
    accent: 'shield',
    description: '注入星光护盾能量，大幅提升保护值，迅速凝结连胜护盾！',
    catReaction: '叮咚！金色守护光环开启～我会牢牢保护嘉英的学习连胜！'
  },
  {
    id: 'kehua_seafood_feast',
    name: '科华满汉海鲜盛宴',
    emoji: '🍱',
    xpCost: 320,
    growthGain: 160,
    protectionGain: 110,
    tag: '双值爆发',
    accent: 'feast',
    description: '终极豪华海鲜大餐，养成值与保护值双重爆发，超值回馈高阶冲关！',
    catReaction: '天哪！！海鲜满汉全席！本喵发誓陪嘉英一路通关到深圳中学！'
  }
];

export interface PetStageMeta {
  stage: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  imageUrl: string;
  minGrowth: number;
  nextStageGrowth: number | null;
  hasCrownAura?: boolean;
}

export const PET_STAGES: PetStageMeta[] = [
  {
    stage: 1,
    title: '启蒙奶萌猫',
    subtitle: '戴着科华星徽蓝领巾的小学徒，爱跟着你一起记笔记',
    imageUrl: '/pet/cat-stage-1.jpg',
    minGrowth: 0,
    nextStageGrowth: 200
  },
  {
    stage: 2,
    title: '科华智学猫',
    subtitle: '戴上小眼镜、背上星光书包，随时陪你攻克难题',
    imageUrl: '/pet/cat-stage-2.jpg',
    minGrowth: 200,
    nextStageGrowth: 600
  },
  {
    stage: 3,
    title: '星耀守护猫',
    subtitle: '身披星河披风、手持星光法杖，守护每一次高分通关',
    imageUrl: '/pet/cat-stage-3.jpg',
    minGrowth: 600,
    nextStageGrowth: 1300
  },
  {
    stage: 4,
    title: '传奇星冠宗师猫',
    subtitle: '点亮最高星冠守护光环，见证你从五年级一路闪耀至高三',
    imageUrl: '/pet/cat-stage-3.jpg',
    minGrowth: 1300,
    nextStageGrowth: null,
    hasCrownAura: true
  }
];

export const DEFAULT_PET_STATE: PetStateDoc = {
  name: '小科喵',
  nameUpdatedAt: '2026-01-01T00:00:00.000Z',
  growthValue: 0,
  protectionValue: 20,
  shieldCount: 0,
  spentXp: 0,
  inventory: {},
  totalFeeds: 0,
  pettingCount: 0,
  lastFedAt: null,
  feedLogs: []
};

export function getPetStageInfo(growthValue: number): PetStageMeta {
  let matched = PET_STAGES[0];
  for (const st of PET_STAGES) {
    if (growthValue >= st.minGrowth) {
      matched = st;
    }
  }
  return matched;
}

export function getPetLevelInfo(growthValue: number) {
  const safeGrowth = Math.max(0, Math.floor(growthValue || 0));
  const level = Math.floor(safeGrowth / 100) + 1;
  const currentLevelProgress = safeGrowth % 100;
  const toNextLevel = 100 - currentLevelProgress;
  return { level, currentLevelProgress, toNextLevel };
}

export function getPetMoodMeta(protectionValue: number, shieldCount: number) {
  const effectiveScore = shieldCount > 0 ? Math.max(protectionValue, 75) : protectionValue;
  if (effectiveScore >= 80) {
    return {
      label: '守护力爆棚',
      badgeClass: 'mood-radiant',
      quote: '能量满满！今天刷一关必背或进阶，咱们就能冲刺更豪华的猫粮大餐啦！'
    };
  }
  if (effectiveScore >= 45) {
    return {
      label: '状态很棒',
      badgeClass: 'mood-happy',
      quote: '陪嘉英学习真开心～再投喂一点小鱼干或护盾糕，保护盾很快就能凝结哦！'
    };
  }
  return {
    label: '有点嘴馋啦',
    badgeClass: 'mood-hungry',
    quote: '喵呜～肚子有点咕噜咕噜叫了，快去闯一关赚 XP 给本喵换好吃的吧！'
  };
}

export const PET_DAILY_DECAY_AMOUNT = 100;

export const PET_INTERACTION_QUOTES = [
  '喵呜～摸摸头好舒服！嘉英今天也超级认真，给你点一万个赞！',
  '每天 0:00 本喵都会消耗 100 点养成值和 100 点保护值，记得每天来学习打卡喂我吃大餐哦！',
  '偷偷告诉你：五上道法必背有 1.5 倍 XP，语文进阶有 2 倍 XP，赚猫粮最快啦！',
  '咕噜咕噜～错题本清零一题，本喵的耳朵就会开心得抖一抖！',
  '每攒满 100 点保护值，本喵就会为你凝结一枚金色「连胜守护盾」哦！',
  '不管五年级还是将来考深中，我都会一直披着星光陪在你身边！'
];
