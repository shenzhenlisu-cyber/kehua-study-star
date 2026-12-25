import type {
  GradeId,
  GradeInfo,
  StageId,
  SubjectId,
  SubjectInfo,
  TextbookMapping
} from '../types/learning';

export const STUDENT_INFO = {
  name: '李嘉英',
  school: '深圳市南山区南外集团科华学校',
  currentGrade: '五年级',
  defaultGradeId: 'g5' as GradeId,
  defaultSubjectId: 'math' as SubjectId,
  systemName: '科华·智学星',
  motto: '精准定位薄弱点 · 六步闭环逐个通关 · 融合全国名校思维拔高'
};

export const GRADES: GradeInfo[] = [
  {
    id: 'g5',
    name: '五年级',
    shortName: '五年级',
    stage: 'primary',
    stageLabel: '小学阶段',
    schoolSystem: '南外集团科华学校体系',
    tagline: '全单元同步 + 奥数与跨学科思维拔高 · 当前主修年级',
    subjects: ['chinese', 'math', 'english', 'morality', 'science']
  },
  {
    id: 'g6',
    name: '六年级',
    shortName: '六年级',
    stage: 'primary',
    stageLabel: '小学阶段',
    schoolSystem: '南外集团科华学校体系',
    tagline: '小升初核心全科贯通 + 名校奥数压轴冲刺',
    subjects: ['chinese', 'math', 'english', 'morality', 'science']
  },
  {
    id: 'g7',
    name: '初一（七年级）',
    shortName: '初一',
    stage: 'middle',
    stageLabel: '初中阶段',
    schoolSystem: '南外集团初中教材体系',
    tagline: '代数几何起步、竞赛先导与理科启蒙',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g8',
    name: '初二（八年级）',
    shortName: '初二',
    stage: 'middle',
    stageLabel: '初中阶段',
    schoolSystem: '南外集团初中教材体系',
    tagline: '函数几何分水岭 · 物理生物与思维拔高期',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g9',
    name: '初三（九年级）',
    shortName: '初三',
    stage: 'middle',
    stageLabel: '初中阶段',
    schoolSystem: '南外集团初中教材体系',
    tagline: '深圳中考全科体系化冲刺 + 压轴突破',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g10',
    name: '高一',
    shortName: '高一',
    stage: 'high',
    stageLabel: '高中阶段',
    schoolSystem: '深圳中学高中教材体系',
    tagline: '深中必修模块精研 · 竞赛强基逻辑跃迁',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g11',
    name: '高二',
    shortName: '高二',
    stage: 'high',
    stageLabel: '高中阶段',
    schoolSystem: '深圳中学高中教材体系',
    tagline: '选择性必修深度突破 · 压轴专题攻坚',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g12',
    name: '高三',
    shortName: '高三',
    stage: 'high',
    stageLabel: '高中阶段',
    schoolSystem: '深圳中学高中教材体系',
    tagline: '新高考一二轮闭环冲刺 · 精准提分拔高',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  }
];

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  chinese: {
    id: 'chinese',
    name: '语文',
    shortName: '语',
    color: '#B84A39',
    softBg: '#FBF0ED',
    accentHex: '#B84A39'
  },
  math: {
    id: 'math',
    name: '数学',
    shortName: '数',
    color: '#0F4C5C',
    softBg: '#EBF4F6',
    accentHex: '#0F4C5C'
  },
  english: {
    id: 'english',
    name: '英语',
    shortName: '英',
    color: '#217A6B',
    softBg: '#EAF6F3',
    accentHex: '#217A6B'
  },
  morality: {
    id: 'morality',
    name: '道德与法治',
    shortName: '道法',
    color: '#9C3D54',
    softBg: '#FBF0F3',
    accentHex: '#9C3D54'
  },
  science: {
    id: 'science',
    name: '科学',
    shortName: '科',
    color: '#1D6A8A',
    softBg: '#EBF5FA',
    accentHex: '#1D6A8A'
  },
  physics: {
    id: 'physics',
    name: '物理',
    shortName: '物',
    color: '#2B5B84',
    softBg: '#EDF3F9',
    accentHex: '#2B5B84'
  },
  chemistry: {
    id: 'chemistry',
    name: '化学',
    shortName: '化',
    color: '#A5631E',
    softBg: '#FAF3EA',
    accentHex: '#A5631E'
  },
  biology: {
    id: 'biology',
    name: '生物',
    shortName: '生',
    color: '#3A7D44',
    softBg: '#EEF6EF',
    accentHex: '#3A7D44'
  }
};

