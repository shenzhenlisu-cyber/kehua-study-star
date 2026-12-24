import type { TopSchoolResource } from '../types/learning';

export const TOP_30_PRIMARY_SCHOOLS: TopSchoolResource[] = [
  {
    rank: 1,
    id: 'bj-rdfx',
    schoolName: '中国人民大学附属小学',
    city: '北京 · 海淀',
    region: '北京',
    specialty: '数学奥数',
    highlightBadge: '海淀顶尖思维强校',
    packTitle: '《七彩思维 · 小学高段数论与行程母题精粹》',
    summary: '聚焦海淀拔尖学生的“一题多解 + 逆向画图”训练法，打通质因数分解、同余规律与行程多次相遇模型。',
    coreMethods: [
      '数论破题三件套：短除分解质因数 + 尾数周期 + 余数可加可乘性',
      '行程画图标准：标注出发时刻、速度箭头与相遇点比例，拒绝凭空列式',
      '每周 2 道“讲给家长听”说题训练，把思路彻底讲透'
    ],
    sampleChallenge: {
      title: '人大附小经典思维题',
      question: '三个连续自然数的乘积是 210，这三个数分别是多少？',
      insight: '把 210 分解质因数：210 = 2 × 3 × 5 × 7 = 5 × (2×3) × 7 = 5 × 6 × 7！利用分解质因数一秒锁定 5、6、7。'
    },
    dailyHabit: '每日 10 分钟口算提速 + 1 道奥数母题说题复盘',
    recommendedSubject: 'math'
  },
  {
    rank: 2,
    id: 'bj-zgc1',
    schoolName: '北京市海淀区中关村第一小学',
    city: '北京 · 海淀',
    region: '北京',
    specialty: '科学科创',
    highlightBadge: '科创与数学双强',
    packTitle: '《葵园 STEM · 控制变量实验设计与计算思维》',
    summary: '依托中关村科研资源，强调像科学家一样“提出假设 → 控制变量 → 收集证据 → 得出结论”。',
    coreMethods: [
      '科学实验设计四要素：自变量、因变量、控制变量、重复测量',
      '数学建模：把生活问题（电梯调度、路线最优）抽象为逻辑树或表格',
      '信息科技与科学融合：用流程图拆解复杂多步骤任务'
    ],
    sampleChallenge: {
      title: '中关村一小科创探究题',
      question: '如何设计严谨对比实验，验证“降落伞伞面面积越大，下落速度越慢”？',
      insight: '唯一改变伞面面积（如 100cm² vs 400cm²），严格锁死伞绳长度、重物质量、伞面材质与释放高度，重复测 3 次取平均值！'
    },
    dailyHabit: '每天记录 1 个生活科学“为什么”并写下你的猜想与验证方案',
    recommendedSubject: 'science'
  },
  {
    rank: 3,
    id: 'bj-shijia',
    schoolName: '北京市东城区史家胡同小学',
    city: '北京 · 东城',
    region: '北京',
    specialty: '大语文阅读',
    highlightBadge: '百年大语文标杆',
    packTitle: '《史家大语文 · 整本书批注阅读与文言启蒙手册》',
    summary: '传承“和谐教育”理念，用“眉批+段评+思维导图”培养深度读写力与古典文学底蕴。',
    coreMethods: [
      '精读三色批注法：黑笔划主干、蓝笔赏修辞、红笔写感悟与追问',
      '古诗文主题联读：按“思乡、边塞、送别、咏物”建立意象词典',
      '作文升格：把平铺直叙的“概括句”拆解为“五感细节镜头”'
    ],
    sampleChallenge: {
      title: '史家小学读写升格例练',
      question: '把“考试发卷前我很紧张”改写成不出现“紧张”二字的细节描写。',
      insight: '示范：“教室里静得只听见秒针嘀嗒作响，我的手心沁出细汗，手指无意识地把铅笔转了一圈又一圈，心脏像小鼓般咚咚直跳。”'
    },
    dailyHabit: '睡前 25 分钟整本书精读 + 摘抄 1 句精彩细节并仿写',
    recommendedSubject: 'chinese'
  },
  {
    rank: 4,
    id: 'bj-sy2',
    schoolName: '北京第二实验小学',
    city: '北京 · 西城',
    region: '北京',
    specialty: '综合拔尖',
    highlightBadge: '西城百年名校',
    packTitle: '《以爱育爱 · 高效自主学习与双语思辨讲义》',
    summary: '注重习惯养成与学科底层逻辑打通，强调“预习带着问题进课堂，复盘合上书本画脑图”。',
    coreMethods: [
      '费曼复盘法：学完一单元后合上书，白纸默画核心知识树',
      '错题归因四象限：概念不清 / 审题遗漏 / 计算粗心 / 模型未熟',
      '公共表达与道法思辨：围绕校园议题开展 3 分钟正反方微辩论'
    ],
    sampleChallenge: {
      title: '北京实验二小思辨微题',
      question: '如果班级春游有两个高票方案，如何在照顾多数的同时兼顾少数同学的合理诉求？',
      insight: '坚持公开透明民主表决（少数服从多数），同时可吸纳少数方案中的亮点（如增设科普打卡环节）实现共赢！'
    },
    dailyHabit: '每天用 5 分钟合书回忆当日核心知识点，画 1 张迷你导图',
    recommendedSubject: 'morality'
  },
  {
    rank: 5,
    id: 'bj-qhf',
    schoolName: '清华大学附属小学',
    city: '北京 · 海淀',
    region: '北京',
    specialty: '大语文阅读',
    highlightBadge: '成志教育典范',
    packTitle: '《清华附小“1+X 课程” · 主题群文阅读与古诗精解》',
    summary: '由“1 篇精读课文 + X 篇拓展美文”构成读写联动体系，全面提升语文迁移力与思辨力。',
    coreMethods: [
      '单元统整法：抓每单元扉页“语文要素”，统领课文与习作训练',
      '经典名著整本导读：用人物关系图+情节波形图读透《西游记》《水浒传》',
      '文言文断句“找动词、看虚词（之乎者也矣焉）”双步法'
    ],
    sampleChallenge: {
      title: '清华附小群文对比阅读题',
      question: '同样写梅花，陆游“零落成泥碾作尘，只有香如故”与王安石“遥知不是雪，为有暗香来”情感侧重有何不同？',
      insight: '王安石侧重赞美梅花高洁清雅之姿；陆游借梅花遭受摧残仍守清香，抒发历经坎坷矢志不渝的孤傲风骨！'
    },
    dailyHabit: '每周完成 1 组“1篇课内 + 2篇同类课外”对比精读笔记',
    recommendedSubject: 'chinese'
  },
  {
    rank: 6,
    id: 'bj-bdf',
    schoolName: '北京大学附属小学',
    city: '北京 · 海淀',
    region: '北京',
    specialty: '综合拔尖',
    highlightBadge: '未名湖畔人文名校',
    packTitle: '《北大附小跨学科探究 · 逻辑推理与人文素养集》',
    summary: '倡导“快乐学习、自主探索”，将语文表达、数学逻辑与科学实验打通为项目式学习。',
    coreMethods: [
      '逻辑推理排除法：遇到复杂真假话/对应匹配问题立刻画二维“✓ / ✕”表',
      '深度提问法：阅读时多问“作者为何这样写？换成另一种写法会怎样？”',
      '自律清单：把大任务拆成 15 分钟专注番茄钟，完成即打钩激励'
    ],
    sampleChallenge: {
      title: '北大附小逻辑推理母题',
      question: '甲乙丙三人中只有一人说真话。甲说“乙在说谎”，乙说“丙在说谎”，丙说“甲乙都在说谎”，谁说真话？',
      insight: '假设法逐一验证：若乙说真话，则丙说谎（符合）、甲说“乙说谎”也为假（符合）→ 唯一解：乙说真话！'
    },
    dailyHabit: '每日 2 个 20 分钟沉浸番茄钟，中途零分心',
    recommendedSubject: 'math'
  },
  {
    rank: 7,
    id: 'sh-mingzhu',
    schoolName: '上海市浦东新区明珠小学',
    city: '上海 · 浦东',
    region: '上海',
    specialty: '数学奥数',
    highlightBadge: '魔都数学第一牛校',
    packTitle: '《明珠数学 · 五大几何模型与巧算速算秘籍》',
    summary: '以极致的数学思维训练闻名全国，独创“图形转化+比例份数+构造反例”高段数学突破体系。',
    coreMethods: [
      '分数/小数巧算：凑整、提取公因数、裂项相消 1/[n(n+1)] = 1/n - 1/(n+1)',
      '几何五大模型串讲：等高、一半、鸟头、蝴蝶、沙漏/金字塔模型',
      '每做完 1 道压轴题必问：这道题的“题眼/突破口”藏在哪两个字里？'
    ],
    sampleChallenge: {
      title: '明珠小学奥数裂项经典题',
      question: '巧算：1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(9×10) = ？',
      insight: '逐项裂项相消：(1 - 1/2) + (1/2 - 1/3) + … + (1/9 - 1/10) = 1 - 1/10 = 9/10！'
    },
    dailyHabit: '每日 5 道巧算热身 + 1 道几何等积变形图解',
    recommendedSubject: 'math'
  },
  {
    rank: 8,
    id: 'sh-swfx',
    schoolName: '上海外国语大学附属外国语小学',
    city: '上海 · 虹口',
    region: '上海',
    specialty: '外语特色',
    highlightBadge: '全国外语小学顶流',
    packTitle: '《上外附小 · 英语分级精读、自然拼读与语法架构》',
    summary: '主打“原版阅读 + 听说沉浸 + 精准时态语法”，助力五六年级轻松跨越 KET/PET 门槛。',
    coreMethods: [
      '自然拼读+词根词缀双轨记词：一词带出一族（act → active / action / activity）',
      '“听读模仿影子跟读法”：每天 10 分钟跟读原声段落练地道语调',
      '语法可视化时间轴：把四大核心时态画在同一条时间线上瞬间区分'
    ],
    sampleChallenge: {
      title: '上外附小英语高阶改错题',
      question: '找出并改正句中两处错误：“Look! Tom with his friends are play football on the grass.”',
      insight: '①主语是 Tom（with his friends 是伴随状语不影响主谓一致），用 is；②Look! 提示现在进行时，play 改 playing → is playing！'
    },
    dailyHabit: '每天 15 分钟英文原版朗读 + 5 个高频短语造句',
    recommendedSubject: 'english'
  },
  {
    rank: 9,
    id: 'sh-sdhy',
    schoolName: '上海市民办盛大花园小学',
    city: '上海 · 徐汇',
    region: '上海',
    specialty: '数学奥数',
    highlightBadge: '上海民办四校头名',
    packTitle: '《盛大拔尖训练 · 应用题份数法与组合最值专题》',
    summary: '擅长将复杂应用题转化为清晰的“份数思想”和“不变量思想”，兼顾超高计算准确度。',
    coreMethods: [
      '不变量抓手：年龄问题抓“年龄差不变”，和倍/比例互转抓“总量或单量不变”',
      '极值构造：数字谜与最值题从最高位或极端边界切入',
      '限时草稿规范：草稿纸分格编号，方便一分钟精准复查'
    ],
    sampleChallenge: {
      title: '盛大花园小学不变量母题',
      question: '今年爸爸 38 岁，女儿 10 岁，几年前爸爸的年龄正好是女儿的 5 倍？',
      insight: '抓年龄差永不变：38 - 10 = 28 岁！当爸爸是女儿 5 倍时，差占 4 份，女儿当时 28 ÷ 4 = 7 岁，即 10 - 7 = 3 年前！'
    },
    dailyHabit: '规范使用分区草稿本，每算完大题必用逆运算验算',
    recommendedSubject: 'math'
  },
  {
    rank: 10,
    id: 'sh-fushan',
    schoolName: '上海市福山外国语小学',
    city: '上海 · 浦东',
    region: '上海',
    specialty: '外语特色',
    highlightBadge: '公办外语航母名校',
    packTitle: '《福山双语 · 情景交际写作与阅读同义替换集》',
    summary: '注重真实语境应用与跨文化阅读，培养流利表达与高准确度书面语法能力。',
    coreMethods: [
      '作文“汉堡包”结构：主题句（开篇点题）+ 2~3 个细节句（连接词 First/Besides/Finally）+ 总结升华句',
      '完形填空上下文复现法：重点圈画代词指代与转折因果词（but / because / so）',
      '整理“高频介词搭配口袋本”（be good at / afraid of / interested in / far from）'
    ],
    sampleChallenge: {
      title: '福山外语写作升格挑战',
      question: '把简单句 “I like science. It is fun.” 升级为五六年级高分复合句。',
      insight: '升级版：“Science is my favourite subject because doing hands-on experiments helps me discover how the world works.”'
    },
    dailyHabit: '每天背诵并默写 2 个万能英语写作亮眼句型',
    recommendedSubject: 'english'
  },
  {
    rank: 11,
    id: 'sz-nanwai-kehua',
    schoolName: '深圳市南山外国语学校（集团）科华学校',
    city: '深圳 · 南山',
    region: '广深',
    specialty: '外语特色',
    highlightBadge: '嘉英母校 · 科创外语双翼',
    packTitle: '《南外科华专属 · “像树一样成长”外语优势与北师大数理精研》',
    summary: '立足南山高新科技腹地，融汇沪教牛津深圳版外语深度学习、北师大数学思维拔高与科创实践素养！',
    coreMethods: [
      '外语“一体两翼”：牛津同步精讲 + 英文原版分级泛读 + 语音跟读输出',
      '北师大数学深耕：吃透教材“情境探究→模型抽象→奥数拓展”三阶跃迁',
      '对接南外初中与深圳中学：提前建立错题复盘与自主闭环学习习惯'
    ],
    sampleChallenge: {
      title: '南外科华双语数理微挑战',
      question: 'In a class of 40 students, 28 like Math and 25 like English. At least how many students like both subjects?',
      insight: '容斥原理最值：28 + 25 - 40 = 13！至少有 13 名同学两科都喜欢（双语读题+奥数容斥一箭双雕）。'
    },
    dailyHabit: '每日在「科华·智学星」完成 1 个知识点六步闭环通关',
    recommendedSubject: 'english'
  },
  {
    rank: 12,
    id: 'sz-shiyan',
    schoolName: '深圳实验学校小学部',
    city: '深圳 · 福田',
    region: '广深',
    specialty: '综合拔尖',
    highlightBadge: '深圳四大名校领航小学',
    packTitle: '《深圳实验 · 健全人格与小升初全科思维贯通集》',
    summary: '深圳市顶尖名校标杆，注重语文深度思辨、数学严谨推导与跨学科综合素养，直指深圳四大名校初中与高中。',
    coreMethods: [
      '语文阅读“文本细读法”：不脱离原文空谈，每条结论必引原文词句佐证',
      '数学严谨规范：解方程、几何证明与单位换算步步写清依据',
      '自主阅读广度：兼顾人文历史、科普经典与逻辑思维读物'
    ],
    sampleChallenge: {
      title: '深圳实验综合素养题',
      question: '一个长方形周长 24 厘米，长和宽都是质数，它的最大面积是多少平方厘米？',
      insight: '长+宽 = 12，拆成两个质数之和有 5+7=12，故面积 = 5 × 7 = 35 cm²（数论质数 + 几何综合！）。'
    },
    dailyHabit: '每周整理 1 页“跨单元知识关联思维图”',
    recommendedSubject: 'math'
  },
  {
    rank: 13,
    id: 'sz-liyuan',
    schoolName: '深圳市福田区荔园小学',
    city: '深圳 · 福田',
    region: '广深',
    specialty: '数学奥数',
    highlightBadge: '深圳老牌学霸摇篮',
    packTitle: '《荔园提优 · 深圳北师大版计算准确率与压轴专题》',
    summary: '深圳家长公认的学术扎实标杆，强调用“零失误计算 + 典型母题变式”筑牢小升初绝对优势。',
    coreMethods: [
      '计算零失误铁律：小数点对齐检查、分数约分至最简、逆运算回头验',
      '母题一题三变：改条件、改问题、逆向设问，彻底告别背题',
      '语文默写“易错字红笔放大本”：专克形近字与古诗通假字'
    ],
    sampleChallenge: {
      title: '荔园小学压轴思维题',
      question: '把一根木头锯成 4 段需要 12 分钟，照这样计算，锯成 8 段需要多少分钟？',
      insight: '植树/锯木模型看“刀数”：锯成 4 段需 3 刀（每刀 4 分钟），锯成 8 段需 7 刀 → 7 × 4 = 28 分钟（绝不是 24 分钟！）。'
    },
    dailyHabit: '每周清零智能错题本中所有待巩固红灯题',
    recommendedSubject: 'math'
  },
  {
    rank: 14,
    id: 'sz-baihua',
    schoolName: '深圳市福田区百花小学',
    city: '深圳 · 福田',
    region: '广深',
    specialty: '大语文阅读',
    highlightBadge: '深圳阅读写作强校',
    packTitle: '《百花书香 · 非连续性文本与考场高分作文范式》',
    summary: '以深厚的阅读积淀和鲜活的写作指导著称，紧扣深圳南山/福田小升初阅读命题风向。',
    coreMethods: [
      '审题“三圈法”：圈题眼、圈字数/范围要求、圈情感基调',
      '说明文与非连续性文本对比：精准锁定限制词（大约、主要、目前）',
      '五感写景法：视觉色彩 + 听觉声响 + 嗅觉气息 + 触觉微风 + 内心波澜'
    ],
    sampleChallenge: {
      title: '百花小学高分作文构思题',
      question: '写《一件令我佩服的事》，如何避免写成平淡的好人好事流水账？',
      insight: '设置“一波三折”：先写自己最初的误解或不以为然 → 再用细节特写转折瞬间 → 最后写内心触动与自我改变！'
    },
    dailyHabit: '每天朗读 1 段优秀散文，积累 3 个精准动词与成语',
    recommendedSubject: 'chinese'
  },
  {
    rank: 15,
    id: 'gz-hsfx',
    schoolName: '华南师范大学附属小学',
    city: '广州 · 天河',
    region: '广深',
    specialty: '综合拔尖',
    highlightBadge: '广东基础教育旗舰',
    packTitle: '《华附小学 · 岭南拔尖思维与科学探究精选集》',
    summary: '华南地区小学教育标杆，强调学科思维深度、科学实证精神与高阶自主管理能力。',
    coreMethods: [
      '数学“数形结合”：用面积图解乘法分配律、用线段图解分数应用题',
      '科学探究“证据链”：不凭直觉猜答案，必须指出支持结论的实验现象',
      '粤港澳大湾区跨学科视野：结合地理生态与科技新闻思考生活问题'
    ],
    sampleChallenge: {
      title: '华师附小科学推理题',
      question: '冬天从室外走进温暖的教室，眼镜片上迅速起了一层白雾，这是什么物态变化？白雾在镜片内侧还是外侧？',
      insight: '室内温暖水蒸气遇冷镜片发生液化形成小水珠；水蒸气来自教室空气，因此镜片内外两侧都会起雾！'
    },
    dailyHabit: '每次做题先在题干圈出关键限定词（如“不正确”“至少”“无盖”）',
    recommendedSubject: 'science'
  },
  {
    rank: 16,
    id: 'gz-dfdl',
    schoolName: '广州市越秀区东风东路小学',
    city: '广州 · 越秀',
    region: '广深',
    specialty: '科学科创',
    highlightBadge: '广州科创领军名校',
    packTitle: '《东风东 · 智慧创客与小学数学逻辑通关册》',
    summary: '全国智慧教育与创客教育示范名校，擅长把编程逻辑、机械原理与数学建模融合教学。',
    coreMethods: [
      '拆解思维：把复杂大问题切分成 3 个可独立验证的小步骤',
      '简单机械分析法：找准支点、判断动力臂与阻力臂长短',
      '用表格穷举法解决周期问题与方案最优化问题'
    ],
    sampleChallenge: {
      title: '东风东科创数学融合题',
      question: '智能机器人在网格上按“东、南、西、北”顺序循环前进，第 1 步走 1 格、第 2 步走 2 格……第 26 步向哪个方向走？',
      insight: '周期为 4（东南西北）：26 ÷ 4 = 6 余 2，余 2 对应周期第 2 个方向——向南！'
    },
    dailyHabit: '遇到规律题先写出前 5 项，寻找周期或相邻差值',
    recommendedSubject: 'science'
  },
  {
    rank: 17,
    id: 'hz-xuejun',
    schoolName: '杭州市学军小学',
    city: '杭州 · 西湖',
    region: '华东',
    specialty: '数学奥数',
    highlightBadge: '浙江顶级名校',
    packTitle: '《学军小学 · “童心童趣”数学深度思考 36 讲》',
    summary: '以培养后劲十足的理科思维闻名，重视概念本质理解与逆向思维、分类讨论意识。',
    coreMethods: [
      '分类讨论不重不漏：几何未明腰底/斜边、数字奇偶性必须分类列出',
      '反例意识：判断数学概念对错时，第一时间拿 0、1、2、小数试反例！',
      '错题“三天重做制”：今天订正不算会，三天后遮住答案独立做对才算真过关'
    ],
    sampleChallenge: {
      title: '学军小学概念反例挑战',
      question: '判断对错：“一个数除以一个小数，商一定比原来的数大。”',
      insight: '错！举反例：①原数是 0（0 ÷ 0.5 = 0，相等）；②除数是大于 1 的小数（6 ÷ 1.5 = 4 < 6）！'
    },
    dailyHabit: '判断题养成“找反例（0、1、大于1小数）”的本能习惯',
    recommendedSubject: 'math'
  },
  {
    rank: 18,
    id: 'hz-chongwen',
    schoolName: '杭州市崇文实验学校',
    city: '杭州 · 上城',
    region: '华东',
    specialty: '大语文阅读',
    highlightBadge: '新班级教育典范',
    packTitle: '《崇文小班化 · 深度阅读表达与思辨写作指南》',
    summary: '以精致阅读与口语表达见长，注重培养孩子独立观点输出与文章结构布局能力。',
    coreMethods: [
      '记叙文黄金结构：凤头（情景入题）+ 猪肚（细节波折）+ 豹尾（余韵点题）',
      '读后感“引—议—联—结”四段法，拒绝复述原作凑字数',
      '每日 3 分钟口头演讲，把心里想的变成条理分明的“第一、第二、第三”'
    ],
    sampleChallenge: {
      title: '崇文实验读后感提炼题',
      question: '写《落花生》读后感时，如何做到不沦为抄写课文故事？',
      insight: '用 10% 篇幅简要引出“花生默默奉献”，用 70% 篇幅联系身边普通劳动者（保洁阿姨、科研人员）与自身学习态度展开议论！'
    },
    dailyHabit: '用“一二三”结构向家人分享每天印象最深的一件事',
    recommendedSubject: 'chinese'
  },
  {
    rank: 19,
    id: 'nj-lixue',
    schoolName: '南京市力学小学',
    city: '南京 · 鼓楼',
    region: '华东',
    specialty: '综合拔尖',
    highlightBadge: '金陵第一名小',
    packTitle: '《力学小学 · “研究性学习”高阶笔记与数语精练》',
    summary: '以“研究性学习”闻名全国，鼓励孩子像小研究员一样整理专题笔记、总结解题通法。',
    coreMethods: [
      '康奈尔儿童版笔记：左栏写核心概念与公式，右栏写典型例题，底栏写一句话总结',
      '数学“多题归一”：把看似不同的租船、得分、硬币题归到同一“鸡兔同笼模型”',
      '语文古诗词“知人论世”：结合作者生平读懂诗句背后的筋骨'
    ],
    sampleChallenge: {
      title: '力学小学多题归一练习',
      question: '为什么“100 个和尚分 100 个馒头（大和尚每人 3 个，小和尚 3 人 1 个）”能用分组法秒杀？',
      insight: '把 1 个大和尚 + 3 个小和尚打包成 1 组（4 人正好分 4 个馒头！）→ 100÷4 = 25 组 → 大和尚 25 人，小和尚 75 人！'
    },
    dailyHabit: '每周把同类型 3 道题归纳成 1 条“通法模型卡片”',
    recommendedSubject: 'math'
  },
  {
    rank: 20,
    id: 'nj-lasalu',
    schoolName: '南京市拉萨路小学',
    city: '南京 · 鼓楼',
    region: '华东',
    specialty: '大语文阅读',
    highlightBadge: '慧学教育名校',
    packTitle: '《拉小“慧学” · 现代文阅读答题公式与小古文进阶》',
    summary: '将严谨的答题逻辑融入灵动课堂，系统提炼高段阅读理解 12 大常考题型规范作答框架。',
    coreMethods: [
      '句子作用题“内容 + 结构”双轨检查（开头总领/中间过渡/结尾照应）',
      '人物形象概括：从事件提炼品质，避免只写“善良、好人”等空泛词',
      '小古文高频虚词“之、其、以、而”语境速判法'
    ],
    sampleChallenge: {
      title: '拉萨路小学阅读结构分析题',
      question: '文章中间一段写“他原本以为胜券在握，谁知风向突然变了”，在结构上起到什么作用？',
      insight: '承上启下（过渡作用），同时推动情节转折、制造悬念吸引读者！'
    },
    dailyHabit: '做阅读理解先看题干有几问、占几分，按分值分点作答',
    recommendedSubject: 'chinese'
  },
  {
    rank: 21,
    id: 'nj-langya',
    schoolName: '南京市琅琊路小学',
    city: '南京 · 鼓楼',
    region: '华东',
    specialty: '综合拔尖',
    highlightBadge: '快乐小主人名校',
    packTitle: '《琅小“小主人” · 自主规划、道法素养与思维拓展》',
    summary: '践行“做学习的小主人”理念，把自主目标设定、时间管理与学科深度思考紧密结合。',
    coreMethods: [
      '学习三步自律：课前 5 分钟预习圈疑问 → 课中聚焦听难点 → 课后 10 分钟即时闭环测',
      '道德与法治情境分析：“明是非 + 找依据（宪法/校规）+ 提可行行动”',
      '英语听说读写每日微循环，保持语感不断线'
    ],
    sampleChallenge: {
      title: '琅琊路小学自主管理微问',
      question: '面对期中复习语数外三科任务繁重，如何科学排布一周复盘优先级？',
      insight: '先用“摸底测验”筛出红灯/黄灯薄弱单元，把 70% 精力投向薄弱点与错题变式，已绿灯单元快速闪卡复盘即可！'
    },
    dailyHabit: '每天放学先花 2 分钟写下当日 3 项核心任务清单',
    recommendedSubject: 'morality'
  },
  {
    rank: 22,
    id: 'cd-paotongshu',
    schoolName: '成都市泡桐树小学',
    city: '成都 · 青羊',
    region: '中西部',
    specialty: '大语文阅读',
    highlightBadge: '成都五朵金花之首',
    packTitle: '《泡小“大阅读” · 创意写作与巴蜀人文诗词精读》',
    summary: '以浓郁的人文创意氛围著称，通过戏剧改编、诗歌仿写与创意复述极大激发孩子的写作热情。',
    coreMethods: [
      '古诗画面改写法：把 28 字绝句扩写成包含时间、色彩、声音、心境的 200 字优美散文',
      '民间故事创意续写：保留人物核心性格，设计合乎情理的新奇转折',
      '用“比喻+拟人+通感”点亮写景段落'
    ],
    sampleChallenge: {
      title: '泡桐树小学诗画改写练笔',
      question: '如何把“明月松间照，清泉石上流”扩写得既静谧又有灵气？',
      insight: '抓“银辉倾泻在苍翠松针间”写静，抓“清冽泉水叮咚撞击青石、泛起碎银般涟漪”写动，动静相融！'
    },
    dailyHabit: '每周挑选 1 首经典古诗，试着用现代美文描绘其意境',
    recommendedSubject: 'chinese'
  },
  {
    rank: 23,
    id: 'cd-longjiang',
    schoolName: '成都市龙江路小学',
    city: '成都 · 武侯',
    region: '中西部',
    specialty: '综合拔尖',
    highlightBadge: '愉快教育名校',
    packTitle: '《龙小愉快高效学 · 趣味数学与科学实践宝典》',
    summary: '主张在兴趣与成就感中实现高效深度学习，擅长用生活游戏化模型化解抽象数学与科学概念。',
    coreMethods: [
      '生活几何眼：观察地板瓷砖密铺、桥梁三角形稳定性、井盖圆形原理',
      '估算能力训练：精算前先做量级估算，一眼拦截离谱计算错误',
      '错题升级打怪心态：每消灭一道错题就像点亮一颗新勋章'
    ],
    sampleChallenge: {
      title: '龙江路小学估算防错实战',
      question: '不用竖式精算，如何 2 秒判断“4.98 × 6.02 = 299.796”一定算错了？',
      insight: '估算 5 × 6 = 30，结果应在 30 附近，299.796 小数点多右移了一位，1 秒抓出错误！'
    },
    dailyHabit: '凡做小数乘除法，先口头估算量级再动笔精算',
    recommendedSubject: 'math'
  },
  {
    rank: 24,
    id: 'wh-yucai',
    schoolName: '武汉市育才小学',
    city: '武汉 · 江岸',
    region: '中西部',
    specialty: '数学奥数',
    highlightBadge: '华中奥数强校',
    packTitle: '《育才思维 · 小学高段数论整除与立体切割精讲》',
    summary: '华中地区数学拔尖传统名校，极其重视立体空间想象力与数论整除特征的深度训练。',
    coreMethods: [
      '整除特征拓展：看末两位判 4/25，看末三位判 8/125，看各位和判 3/9，看奇偶位差判 11！',
      '正方体表面涂色切割模型：三面涂色 8 个角、两面涂色 12(n-2)、一面涂色 6(n-2)²、无色 (n-2)³！',
      '三视图还原小正方体：在俯视图格子上标最大/最小层数'
    ],
    sampleChallenge: {
      title: '武汉育才小学立体涂色母题',
      question: '把一个表面涂满红漆的 4×4×4 大正方体切成 64 个小正方体，其中恰好“两面涂色”的有多少个？',
      insight: '两面涂色都在 12 条棱的中间位置，每条棱有 4 - 2 = 2 个，故共有 12 × 2 = 24 个！'
    },
    dailyHabit: '用魔方或积木亲手比划立体图形的展开图与三视图',
    recommendedSubject: 'math'
  },
  {
    rank: 25,
    id: 'cq-bashu',
    schoolName: '重庆市巴蜀小学校',
    city: '重庆 · 渝中',
    region: '中西部',
    specialty: '大语文阅读',
    highlightBadge: '西南基础教育名片',
    packTitle: '《巴蜀律动语文 · 深度思辨阅读与表达体系》',
    summary: '荣获国家级教学成果特等奖，注重学科融合与真实语境下的高阶思考、倾听与表达能力。',
    coreMethods: [
      '阅读“三层追问”：写了什么（信息提取）→ 怎么写的（手法赏析）→ 为何这样写（主旨情感）',
      '议论启蒙：表达观点时学会给出“观点 + 理由 + 具体事例”完整论证链',
      '跨学科笔记：用语文精确语言描述科学实验过程与数学思路'
    ],
    sampleChallenge: {
      title: '巴蜀小学观点表达微练',
      question: '如果围绕“小学生是否应该合理使用 AI 学习系统”发言，如何让观点更有说服力？',
      insight: '采用“辩证立场+论据”：肯定 AI 能精准定位薄弱点、提升效率，同时强调必须坚持独立思考、不抄答案，让工具服务成长！'
    },
    dailyHabit: '回答开放题坚持“观点 + 理由 + 例子”三步完整表述',
    recommendedSubject: 'chinese'
  },
  {
    rank: 26,
    id: 'cq-renmin',
    schoolName: '重庆市人民小学',
    city: '重庆 · 渝中',
    region: '中西部',
    specialty: '综合拔尖',
    highlightBadge: '红岩精神传承名校',
    packTitle: '《人民小学 · 家国情怀、法治素养与高效习惯手册》',
    summary: '底蕴深厚的全国百强名校，在德育思辨、传统文化浸润与全学科均衡拔尖上独树一帜。',
    coreMethods: [
      '家国主题深读：结合历史地图与人物生平理解《示儿》《七律·长征》',
      '法治思维启蒙：分清宪法根本法地位与日常法律规则边界',
      '每日睡前 3 分钟“收获复盘”：写下今日攻克的 1 个知识难点'
    ],
    sampleChallenge: {
      title: '重庆人民小学法治与历史联动题',
      question: '为什么说“受教育”既是小学生的权利，也是法律规定的义务？',
      insight: '国家保障我们享有接受义务教育的权利，同时个人成长关乎国家未来发展，因此完成规定年限义务教育也是公民基本义务！'
    },
    dailyHabit: '每周了解 1 条与青少年相关的生活法治小常识',
    recommendedSubject: 'morality'
  },
  {
    rank: 27,
    id: 'cs-shazitang',
    schoolName: '长沙市雨花区砂子塘小学',
    city: '长沙 · 雨花',
    region: '中西部',
    specialty: '数学奥数',
    highlightBadge: '湖湘名校标杆',
    packTitle: '《砂子塘 · 分数百分数应用与方程建模突破集》',
    summary: '湖南顶级小学名片，擅长把复杂文字应用题转化为简洁方程与量率对应图，直通四大名校初中。',
    coreMethods: [
      '列方程解应用题“三步神功”：找等量关系句 → 设较小量或单位“1”为 x → 检验是否符合题意',
      '分数应用题坚持先标“单位 1”，再画对应线段图',
      '错题本标注“卡壳第一步”，专门训练突破卡点'
    ],
    sampleChallenge: {
      title: '砂子塘小学方程建模母题',
      question: '甲仓存粮是乙仓的 3 倍，如果从甲仓运 20 吨到乙仓，两仓存粮正好相等，原来乙仓有多少吨？',
      insight: '移多补少关键：相差 20×2 = 40 吨！又甲比乙多 3-1 = 2 倍，故乙仓原有 40 ÷ 2 = 20 吨（列方程 3x - 20 = x + 20 同样秒解！）。'
    },
    dailyHabit: '遇到“移多补少”问题，先记口诀：相差量 = 移动量 × 2',
    recommendedSubject: 'math'
  },
  {
    rank: 28,
    id: 'xa-gaoxin1',
    schoolName: '西安高新第一小学',
    city: '西安 · 高新',
    region: '中西部',
    specialty: '科学科创',
    highlightBadge: '西北领军名校',
    packTitle: '《高新一小 · 思维导图记忆法与科学综合实验集》',
    summary: '西北基础教育航母，高度重视学科思维可视化与动手实验探究，兼顾极高的学科竞赛水准。',
    coreMethods: [
      '单元知识网：每科每单元用一张放射性思维导图串联概念、公式与易错点',
      '光学与电学实验画光路/电路简图，一眼看穿反射折射与电磁极性',
      '英语单词“场景主题记忆法”（校园、旅行、环保、科技分类成串）'
    ],
    sampleChallenge: {
      title: '西安高新一小科学光学拓展题',
      question: '站在平面镜前 2 米处观察自己在镜中的像，像离你本人有多远？若你向镜子走近 0.5 米，镜中像的大小如何变化？',
      insight: '平面镜成像等距等大：像在镜后 2 米，距人 2+2 = 4 米；走近后像的大小完全不变（只是视觉张角变大看起来显大）！'
    },
    dailyHabit: '学完每个科学单元，亲手画 1 张原理简图并标出关键箭头',
    recommendedSubject: 'science'
  },
  {
    rank: 29,
    id: 'sz-suzhou-sy',
    schoolName: '江苏省苏州实验小学',
    city: '苏州 · 姑苏',
    region: '华东',
    specialty: '大语文阅读',
    highlightBadge: '江南百年诗礼名校',
    packTitle: '《苏实小 · 江南诗词雅韵与现代文精读阶梯》',
    summary: '底蕴绵长的江南百年名校，注重汉字书写美感、古典诗词鉴赏与细腻雅致的语言表达。',
    coreMethods: [
      '炼字赏析法：抓住诗句中最传神的动词/形容词（如“绿”“闹”“照”“流”）品画面',
      '书写卷面提分：横平竖直、字距匀称，作文与解答题卷面立增好感',
      '每天 1 首古诗词“意象+情感+名句默写”三步闭环'
    ],
    sampleChallenge: {
      title: '苏州实验小学炼字赏析题',
      question: '张继《枫桥夜泊》“月落乌啼霜满天，江枫渔火对愁眠”中，“对”字妙在何处？',
      insight: '“对”字赋予江枫与渔火以陪伴之情，写孤舟游子整夜面对江畔枫树与点点渔火难以入眠，将羁旅孤寂渲染到极致！'
    },
    dailyHabit: '每天坚持 10 分钟规范练字与 1 首古诗情境背诵',
    recommendedSubject: 'chinese'
  },
  {
    rank: 30,
    id: 'tj-yueyangdao',
    schoolName: '天津市和平区岳阳道小学',
    city: '天津 · 和平',
    region: '北京',
    specialty: '外语特色',
    highlightBadge: '津门百年双语名校',
    packTitle: '《岳阳道 · 英语语法通关与跨学科综合素养集》',
    summary: '天津和平区顶尖名校，以扎实过硬的英语听说读写功底与严谨高效的课堂反馈著称。',
    coreMethods: [
      '英语听力“预读划词法”：放音前先圈选项中不同的时间、人物、动作关键词',
      '动词变形“三步检查链”：看时态 → 看主语单复数 → 看前面有无助动词/情态动词',
      '每错一道语法题，用正确结构自己仿造 2 个生活新句子'
    ],
    sampleChallenge: {
      title: '岳阳道小学英语语法三步查错',
      question: '为什么 “Does your sister likes playing the piano?” 错了？如何一眼防错？',
      insight: '助动词 Does 已经承担了三单变化，后面实义动词必须打回原形 like！口诀：do/does/did 是照妖镜，后面动词现原形。'
    },
    dailyHabit: '每写完一段英语，按“时态—三单—单复数—介词”四项速检',
    recommendedSubject: 'english'
  }
];
