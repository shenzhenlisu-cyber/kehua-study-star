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
  motto: '精准定位薄弱点 · 六步闭环逐个通关'
};

export const GRADES: GradeInfo[] = [
  {
    id: 'g5',
    name: '五年级',
    shortName: '五年级',
    stage: 'primary',
    stageLabel: '小学阶段',
    schoolSystem: '南外集团科华学校体系',
    tagline: '夯实思维与双语优势 · 当前主修年级',
    subjects: ['chinese', 'math', 'english']
  },
  {
    id: 'g6',
    name: '六年级',
    shortName: '六年级',
    stage: 'primary',
    stageLabel: '小学阶段',
    schoolSystem: '南外集团科华学校体系',
    tagline: '小升初核心素养全面贯通',
    subjects: ['chinese', 'math', 'english']
  },
  {
    id: 'g7',
    name: '初一（七年级）',
    shortName: '初一',
    stage: 'middle',
    stageLabel: '初中阶段',
    schoolSystem: '南外集团初中教材体系',
    tagline: '代数几何起步与理科科学启蒙',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g8',
    name: '初二（八年级）',
    shortName: '初二',
    stage: 'middle',
    stageLabel: '初中阶段',
    schoolSystem: '南外集团初中教材体系',
    tagline: '函数几何分水岭 · 物理生物发力期',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g9',
    name: '初三（九年级）',
    shortName: '初三',
    stage: 'middle',
    stageLabel: '初中阶段',
    schoolSystem: '南外集团初中教材体系',
    tagline: '深圳中考全科体系化冲刺',
    subjects: ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  },
  {
    id: 'g10',
    name: '高一',
    shortName: '高一',
    stage: 'high',
    stageLabel: '高中阶段',
    schoolSystem: '深圳中学高中教材体系',
    tagline: '深中必修模块精研 · 逻辑思维跃迁',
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
    tagline: '新高考一二轮闭环冲刺 · 精准提分',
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
      editionNote: '义务教育教科书（五/六年级上下册）',
      schoolAlignment: '南外集团科华学校同步教材'
    },
    math: {
      publisher: '北师大版',
      editionNote: '北京师范大学出版社（五/六年级上下册）',
      schoolAlignment: '南外集团科华学校同步教材'
    },
    english: {
      publisher: '沪教牛津版（深圳专版）',
      editionNote: '上海教育出版社 · 牛津英语深圳版',
      schoolAlignment: '南外集团科华学校外语特色强化'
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
      editionNote: '义务教育教科书（七至九年级）',
      schoolAlignment: '南外集团初中同步体系'
    },
    math: {
      publisher: '北师大版',
      editionNote: '北京师范大学出版社（七至九年级）',
      schoolAlignment: '南外集团初中同步体系'
    },
    english: {
      publisher: '沪教牛津版（深圳专版）',
      editionNote: '上海教育出版社 · 牛津深圳版',
      schoolAlignment: '南外集团外语优势课程'
    },
    physics: {
      publisher: '人教版',
      editionNote: '人民教育出版社（初一启蒙先修 · 初二/初三同步）',
      schoolAlignment: '南外集团初中理科体系'
    },
    chemistry: {
      publisher: '人教版',
      editionNote: '人民教育出版社（初一/初二先修 · 初三中考同步）',
      schoolAlignment: '南外集团初中理科体系'
    },
    biology: {
      publisher: '人教版',
      editionNote: '人民教育出版社（七/八年级同步 · 初三中考专题）',
      schoolAlignment: '南外集团初中理科体系'
    }
  },
  high: {
    chinese: {
      publisher: '统编人教版',
      editionNote: '普通高中教科书（必修上/下 · 选择性必修上/中/下）',
      schoolAlignment: '深圳中学高中教学体系'
    },
    math: {
      publisher: '人教A版',
      editionNote: '普通高中教科书（必修第一/二册 · 选择性必修一至三册）',
      schoolAlignment: '深圳中学高中教学体系'
    },
    english: {
      publisher: '外研版新标准',
      editionNote: '外语教学与研究出版社（必修1-3 · 选择性必修1-4）',
      schoolAlignment: '深圳中学高中教学体系'
    },
    physics: {
      publisher: '人教版',
      editionNote: '普通高中教科书（必修1-3 · 选择性必修1-3）',
      schoolAlignment: '深圳中学高中教学体系'
    },
    chemistry: {
      publisher: '人教版',
      editionNote: '普通高中教科书（必修1-2 · 选择性必修1-3）',
      schoolAlignment: '深圳中学高中教学体系'
    },
    biology: {
      publisher: '人教版',
      editionNote: '普通高中教科书（必修1-2 · 选择性必修1-3）',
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