export const TEXTBOOK_MATRIX: Record<StageId, Record<SubjectId, TextbookMapping>> = {
  primary: {
    chinese: {
      publisher: '部编统编人教版',
      editionNote: '同步科华学校《语文复习宝典（2026-2027 新教材）》全八单元 + 课内必背默写重点通关',
      schoolAlignment: '南外集团科华学校同步教材'
    },
    math: {
      publisher: '北师大版 + 奥数思维',
      editionNote: '北京师范大学出版社全单元同步 + 名校奥数拓展体系',
      schoolAlignment: '南外集团科华学校同步教材'
    },
    english: {
      publisher: '沪教牛津版（深圳专版）',
      editionNote: '上海教育出版社牛津深圳版全模块 + 外语思维拔高',
      schoolAlignment: '南外集团科华学校外语特色强化'
    },
    morality: {
      publisher: '部编统编人教版',
      editionNote: '同步部编《道德与法治》+《道法复习宝典》必背优先通关与《学生读本》',
      schoolAlignment: '南外集团科华学校同步教材'
    },
    science: {
      publisher: '教科版（深圳通用）',
      editionNote: '教育科学出版社《科学》全单元探究 + STEM 实验思维',
      schoolAlignment: '南外集团科华学校科创特色'
    },
    physics: {
      publisher: '科学启蒙衔接',
      editionNote: '小学高段科学思维拓展',
      schoolAlignment: '南外集团科华学校'
    },
    chemistry: {
      publisher: '科学启蒙衔接',
      editionNote: '物质变化趣味启蒙',
      schoolAlignment: '南外集团科华学校'
    },
    biology: {
      publisher: '科学启蒙衔接',
      editionNote: '生命科学观察拓展',
      schoolAlignment: '南外集团科华学校'
    }
  },
  middle: {
    chinese: {
      publisher: '部编统编人教版',
      editionNote: '义务教育教科书（七至九年级 + 思辨阅读拔高）',
      schoolAlignment: '南外集团初中同步体系'
    },
    math: {
      publisher: '北师大版 + 压轴竞赛思维',
      editionNote: '北京师范大学出版社（七至九年级 + 几何/代数压轴模型）',
      schoolAlignment: '南外集团初中同步体系'
    },
    english: {
      publisher: '沪教牛津版（深圳专版）',
      editionNote: '上海教育出版社牛津深圳版 + 外刊精读拓展',
      schoolAlignment: '南外集团外语优势课程'
    },
    morality: {
      publisher: '部编统编人教版',
      editionNote: '初中道德与法治延伸',
      schoolAlignment: '南外集团初中同步体系'
    },
    science: {
      publisher: '物理/化学/生物分科深化',
      editionNote: '初中理科分科探究',
      schoolAlignment: '南外集团初中理科体系'
    },
    physics: {
      publisher: '人教版 + 力学电学压轴',
      editionNote: '人民教育出版社（初一先修 · 初二/初三同步与竞赛拔高）',
      schoolAlignment: '南外集团初中理科体系'
    },
    chemistry: {
      publisher: '人教版 + 推断实验进阶',
      editionNote: '人民教育出版社（初一/初二先修 · 初三中考工艺推断）',
      schoolAlignment: '南外集团初中理科体系'
    },
    biology: {
      publisher: '人教版 + 实验探究进阶',
      editionNote: '人民教育出版社（七/八年级同步 · 初三遗传与实验拓展）',
      schoolAlignment: '南外集团初中理科体系'
    }
  },
  high: {
    chinese: {
      publisher: '统编人教版',
      editionNote: '普通高中教科书（必修/选择性必修 + 新高考思辨拔高）',
      schoolAlignment: '深圳中学高中教学体系'
    },
    math: {
      publisher: '人教A版 + 强基压轴思维',
      editionNote: '普通高中教科书 + 深中导数/圆锥曲线/组合拔高专题',
      schoolAlignment: '深圳中学高中教学体系'
    },
    english: {
      publisher: '外研版新标准',
      editionNote: '外语教学与研究出版社 + 深中读后续写/外刊精读拓展',
      schoolAlignment: '深圳中学高中教学体系'
    },
    morality: {
      publisher: '统编高中思想政治',
      editionNote: '高中思政延伸',
      schoolAlignment: '深圳中学高中教学体系'
    },
    science: {
      publisher: '物理/化学/生物分科深化',
      editionNote: '高中理科拔尖体系',
      schoolAlignment: '深圳中学高中教学体系'
    },
    physics: {
      publisher: '人教版 + 物理竞赛思维',
      editionNote: '普通高中教科书 + 深中复合场/动量能量压轴拔高',
      schoolAlignment: '深圳中学高中教学体系'
    },
    chemistry: {
      publisher: '人教版 + 机理推断进阶',
      editionNote: '普通高中教科书 + 深中反应原理/晶胞与有机合成进阶',
      schoolAlignment: '深圳中学高中教学体系'
    },
    biology: {
      publisher: '人教版 + 现代生物前沿',
      editionNote: '普通高中教科书 + 深中实验设计/基因工程进阶',
      schoolAlignment: '深圳中学高中教学体系'
    }
  }
};

export const LOOP_STEPS = [
  { step: 1 as const, name: '摸底', fullName: 'AI 摸底诊断', desc: '快速定位薄弱点' },
  { step: 2 as const, name: '教学', fullName: '名师微课精讲', desc: '分步拆解核心模型' },
  { step: 3 as const, name: '复习', fullName: '闪电闪卡过关', desc: '高频口诀斩考点' },
  { step: 4 as const, name: '测验', fullName: '实战闯关测验', desc: '阶梯题组检验掌握' },
  { step: 5 as const, name: '纠正', fullName: '错因靶向纠正', desc: '同类变式举一反三' },
  { step: 6 as const, name: '再测', fullName: '终极通关验收', desc: '达标点亮星耀徽章' }
];
