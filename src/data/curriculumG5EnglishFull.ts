import type { KnowledgeNode, NodeTier } from '../types/learning';

interface G5EnglishSpec {
  id: string;
  unitNumber: number;
  unitTitle: string;
  title: string;
  subtitle: string;
  textbookRef: string;
  tier?: NodeTier;
  tierLabel?: string;
  xpReward: number;
  keyPoints: string[];
  d1: [string, [string, string, string, string], number, string, string, string?];
  d2: [string, [string, string, string, string], number, string, string, string?];
  lessons: [
    [string, string, string[], string, string?],
    [string, string, string[], string, string?],
    [string, string, string[], string, string?],
    [string, string, string[], string, string?]
  ];
  cards: [string, string, string, string, string?][];
  q1: [string, [string, string, string, string], number, string, string, string, [string, string, string, string], number, string];
  q2: [string, [string, string, string, string], number, string, string, string, [string, string, string, string], number, string];
  q3: [string, [string, string, string, string], number, string, string, string, [string, string, string, string], number, string];
  r1: [string, [string, string, string, string], number, string, string];
  r2: [string, [string, string, string, string], number, string, string];
}

function buildG5EnglishNode(s: G5EnglishSpec): KnowledgeNode {
  const badges = s.tier === 'advanced'
    ? (['核心概念', '口诀与模型', '典例精析', '拓展思维'] as const)
    : (['核心概念', '口诀与模型', '典例精析', '易错警示'] as const);
  return {
    id: s.id,
    gradeId: 'g5',
    subjectId: 'english',
    unitNumber: s.unitNumber,
    unitTitle: s.unitTitle,
    title: s.title,
    subtitle: s.subtitle,
    textbookRef: s.textbookRef,
    tier: s.tier || 'sync',
    tierLabel: s.tierLabel,
    estimatedMinutes: 13,
    xpReward: s.xpReward,
    keyPoints: s.keyPoints,
    diagnosticQuestions: [
      { id: `${s.id}-d1`, difficulty: '基础', prompt: s.d1[0], options: s.d1[1], answerIndex: s.d1[2], errorTag: s.d1[3], explanation: s.d1[4], speechText: s.d1[5] },
      { id: `${s.id}-d2`, difficulty: '进阶', prompt: s.d2[0], options: s.d2[1], answerIndex: s.d2[2], errorTag: s.d2[3], explanation: s.d2[4], speechText: s.d2[5] }
    ],
    lessonCards: s.lessons.map((l, idx) => ({
      id: `${s.id}-l${idx + 1}`,
      badge: badges[idx],
      title: l[0],
      content: l[1],
      highlights: l[2],
      example: l[3],
      speechText: l[4],
      speechLang: 'en-US'
    })),
    flashcards: s.cards.map((c, idx) => ({
      id: `${s.id}-f${idx + 1}`,
      front: c[0],
      phoneticOrHint: c[1],
      back: c[2],
      mnemonic: c[3],
      speechText: c[4] || c[0],
      speechLang: 'en-US'
    })),
    quizQuestions: [
      {
        id: `${s.id}-q1`, difficulty: '基础', prompt: s.q1[0], options: s.q1[1], answerIndex: s.q1[2], errorTag: s.q1[3], explanation: s.q1[4],
        variant: { id: `${s.id}-q1-v`, prompt: s.q1[5], options: s.q1[6], answerIndex: s.q1[7], explanation: s.q1[8] }
      },
      {
        id: `${s.id}-q2`, difficulty: '进阶', prompt: s.q2[0], options: s.q2[1], answerIndex: s.q2[2], errorTag: s.q2[3], explanation: s.q2[4],
        variant: { id: `${s.id}-q2-v`, prompt: s.q2[5], options: s.q2[6], answerIndex: s.q2[7], explanation: s.q2[8] }
      },
      {
        id: `${s.id}-q3`, difficulty: '拓展', prompt: s.q3[0], options: s.q3[1], answerIndex: s.q3[2], errorTag: s.q3[3], explanation: s.q3[4],
        variant: { id: `${s.id}-q3-v`, prompt: s.q3[5], options: s.q3[6], answerIndex: s.q3[7], explanation: s.q3[8] }
      }
    ],
    retestQuestions: [
      { id: `${s.id}-r1`, difficulty: '基础', prompt: `【终极验收】${s.r1[0]}`, options: s.r1[1], answerIndex: s.r1[2], errorTag: s.r1[3], explanation: s.r1[4] },
      { id: `${s.id}-r2`, difficulty: '进阶', prompt: `【终极验收】${s.r2[0]}`, options: s.r2[1], answerIndex: s.r2[2], errorTag: s.r2[3], explanation: s.r2[4] }
    ]
  };
}

const G5_ENGLISH_SPECS: G5EnglishSpec[] = [
  // ==================== 新版教材五上同步 Unit 1 ~ Unit 8 ====================
  {
    id: 'g5-en-u1',
    unitNumber: 1,
    unitTitle: 'Unit 1 · What do we do at the weekend?',
    title: '周末计划 be going to、动名词 go doing 与语音 c/g',
    subtitle: '同步五上 Unit 1 导览：be going to 陈述句、can\'t wait to 与周末活动短语',
    textbookRef: '五年级上册同步教材 · Unit 1 单元目标导览',
    xpReward: 130,
    keyPoints: ['c 发 /k/ (can, catch, cold)；g 发 /g/ (go, jog, bag)', '主语 + be going to + 动词原形（打算做某事）', 'go jogging / go fishing / I can\'t wait to do'],
    d1: ['I am going to ______ fishing with my dad this weekend.', ['go', 'goes', 'going', 'went'], 0, 'be going to 后误接ing或三单', 'be going to 后面必须接动词原形：be going to go fishing！', 'I am going to go fishing this weekend.'],
    d2: ['I can\'t wait ______ more fish than my dad!', ['catch', 'catching', 'to catch', 'catches'], 2, 'can\'t wait to do 漏掉 to', '固定句型 I can\'t wait to + 动词原形（迫不及待想做某事），故填 to catch！', 'I can\'t wait to catch more fish than my dad!'],
    lessons: [
      ['重点语音 c /k/ 与 g /g/ + 必记单词', '掌握清辅音 /k/ 与浊辅音 /g/ 的准确发音与核心词表。', ['字母 c 发 /k/：can（可以）、catch（抓住）、cold（寒冷的）', '字母 g 发 /g/：go（走，去）、jog（慢跑）、bag（包）', '必记单词：busy（忙碌的）、early（早的）、weekend（周末）、plan（计划）、robot（机器人）、sock（袜子）、catch（抓住）、sweep（打扫）、any（任何）'], '例：We must get up early on Sunday morning and warm up.', 'can, catch, cold, go, jog, bag'],
      ['核心语法：be going to + 动词原形 & 动名词 go doing', '表达某人“打算/将要做某事”用一般将来时陈述句！', ['I am going to go fishing this weekend.', 'He/She is going to play basketball this weekend.', 'We are going to have a picnic this weekend.', '动名词搭配 go + V-ing：go jogging（去慢跑）、go fishing（去钓鱼）、go shopping、go swimming'], '口诀：be 随主语变（am/is/are），going to 后接原形！', 'He is going to play basketball this weekend.'],
      ['常考周末活动与家务短语全家桶', '这些高频短语是听力、填空和写“My weekend plan”作文的核心素材！', ['户外运动：go jogging, go fishing, have a picnic, play basketball, fly a kite, do tai chi, warm up', '家务劳动：do chores, clean my bedroom, wash the dishes, clean the windows, water the plants, do gardening, walk my dog', '兴趣拓展：read a story, draw a picture, make a robot, feel the soil, Teachers\' Day'], '例：In the morning, I do chores with my family.', 'do chores, wash the dishes, water the plants, have a picnic'],
      ['易错警示：can\'t wait to do 与 must / can 后接原形', '记住三大必会句型的动词形态，绝不丢分！', ['I can\'t wait to + 动词原形：I can\'t wait to catch more fish than my dad!', 'must + 动词原形：We must get up early and warm up.', 'can + 动词原形：We can fly a kite in the park.', '注意：jog 变 -ing 要双写 g → jogging！'], '对比：go jogging（动名词）vs be going to jog（不定式原形）！']
    ],
    cards: [
      ['go jogging / go fishing / do chores', 'Unit 1 高频短语', '去慢跑 / 去钓鱼 / 做家务（注意 jogging 双写 g）', 'go + V-ing 表示去做某项户外活动！', 'go jogging, go fishing, do chores'],
      ['I can\'t wait to + 动词原形', 'Unit 1 必会句型', '我迫不及待想做某事（例：I can\'t wait to catch more fish!）', 'wait to do 迫不及待，to 后面跟原形！', 'I can\'t wait to catch more fish!'],
      ['be going to + 动词原形', '一般将来时陈述句', '表示打算/将要做某事（be 动词按主语选用 am/is/are）', 'I 配 am，三单 is，复数 you 配 are！', 'We are going to have a picnic this weekend.'],
      ['wash the dishes / water the plants / feel the soil', '家务与园艺短语', '洗盘子 / 给植物浇水 / 感受土壤', 'do gardening 做园艺，water 当动词表示“浇水”！', 'wash the dishes, water the plants, feel the soil']
    ],
    q1: ['We ______ going to ______ a picnic in the park this Sunday.', ['is; have', 'are; have', 'are; having', 'am; to have'], 1, 'be going to 主谓一致与原形', '主语 We 用 are，going to 后接动词原形 have！', '【变式纠错】She is going to ______ her bedroom and ______ the dishes.', ['clean; wash', 'cleans; washes', 'cleaning; washing', 'clean; washing'], 0, 'is going to 后接并列动词原形 clean 和 wash。'],
    q2: ['选出画线字母 c 或 g 发音与 can (/k/) 相同的一项：', ['catch', 'jog', 'bag', 'go'], 0, '字母 c/g 发音辨析', 'can 和 catch 中的 c 都发清辅音 /k/；jog, bag, go 中的 g 发浊辅音 /g/。', '【变式纠错】My grandpa likes to ______ tai chi and ______ jogging in the morning.', ['do; go', 'make; go', 'play; do', 'do; play'], 0, '固定搭配：do tai chi（打太极）、go jogging（去慢跑）。'],
    q3: ['We must ______ early on Sunday morning and warm ______ before running.', ['get up; up', 'gets up; on', 'getting up; up', 'to get up; in'], 0, 'must 后接原形与 warm up', '情态动词 must 后接动词原形 get up；热身固定短语 warm up！', '【变式纠错】I can\'t wait ______ a robot with my friend on Teachers\' Day.', ['make', 'making', 'to make', 'makes'], 2, 'can\'t wait to do sth. 后接不定式 to make。'],
    r1: ['He is going to ______ his dog and ______ gardening this weekend.', ['walk; do', 'walks; does', 'walking; doing', 'walk; make'], 0, 'Unit 1 核心短语与将来时', 'is going to 后接原形：walk his dog（遛狗）、do gardening（做园艺）。'],
    r2: ['“我迫不及待想比爸爸抓更多的鱼！” 英文规范表达为：', ['I can\'t wait to catch more fish than my dad!', 'I can\'t wait catching more fish than my dad!', 'I wait not to catch more fish!', 'I can\'t wait to catches more fish!'], 0, 'can\'t wait to do 句型', 'can\'t wait to + 动词原形，more...than... 表示“比……更多”。']
  },
  {
    id: 'g5-en-u2',
    unitNumber: 2,
    unitTitle: 'Unit 2 · How do we stay healthy?',
    title: '健康习惯、一般将来时疑问句与语音 th (/θ/ /ð/)',
    subtitle: '同步五上 Unit 2 导览：What are you going to do?、提建议句型与健康短语',
    textbookRef: '五年级上册同步教材 · Unit 2 单元目标导览',
    xpReward: 130,
    keyPoints: ['th 发 /θ/ (healthy, think, thank) vs /ð/ (with, this, that)', 'What + be + 主语 + going to + 动词原形?', 'Don\'t..., or you may get ill. / You should...'],
    d1: ['— What ______ she going to do to stay healthy? — She ______ going to do more exercise.', ['is; is', 'are; is', 'does; is', 'will; is'], 0, '一般将来时疑问句结构', 'What + be(is) + 主语(she) + going to + 动词原形？答语 She is going to...！', 'What is she going to do? She is going to do more exercise.'],
    d2: ['Don\'t eat junk food too often, ______ you may get ill.', ['and', 'or', 'but', 'so'], 1, '祈使句 + or（否则）搭配', 'Don\'t..., or... 表示“不要……，否则/不然你会……”，填连词 or！', 'Don\'t eat unhealthy food too often, or you may get ill.'],
    lessons: [
      ['重点语音 th 双音辨析 + 必记单词', 'Unit 2 语音必考：th 在不同单词中发清辅音 /θ/ 或浊辅音 /ð/！', ['发 /θ/（咬舌吹气，声带不震动）：healthy（健康的）、think（认为）、thank（感谢）', '发 /ð/（咬舌震动声带）：with（和……一起）、this（这个）、that（那个）', '必记单词：strong（强壮的）、hard（难的）、ill（生病的）、poster（海报）、habit（习惯）、try（尝试）、lie（躺）、about（关于）、must（必须）、less（更少的）'], '区分法：手摸喉咙读 think（不震）和 this（震动）！', 'healthy, think, thank, with, this, that'],
      ['核心语法：一般将来时特殊疑问句', '把 be going to 陈述句里的 be 动词提到主语前，就成了疑问句！', ['— What are you going to do? — I am / We are going to eat healthy food.', '— What is he/she going to do? — He/She is going to do more exercise.', '询问日常习惯用 Do/Does：— Do you eat lots of fruit and vegetables? — No. I like fried chicken.'], '切记：问“打算做什么”用 What + be + 主语 + going to do?，千万别把 be 换成 do！', 'What are you going to do? We are going to eat healthy food.'],
      ['常考健康生活短语与建议句型', '背熟这些地道短语，轻松写好健康主题小作文！', ['好习惯：do exercise, eat healthy food, drink a lot of water, get enough sleep, ride a bike, stay healthy, healthy habits, make your body healthy', '坏习惯与警示：junk food（垃圾食品）、fried chicken（炸鸡）、go to bed late（晚睡）、play on the computer（玩电脑）、get ill（生病）', '高频搭配：be good for...（有益于）、need to do sth.（需要做）、lie on the grass（躺在草地上）、look after（照顾）、half an hour（半小时）'], '建议双句型：You should eat healthy food. / Don\'t eat unhealthy food too often, or you may get ill.', 'do exercise, get enough sleep, stay healthy, be good for'],
      ['易错警示：a glass of / half an hour / Me too.', '注意冠词与不可数名词搭配细节！', ['half an hour（半小时，hour 首音素为元音用 an！）', 'a glass of water / milk（一杯水/牛奶）', '“我也是”用于肯定附和：— I am going to ride a bike. — Me too.'], 'less 是 little 的比较级，表示“更少的”（eat less junk food 少吃垃圾食品）。']
    ],
    cards: [
      ['th 的两种发音 /θ/ vs /ð/', 'Unit 2 必考语音', '/θ/: healthy, think, thank；/ð/: with, this, that', '感谢健康想一想(/θ/)，这那一起震喉咙(/ð/)！', 'healthy, think, with, this'],
      ['be good for... / look after / get enough sleep', '健康短语组', '有益于…… / 照顾 / 保证充足的睡眠', 'Fruit is good for our health!', 'be good for, look after, get enough sleep'],
      ['Don\'t..., or you may get ill.', '祈使句警示模型', '不要……，不然你可能会生病（or 在此意为“否则，不然”）', '祈使句后跟 or，意为“否则就会……”！', 'Don\'t eat unhealthy food too often, or you may get ill.'],
      ['half an hour / need to do sth.', '高频易错搭配', '半小时（hour 前用 an！）；需要做某事（need to + 原形）', 'hour 不发 h 音，半小时必须用 an！', 'half an hour, need to do exercise']
    ],
    q1: ['选出画线字母组合 th 发音不同的一项：', ['healthy', 'think', 'thank', 'with'], 3, 'th 清浊发音辨析', 'healthy, think, thank 中的 th 发 /θ/；with 中的 th 发 /ð/！', '【变式纠错】选出与 this 中 th 发音相同的一项：', ['that', 'think', 'thank', 'healthy'], 0, 'this 与 that 中的 th 均发浊辅音 /ð/。'],
    q2: ['— ______ your brother going to do after school? — He is going to ride a bike for ______ hour.', ['What is; half a', 'What is; half an', 'What does; half an', 'What are; half an'], 1, '将来时疑问句与 half an hour', 'your brother 为三单配 What is；hour 首音素元音配 half an hour！', '【变式纠错】Doing exercise every day is good ______ our bodies and helps us ______ healthy.', ['at; stay', 'for; stay', 'to; staying', 'for; staying'], 1, 'be good for（有益于），help sb. do（后接原形 stay）。'],
    q3: ['You ______ go to bed late. You need ______ enough sleep every night.', ['should; get', 'shouldn\'t; to get', 'shouldn\'t; getting', 'must; getting'], 1, 'shouldn\'t 与 need to do', '不应该晚睡用 shouldn\'t；需要做某事用 need to get。', '【变式纠错】— I like eating lots of fruit and vegetables to make my body healthy. — ______!', ['Me too', 'I too', 'Me either', 'Too me'], 0, '肯定附和“我也是”地道表达为 Me too。'],
    r1: ['— What ______ you going to do this evening? — I am going to ______ a poster about healthy habits.', ['are; make', 'do; make', 'are; making', 'is; make'], 0, '将来时疑问与回答', '主语 you 用 are，be going to 后接动词原形 make。'],
    r2: ['Don\'t play on the computer for too long, ______ your eyes will feel tired.', ['or', 'and', 'because', 'so'], 0, 'or 表“否则”', '“不要玩电脑太久，否则眼睛会累”，用 or。']
  },
  {
    id: 'g5-en-u3',
    unitNumber: 3,
    unitTitle: 'Unit 3 · What do you know about different countries?',
    title: '世界国家地标、方位词 in the...of 与语音 ss /s/',
    subtitle: '同步五上 Unit 3 导览：东南西北方位表达、国家首都、地标美食与 like doing',
    textbookRef: '五年级上册同步教材 · Unit 3 单元目标导览',
    xpReward: 135,
    keyPoints: ['ss 发 /s/ (across, classroom, grass)', 'in the + north/south/east/west/northwest + of + 地点', '城市 is the capital of 国家 / be popular in / like doing'],
    d1: ['China is ______ the east ______ Asia, and Beijing is the ______ of China.', ['in; of; capital', 'on; of; capital', 'in; to; palace', 'at; of; museum'], 0, '方位词与首都句型搭配', '在某区域内部的某方向用 in the + 方位词 + of + 地点；the capital of China（中国的首都）。', 'China is in the east of Asia. Beijing is the capital of China.'],
    d2: ['Tourists like ______ the Great Wall, and fish and chips ______ popular in London.', ['visit; are', 'visiting; is', 'visiting; are', 'to visiting; is'], 1, 'like doing 与 fish and chips 作单数', 'like 后接 visiting；fish and chips（炸鱼薯条）作为一道整体名菜视为单数，配 is popular in！', 'Fish and chips is popular in London.'],
    lessons: [
      ['重点语音 ss /s/ + 方位词与核心词汇', '打牢世界地理英文表达基础！', ['字母组合 ss 发 /s/：across（穿过）、classroom（教室）、grass（草）', '方位词：north（北方）、south（南方）、east（东方）、west（西方）、northwest（西北）', '必记单词：capital（首都）、museum（博物馆）、palace（王宫/宫殿）、tourist（游客）、wine（葡萄酒）、visit（参观/拜访）、popular（受欢迎的）、across（穿过）'], '记忆法：新闻 NEWS 正是由 North, East, West, South 首字母组成！', 'north, south, east, west, northwest, capital, museum'],
      ['核心语法：方位表达与首都介绍句型', '精准描述国家和城市地理位置，写游记介绍必备！', ['地理位置：主语 + is + in the + 方位词 + of + 地点（China is in the east of Asia. / Beijing is in the north of China.）', '欧洲西北：in the northwest of Europe', '首都介绍：城市 + is the capital of + 国家（Beijing is the capital of China. / London is the capital of the UK.）'], '注意：方位词前面一定要加定冠词 the！', 'Beijing is in the north of China.'],
      ['世界名胜、中国城市与特色美食短语库', '把伦敦、巴黎、威尼斯、北京、哈尔滨、成都的地标短语一网打尽！', ['世界地标：the Eiffel Tower（埃菲尔铁塔）、the Louvre Museum（卢浮宫）、Big Ben（大本钟）、walk across Tower Bridge（走过塔桥）、the British Museum（大英博物馆）、fish and chips（炸鱼薯条）', '中国名片：visit the Great Wall（长城）、Beijing roast duck（北京烤鸭）、visit the Ice and Snow World（冰雪大世界）、Northeast Tiger Forest Park（东北虎林园）、the panda base（熊猫基地）、Sichuan Opera（川剧）、go to the teahouses（去茶馆）'], '高频动词短语：get around（四处走动）、by the sea（在海边）、on foot（步行）、go skiing in winter（冬天去滑雪）。', 'visit the Great Wall, the Eiffel Tower, the Louvre Museum, the panda base'],
      ['易错警示：fish and chips 配 is & There be 就近一致', '这两个坑五年级月考最爱考！', ['Fish and chips IS popular in London.（整道菜当单数看，用 is！）', 'There are many bridges in Venice.（可数复数 bridges 配 are！）', 'like(s) + 动词-ing：They like visiting the Great Wall too.'], '区分 across（从表面穿过，walk across Tower Bridge）与 through（从内部穿过）！']
    ],
    cards: [
      ['in the east of Asia / in the northwest of Europe', '方位介词句型', '在亚洲东部 / 在欧洲西北部（方位词前必加 the）', '范围之内用 in，方位词前必加 the！', 'in the east of Asia, in the northwest of Europe'],
      ['the Eiffel Tower / the Louvre Museum / Big Ben', '世界著名地标', '埃菲尔铁塔（巴黎）/ 卢浮宫（巴黎）/ 大本钟（伦敦）', '巴黎铁塔卢浮宫，伦敦大本钟塔桥！', 'the Eiffel Tower, the Louvre Museum, Big Ben'],
      ['Fish and chips is popular in London.', '必考主谓一致', '炸鱼薯条在伦敦很受欢迎（fish and chips 是一道菜，be 动词用 is！）', '一道经典美食当单数，配 is popular in！', 'Fish and chips is popular in London.'],
      ['walk across Tower Bridge / get around', '旅行高频短语', '步行穿过塔桥 / 四处走动游览', 'walk across 步行穿过表面！', 'walk across Tower Bridge, get around']
    ],
    q1: ['Shenzhen is ______ the south ______ China. Many tourists like ______ it.', ['in; of; visiting', 'on; of; visit', 'in; to; visiting', 'at; of; visits'], 0, '方位句型与 like doing', '深圳在中国南部内部用 in the south of；like 后接 visiting！', '【变式纠错】Paris is the ______ of France. You can visit ______ there.', ['capital; the Louvre Museum', 'palace; Big Ben', 'capital; the British Museum', 'museum; the Great Wall'], 0, '巴黎是法国首都，卢浮宫位于巴黎。'],
    q2: ['There ______ many old and new buildings in London, and you can walk ______ Tower Bridge.', ['is; along', 'are; across', 'is; across', 'are; through'], 1, 'There be 复数与 walk across', 'buildings 为复数配 There are；步行穿过塔桥用 walk across！', '【变式纠错】In Chengdu, tourists like going to the ______ and seeing cute pandas at the ______.', ['teahouses; panda base', 'wine; Ice and Snow World', 'palace; Big Ben', 'seaside; Louvre'], 0, '去茶馆（go to the teahouses）与熊猫基地（the panda base）是成都名片。'],
    q3: ['选出句子中语法完全正确的一项：', ['Beijing is in north of China.', 'Fish and chips is popular in London.', 'There is many bridges in Venice.', 'They like visit the Ice and Snow World.'], 1, 'Unit 3 综合语法排错', 'A 漏了 the；C 应为 There are；D 应为 like visiting；B 完全正确！', '【变式纠错】People in Harbin can ______ skiing in winter and see tigers at the Northeast Tiger Forest Park.', ['do', 'go', 'play', 'make'], 1, '冬天去滑雪固定搭配 go skiing in winter。'],
    r1: ['London is the ______ of the UK. It is in the ______ of Europe.', ['capital; northwest', 'palace; east', 'museum; south', 'tourist; west'], 0, '地理常识与方位词', '伦敦是英国首都，英国位于欧洲西北部（in the northwest of Europe）。'],
    r2: ['In Sichuan, we can join a Sichuan Opera club and learn Sichuan Opera. Which word has the same “ss” sound as “across”?', ['grass', 'is', 'has', 'visit'], 0, 'ss 发音 /s/ 辨析', 'across, classroom, grass 中的 ss 均发清辅音 /s/。']
  },
  {
    id: 'g5-en-u5',
    unitNumber: 5,
    unitTitle: 'Unit 5 · What are living things?',
    title: '生物与非生物对比、反身代词与连词及语音 w/wh',
    subtitle: '同步五上 Unit 5 导览：living/non-living、need(s)/can、by themselves 与连词用法',
    textbookRef: '五年级上册同步教材 · Unit 5 单元目标导览',
    xpReward: 135,
    keyPoints: ['w / wh 发 /w/ (water, wind, world / what, where, why)', 'living things grow & need air, food and water；否定并列用 or！', 'by themselves / by itself（独自地）与连词 and / but / or'],
    d1: ['A non-living thing ______ not grow, and it does not need air, food ______ water.', ['do; and', 'does; or', 'does; and', 'is; or'], 1, '三单否定 does 与否定并列用 or', '单数主语 A non-living thing 否定用 does not；在否定句中连接并列成分要用 or（不用 and！）！', 'A non-living thing does not need air, food or water.'],
    d2: ['Plants cannot move by ______. They make their food from sunlight, water and air.', ['itself', 'himself', 'themselves', 'them'], 2, '反身代词单复数一致', '主语 Plants 是复数，反身代词“独自地/靠它们自己”必须用复数 by themselves！', 'Plants cannot move by themselves.'],
    lessons: [
      ['重点语音 w / wh (/w/) + 核心单词', '将小学科学知识与地道英文无缝融合！', ['字母 w 发 /w/：water（水）、wind（风）、world（世界）', '字母组合 wh 发 /w/：what（什么）、where（哪里）、why（为什么）', '必记单词：grow（生长）、change（变化）、move（移动）、thing（东西）、air（空气）、living（有生命的）、non-living（无生命的）、important（重要的）'], '提示：who 中的 wh 发 /h/，是个特殊例外哦！', 'water, wind, world, what, where, why'],
      ['生物 vs 非生物核心对比句型', 'Unit 5 最核心考点：肯定句与否定句中 and 和 or 的切换！', ['生物（living things）：A living thing can grow and change. Living things need air, food and water.', '非生物（non-living things）：A non-living thing does not grow, but it can change. It does not need air, food OR water.', '问答：— What things are living things? — A tiger is a living thing. It grows and needs food and water.'], '口诀：肯定并列用 and，否定并列换成 or！', 'A living thing can grow and change.'],
      ['核心短语与反身代词 by itself / by themselves', '精准描述人、动物与植物的区别！', ['get sunlight（获取阳光）、get food and water（获取食物和水）、from different places（从不同地方）', 'by itself（单数独自地，如 A robot cannot grow by itself.） vs by themselves（复数独自地，如 Plants cannot move by themselves.）', 'look around（环顾）、grow fast（长得快）、take care of（照顾）、straw hat（草帽）、bamboo steamer（竹蒸笼）'], '例：All living and non-living things in our world are important. We should take care of them.', 'by themselves, get sunlight, take care of'],
      ['核心语法：三大连词 and / but / or 逻辑分工', '连词在句中不重读，但决定整句话的逻辑关系！', ['and（和，表并列顺承）：A living thing can grow and change.', 'but（但是，表转折对比）：A non-living thing does not grow, but it can change.', 'or（或者/也不，表选择或否定并列）：It does not need air, food or water.'], '三连词口诀：顺承 and，转折 but，选择否定用 or！']
    ],
    cards: [
      ['肯定并列 vs 否定并列（and / or）', 'Unit 5 语法必考坑', '肯定句用 and（need air, food and water）；否定句改用 or（do not need air, food or water）', '肯定 and，否定 or，并列连词别写错！', 'It does not need air, food or water.'],
      ['by itself vs by themselves', '反身代词搭配', '独自地、无需外力地（单数主语配 by itself，复数主语配 by themselves）', '单数 itself，复数 themselves！', 'Plants cannot move by themselves.'],
      ['living things vs non-living things', '学科融合核心词', '生物（有生命的，能生长且需空气食物水）vs 非生物（无生命的，不生长但可改变）', '生物能长需水食，非生物不长但能变！', 'living things, non-living things'],
      ['straw hat / bamboo steamer / look around', '常考短语', '草帽 / 竹蒸笼 / 环顾四周', '竹蒸笼 bamboo steamer，草帽 straw hat！', 'straw hat, bamboo steamer, look around']
    ],
    q1: ['A computer is a non-living thing. It ______ grow, ______ it can change over time.', ['don\'t; and', 'doesn\'t; but', 'doesn\'t; and', 'isn\'t; but'], 1, '三单否定与转折连词 but', 'A computer 为单数用 doesn\'t；前后“不生长”与“会改变”是转折关系，用 but！', '【变式纠错】A stone does not need air, food ______ water.', ['and', 'or', 'but', 'so'], 1, '否定句并列三项必须用 or！'],
    q2: ['A tree cannot move by ______, but people and animals can get food from different places by ______.', ['themselves; itself', 'itself; themselves', 'itself; them', 'it; themselves'], 1, '单复数反身代词匹配', 'A tree 单数配 by itself；people and animals 复数配 by themselves！', '【变式纠错】Plants make their own food from ______, water and air.', ['sunlight', 'robots', 'straw hats', 'computers'], 0, '植物光合作用利用 sunlight（阳光）、water 和 air 制造食物。'],
    q3: ['All living and non-living things in our world are ______. We should take care ______ them.', ['important; of', 'importantly; for', 'important; to', 'importance; of'], 0, 'be+形容词与 take care of', 'are 后接形容词 important；照顾固定短语 take care of！', '【变式纠错】选出画线字母组合 wh 发音与 what (/w/) 不同的一项：', ['where', 'why', 'who', 'white'], 2, 'who 中 wh 发 /h/，其余均发 /w/！'],
    r1: ['— What things are living things? — A tiger is a living thing. It ______ and ______ food and water.', ['grow; need', 'grows; needs', 'growing; needing', 'grew; need'], 1, '一般现在时三单', '描述客观特征用一般现在时，主语 It 后动词均变三单 grows 和 needs。'],
    r2: ['People and animals can ______ from place to place, ______ plants cannot.', ['move; but', 'moves; and', 'move; or', 'moving; but'], 0, 'can+原形与转折连词', 'can 后接原形 move；前后对比转折用 but。']
  },
  {
    id: 'g5-en-u6',
    unitNumber: 6,
    unitTitle: 'Unit 6 · Why should we take care of the Earth?',
    title: '环保建议 should/shouldn\'t、自然资源与语音 ng/nk',
    subtitle: '同步五上 Unit 6 导览：We should recycle、help keep clean、need...to/for 与语音辨析',
    textbookRef: '五年级上册同步教材 · Unit 6 单元目标导览',
    xpReward: 135,
    keyPoints: ['ng 发 /ŋ/ (thing, strong, living)；nk 发 /ŋk/ (drink, junk, thank)', 'We should / should not + 动词原形', 'help (to) do / call A B / need + n. + to do / for + n.'],
    d1: ['We should ______ bottles and ______ off the lights when we leave the room.', ['recycle; turn', 'recycles; turns', 'recycling; turning', 'to recycle; turn'], 0, 'should 后接动词原形', '情态动词 should 后接并列动词原形 recycle 和 turn off！', 'We should recycle things and turn off the lights.'],
    d2: ['Living things need clean air and clean water ______ live, and we need plants ______ food.', ['for; to', 'to; for', 'to; to', 'for; for'], 1, 'need...to do vs need...for+名词', 'live 是动词，表目的用 to live；food 是名词，用 for food！', 'Living things need clean air and clean water to live.'],
    lessons: [
      ['重点语音 ng /ŋ/ 与 nk /ŋk/ + 必记单词', '精准区分鼻音 /ŋ/ 和带爆破尾音的 /ŋk/！', ['字母组合 ng 发 /ŋ/：thing（东西）、strong（强壮的）、living（有生命的）', '字母组合 nk 发 /ŋk/：drink（喝）、junk（垃圾）、thank（感谢）', '必记单词：smoke（烟）、rubbish（垃圾）、wood（木材）、land（土地）、factory（工厂）、recycle（回收利用）、reduce（减少）、call（把……叫做）、hurt（伤害）、dirty（脏的）、why（为什么）、clean（干净的）、near（在……附近）、those（那些）'], '注意：smoke、rubbish、wood 均为不可数名词！', 'thing, strong, living, drink, junk, thank'],
      ['核心语法：情态动词 should / should not 环保行动', '表达“应该/不应该做某事”，语气亲切而明确！', ['应该做：We should recycle things / plant trees / walk more / clean up rubbish / turn off the lights.', '不应该做：We should not hurt our natural resources / cut down too many trees / leave the lights on / use too many plastic bags.'], '拓展：make people sick（使人生病）— Smoke from factories makes the air dirty and makes people sick!', 'We should not hurt our natural resources.'],
      ['三大高频句型结构拆解', 'Unit 6 导览必背三大高级句式，写环保作文直接加分！', ['① help(s) + (to) + 动词原形：Rules in parks help keep parks clean and the animals safe.', '② call + 宾语 + 名称：We call these things natural resources.（我们把这些叫做自然资源）', '③ need + 名词 + to do（接动词） / for + 名词（接名词）：Plants need water and land to grow, and we need plants for food.'], '口诀：need 后跟动作加 to，跟名词加 for！', 'Rules in parks help keep parks clean and the animals safe.'],
      ['易错警示：turn off vs leave...on & plastic bags', '别把“关灯”和“让灯亮着”搞混！', ['turn off the lights（关灯）↔ leave the lights on（让灯开着，浪费电！）', 'cut down trees（砍伐树木）↔ plant trees（种树）', 'recycle bottles（回收瓶子）、reduce waste（减少浪费）、go for walks（散步）'], '不可数名词提示：rubbish（垃圾）不能加 s！']
    ],
    cards: [
      ['ng (/ŋ/) vs nk (/ŋk/)', 'Unit 6 语音必考', 'ng: thing, strong, living；nk: drink, junk, thank', 'nk 尾巴多带个轻声 /k/！', 'thing, strong, drink, junk'],
      ['turn off vs leave the lights on', '反义环保短语', '关掉（灯/水龙头） vs 让灯一直亮着', '离开教室 turn off，千万别 leave the lights on！', 'turn off the lights, leave the lights on'],
      ['need + 名词 + to do vs for + 名词', 'Unit 6 黄金辨析', '后接动词用 to（need water to grow）；后接名词用 for（need plants for food）', '动词跟 to，名词跟 for！', 'Plants need water to grow, and we need plants for food.'],
      ['natural resources / recycle / reduce / cut down trees', '核心环保词组', '自然资源 / 回收利用 / 减少 / 砍伐树木', '3R 环保理念：Reduce(减少), Reuse(复用), Recycle(回收)！', 'natural resources, recycle, reduce, cut down trees']
    ],
    q1: ['We should not ______ down too many trees or ______ the lights on when nobody is in the room.', ['cut; leave', 'cuts; leaves', 'cutting; leaving', 'to cut; leave'], 0, 'should not 后并列原形', 'should not 后并列两个动词原形 cut 和 leave！', '【变式纠错】Smoke from cars and ______ makes the air ______ and makes people sick.', ['factories; dirty', 'factory; clean', 'factories; clean', 'factorys; dirty'], 0, 'factory 变复数为 factories，废气让空气变脏（dirty）。'],
    q2: ['Rules in parks help ______ parks clean and ______ the animals safe.', ['keep; keep', 'keeping; keeping', 'kept; keep', 'keeps; keeps'], 0, 'help (to) do 动词原形', '主语 Rules 为复数用 help，help 后直接接动词原形 keep！', '【变式纠错】We ______ water, air, wood and land natural resources.', ['call', 'say', 'speak', 'talk'], 0, '命名/称呼句型：We call A B（把 A 称作 B）。'],
    q3: ['Plants need sunlight and water ______ grow, and we need wood ______ desks and paper.', ['for; to', 'to; for', 'to; to', 'for; for'], 1, 'need...to do 与 for + 名词', 'grow 是动词用 to grow；desks and paper 是名词用 for！', '【变式纠错】选出画线部分发音与 drink (/ŋk/) 相同的一项：', ['junk', 'strong', 'living', 'thing'], 0, 'drink, junk, thank 中的 nk 发 /ŋk/，其余 ng 发 /ŋ/。'],
    r1: ['To take care of the Earth, we should ______ bottles and use fewer ______ bags.', ['recycle; plastic', 'hurt; plastic', 'throw; clean', 'cut; wood'], 0, '环保动词与短语', '回收瓶子 recycle bottles，少用塑料袋 plastic bags。'],
    r2: ['Why should we walk more and take the bus? Because it helps ______ air pollution.', ['reduce', 'reducing', 'reduces', 'reduced'], 0, 'help (to) do 结构', 'help 后接动词原形 reduce（减少空气污染）。']
  },
  {
    id: 'g5-en-u7',
    unitNumber: 7,
    unitTitle: 'Unit 7 · How do we celebrate festivals?',
    title: '中外节日习俗、一般将来时 will 与句子重读',
    subtitle: '同步五上 Unit 7 导览：How will... celebrate?、in one hour 与节日短语全集',
    textbookRef: '五年级上册同步教材 · Unit 7 单元目标导览',
    xpReward: 135,
    keyPoints: ['句子重读传达重点态度：This is HARD WORK, but it will bring GOOD LUCK.', '主语 + will + 动词原形（in one hour / next month）', 'What\'s your favourite festival / plan for...?'],
    d1: ['— How ______ Li Na and her family celebrate the Spring Festival? — They ______ clean their house and make jiaozi.', ['will; will', 'are; will', 'do; are', 'will; are'], 0, '一般将来时 will 问答', 'How will + 主语 + 动词原形？答语：主语 + will + 动词原形！', 'How will Li Na and her family celebrate the Spring Festival?'],
    d2: ['______ one hour, I will be at my ______ home to have a big meal.', ['In; grandma\'s', 'On; grandma', 'At; grandma\'s', 'For; grandma'], 0, 'in + 时间段表将来与名词所有格', '“in + 一段时间”用于一般将来时，表示“多久以后”；奶奶家写作 my grandma\'s (home)！', 'In one hour, I will be at my grandma\'s.'],
    lessons: [
      ['重点语音：句子重读 + 必记单词', '朗读英语句子时，把核心信息词读得更强、更长、更清晰，语调才地道！', ['重读示范：This is HARD WORK, but it will bring GOOD LUCK.（重读 HARD WORK 与 GOOD LUCK 突出先苦后甜！）', '必记单词：aunt（阿姨/姑母/婶母）、uncle（舅父/叔父/伯父）、together（一起）、celebrate（庆祝）、main（主要的）、eve（前夕）、stocking（长筒袜）'], '注意：aunt 和 uncle 囊括中文里所有的姑姨婶舅叔伯！', 'This is hard work, but it will bring good luck.'],
      ['核心语法：一般将来时 will 与将来时间短语', 'will 没有人称和单复数变化，后面永远接动词原形！', ['节日将临：It will be the Spring Festival next month.（下个月就是春节了）', '一段后到达：In one hour, I will be at my grandma\'s.（一小时后我就到奶奶家了）', '询问庆祝方式：— How will Li Na celebrate the Spring Festival? — They will clean their house.'], '高频将来标志：in one hour（一小时后）、next month（下个月）、tomorrow、soon！', 'It will be the Spring Festival next month.'],
      ['中国传统节日 + 西方节日短语全景', '写节日介绍作文必备词库！', ['春节：visit relatives（拜访亲戚）、make jiaozi（包饺子）、watch a lion dance（看舞狮）、have a big meal（吃大餐）、put up（张贴/挂起）、rice cakes（年糕）、flower market（花市，深圳迎春花市特色！）、do paper-cutting（剪纸）、good luck（好运）', '其他节日：eat mooncakes（中秋吃月饼）、watch lanterns（元宵赏花灯）、have a dragon boat race（端午赛龙舟）、stocking by my bed / open gifts（圣诞节床边长筒袜/拆礼物）'], '特色短语：high-speed train（高速铁路）、sound fun（听起来有趣）！', 'visit relatives, watch a lion dance, flower market, do paper-cutting'],
      ['易错警示：What\'s your favourite festival / plan for...?', '注意连系动词 sound 后接形容词！', ['That sounds fun!（主语 That 三单，sound 加 s，后接形容词 fun！）', '— What\'s your plan for the Spring Festival? — I will clean the house with my parents.', '— What\'s your favourite festival? — My favourite festival is the Lantern Festival.'], '注意节日专有名词首字母都要大写：the Spring Festival, the Mid-Autumn Festival, the Dragon Boat Festival！']
    ],
    cards: [
      ['in one hour / next month', '一般将来时标志', '一小时之后 / 下个月（搭配 will + 动词原形）', 'in + 一段时间 = 多久以后，必配将来时 will！', 'In one hour, I will be at my grandma\'s.'],
      ['flower market / do paper-cutting / watch a lion dance', '春节地道短语', '迎春花市 / 剪纸 / 看舞狮表演', '深圳过年逛 flower market，贴春联用 put up！', 'flower market, do paper-cutting, watch a lion dance'],
      ['visit relatives / have a big meal / open gifts', '节日活动短语', '走亲访友 / 吃丰盛大餐 / 拆礼物', 'relatives 亲戚们，通常用复数！', 'visit relatives, have a big meal, open gifts'],
      ['What\'s your plan for the Spring Festival?', '询问节日计划句型', '春节你有什么计划？（答：I will + 动词原形...）', 'plan for + 节日，表示某节日的计划！', 'What is your plan for the Spring Festival?']
    ],
    q1: ['It ______ the Mid-Autumn Festival next week. My family will get together and ______ mooncakes.', ['will be; eat', 'will; eating', 'is; ate', 'will be; eats'], 0, 'It will be + 节日与并列原形', 'next week 用一般将来时 It will be...；will 后接动词原形 eat！', '【变式纠错】— What\'s your plan ______ the Spring Festival? — I will go to the ______ market with my parents.', ['for; flower', 'to; flowers', 'at; flower', 'of; floral'], 0, 'plan for + 节日；迎春花市写作 flower market（名词作定语用单数）。'],
    q2: ['In two hours, we will arrive in Beijing by ______ train and visit our ______.', ['high-speed; relatives', 'high-speed; relative', 'fast-speed; aunt', 'speed; uncles'], 0, '高铁与拜访亲戚复数', '高铁固定表达 high-speed train；拜访亲戚通常用复数 visit our relatives！', '【变式纠错】— We will watch a lion dance and do paper-cutting on New Year\'s Eve! — That ______ fun!', ['sound', 'sounds', 'sounding', 'to sound'], 1, '主语 That 是第三人称单数，连系动词 sound 变为 sounds。'],
    q3: ['At the Dragon Boat Festival, people usually ______. On Christmas Eve, children put a ______ by their bed.', ['have a dragon boat race; stocking', 'eat mooncakes; lantern', 'watch lanterns; gift', 'make jiaozi; rice cake'], 0, '节日习俗准确匹配', '端午节赛龙舟（have a dragon boat race）；平安夜床边挂长筒袜（stocking）！', '【变式纠错】How ______ you and your cousins celebrate the Lantern Festival next month?', ['do', 'did', 'will', 'are'], 2, 'next month 表将来，celebrate 是动词原形，前面用助动词 will！'],
    r1: ['In one hour, Li Jiaying ______ at her grandma\'s home.', ['will be', 'will', 'was', 'is going'], 0, 'will be + 地点结构', 'will 后不能直接接介词短语 at...，必须有动词原形 be：will be at...！'],
    r2: ['— What\'s your favourite festival? — ______ favourite festival is the Spring Festival because we can put ______ paper-cuttings.', ['My; up', 'I; on', 'Mine; up', 'My; in'], 0, '形代与 put up 张贴', '名词前用形代 My；张贴/挂起用 put up！']
  },
  {
    id: 'g5-en-u8',
    unitNumber: 8,
    unitTitle: 'Unit 8 · How does music make us feel?',
    title: '音乐与感受、There will be、will vs be going to 与失去爆破',
    subtitle: '同步五上 Unit 8 导览：There will be、make sb. feel、失去爆破语音规则与双将来时对比',
    textbookRef: '五年级上册同步教材 · Unit 8 单元目标导览',
    xpReward: 145,
    keyPoints: ['失去爆破：清爆破 /p,t,k/ 与浊爆破 /b,d,g/ 不送气过渡', 'There will be... / Will there be...?', 'make sb. feel + adj.；will（预测/临时）vs be going to（提前计划）'],
    d1: ['There ______ a school concert next month. Slow music may make us ______ relaxed.', ['will have; feel', 'will be; feel', 'is going to have; feeling', 'will be; to feel'], 1, 'There will be 与 make sb. do', 'There be 将来时必须用 There will be（绝不用 have！）；make sb. feel 后接动词原形 feel！', 'There will be a school concert next month. Slow music may make us feel relaxed.'],
    d2: ['— ______ there be a guitar show tomorrow? — Yes, there ______. Gus is going to play ______ guitar.', ['Will; will; the', 'Is; is; /', 'Will; is; the', 'Will; will; /'], 0, 'Will there be 疑问回答与乐器加 the', 'Will there be...? 肯定回答 Yes, there will.；演奏西洋乐器前必加 the：play the guitar / play the drums！', 'Gus is going to play the guitar at the concert.'],
    lessons: [
      ['重点语音：失去爆破 + 必记情绪与音乐词汇', '英语口语地道流畅的秘密武器——失去爆破（只做口型、不送气、自然过渡）！', ['清爆破音 /p/, /t/, /k/（声带不震动）：sto(p), wha(t), blac(k)', '浊爆破音 /b/, /d/, /g/（声带震动）：(b)all, goo(d), bi(g)', '必记单词：fast（快的）、slow（慢的）、excited（兴奋的）、unhappy（不开心的）、relaxed（放松的）、feel（觉得）、imagine（想象）、feeling（感情/情绪）、person（人）、imagination（想象力）'], '读法示范：goo(d) morning / bi(g) concert — 中间爆破音留顿不喷气！', 'fast, slow, excited, unhappy, relaxed, imagination'],
      ['核心语法：There will be & make sb. feel + 形容词', 'Unit 8 两大必考王牌句型！', ['将来存在：There will be a school concert next month.（疑问：Will there be a school concert next month?）', '情绪感受：主语 + may/can + make + 宾语 + feel + 形容词（Slow music may make us feel relaxed. / The same music can make one person feel happy and another unhappy.）'], '头号陷阱：千万别写 There will have！也别在 make us 后加 to！', 'The same music can make one person feel happy and another unhappy.'],
      ['核心语法对比：will vs be going to', '两者都表一般将来时，且后接动词原形，但语境侧重不同！', ['be going to + 动词原形：侧重“提前计划、早已打算好”或眼前明显迹象（Gus is going to play the guitar at the concert. / Are you going to take part in the concert?）', 'will + 动词原形：侧重“客观将来、预测或临时决定”（There will be a concert next month. / It will be fun!）'], '口诀：提前计划 be going to，客观预测临时 will！', 'Are you going to take part in the concert?'],
      ['常考乐器与高频动词搭配清单', '球类不加 the，乐器必加 the！', ['play the guitar（弹吉他）、play the drums（敲鼓）、play musical instruments（演奏乐器）', 'help sb. do sth.（帮助某人做）、imagine sb. doing（想象某人做某事）、take part in（参加）、forget to do sth.（忘记去做某事）', 'listen to（聆听）、think of（想到）、go on a trip（去旅行）、all over the world（世界各地）'], '注意区分：imagine sb. DOING（接 -ing）vs forget TO DO（接不定式）！']
    ],
    cards: [
      ['There will be... / Will there be...?', 'Unit 8 必考将来存在句', '某地将会有……（绝对不能写成 There will have！）', 'There be 变将来，will 夹在中间来！', 'Will there be a school concert next month?'],
      ['make sb. feel + 形容词', '情绪表达核心句型', '让某人感觉……（make 后接动词原形 feel，feel 后接形容词如 relaxed/happy）', 'make 后省 to 接原形，feel 后接形容词！', 'Slow music may make us feel relaxed.'],
      ['play the guitar / play the drums', '冠词铁律', '弹吉他 / 敲鼓（演奏乐器前面必须加定冠词 the！）', '踢球光头不加 the，弹琴打鼓必加 the！', 'play the guitar, play the drums'],
      ['will vs be going to 核心区别', 'Unit 8 语法压轴', 'be going to 侧重提前计划打算；will 侧重客观将来/预测/临时决定', '早打算用 going to，客观预测用 will！', 'Gus is going to play the guitar at the concert.']
    ],
    q1: ['— Will there ______ a music festival in Nanshan next month? — Yes, there ______.', ['have; will', 'be; will', 'be; is', 'has; will'], 1, 'Will there be 问答规范', 'Will there be...? 对应肯定回答 Yes, there will.！', '【变式纠错】Fast music can make children ______ ______.', ['feel; excited', 'to feel; exciting', 'feeling; excited', 'feel; exciting'], 0, 'make 后用原形 feel；形容人的感受用 -ed 词 excited！'],
    q2: ['Gus can play ______ guitar well, and he is going to ______ part in the school concert.', ['/; take', 'the; take', 'the; taking', 'a; takes'], 1, '乐器加 the 与 be going to 原形', 'play the guitar 必加 the；is going to 后接原形 take part in！', '【变式纠错】Don\'t forget ______ your violin to school tomorrow!', ['bring', 'bringing', 'to bring', 'brings'], 2, 'forget to do sth. 表示“忘记去做某事（还没做）”。'],
    q3: ['When I listen to this song, I can imagine myself ______ on a trip all over the world.', ['go', 'going', 'to go', 'went'], 1, 'imagine sb. doing 搭配', 'Unit 8 常考短语：imagine sb. doing sth.（想象某人正在做某事），故填 going！', '【变式纠错】下列关于清爆破音与浊爆破音分类正确的是？', ['清爆破音 /p/, /t/, /k/；浊爆破音 /b/, /d/, /g/', '清爆破音 /b/, /d/, /g/；浊爆破音 /p/, /t/, /k/', '爆破音只有 /p/ 和 /b/', '失去爆破时要大声重读'], 0, '清爆破音 /p,t,k/ 声带不震动，浊爆破音 /b,d,g/ 声带震动。'],
    r1: ['Soft music may make tired people feel ______.', ['relaxed', 'relaxing', 'unhappily', 'fastly'], 0, 'feel + 形容人感受的 -ed 词', 'feel 是连系动词，形容人的感受用 relaxed（放松的）。'],
    r2: ['— Are you going to play ______ drums at the party? — Yes, I ______.', ['the; am', '/; will', 'the; do', 'a; am'], 0, '乐器冠词与 Are you going to 回答', 'play the drums 加 the；Are you...? 用 Yes, I am. 回答。']
  },

  // ==================== 南外科华学校 · 校本导学单讲义 Unit 2 ~ Unit 6 ====================
  {
    id: 'g5-en-guide-u2',
    unitNumber: 9,
    unitTitle: '【科华校本导学单】Unit 2 · School play 校园剧',
    title: '情绪形容词 -ed/-ing 与不定代词 someone/anyone 全通',
    subtitle: '精准同步南外科华《导学单通关讲义》Unit 2：10 大情绪词、不定代词单数铁律与剧本词汇',
    textbookRef: '南外科华学校 · 五年级英语导学单讲义 Unit 2',
    tier: 'advanced',
    tierLabel: '科华校本导学单',
    xpReward: 165,
    keyPoints: ['someone/something 用于肯定句；anyone/anything 多用于疑问和否定句', '不定代词全部当单数用（Everyone is here. / Nothing is impossible.）', '-ed 形容人的感受（frightened），-ing 形容事物性质（frightening）'],
    d1: ['— Is ______ standing outside the hut? — No, ______ is standing there.', ['someone; no one', 'anyone; no one', 'anyone; anyone', 'everyone; someone'], 1, 'someone 与 anyone 句型区分', '疑问句用 anyone（Is anyone standing there?），否定回答“没有人”用 no one！', 'Is anyone standing there? No one is standing there.'],
    d2: ['The magic film is so ______, and Aladdin is really ______.', ['frightened; frightening', 'frightening; frightened', 'frightening; frightening', 'frightened; frightened'], 1, '-ed 与 -ing 形容词混用', '修饰物（The film）的性质用 -ing（frightening）；修饰人（Aladdin）的感受用 -ed（frightened）！', 'The film is so frightening. I am frightened.'],
    lessons: [
      ['核心词汇：10 大情绪形容词 + 记忆法', '南外科华 Unit 2 校园剧必背情绪形容词，大多由动词加 -ed 变形而来！', ['正面情绪：excited（兴奋的）、interested（感兴趣的）、surprised（惊讶的）、delighted（高兴的）', '负面情绪：bored（无聊的）、disappointed（失望的）、frightened（害怕的）、shocked（震惊的）、tired（疲惫的）、worried（担心的，worry 去 y 变 i 加 ed！）'], '记法：delighted = 非常高兴的；disappointed = 失望的；frightened = 害怕的！', 'bored, excited, interested, surprised, worried, disappointed, frightened, shocked, tired, delighted'],
      ['核心语法一：不定代词矩阵与两大铁律', '指人（-one）与指物（-thing）两列 8 个核心词，牢记两大铁律考试零失误！', ['some 系列（肯定句）：someone（某人）、something（某物）→ There is something on the table.', 'any 系列（疑问/否定句）：anyone（任何人）、anything（任何东西）→ Is anyone standing there?', 'every / no 系列：everyone / everything / no one / nothing', '铁律：所有不定代词都当“单数”用！Everyone IS here. / Nothing IS impossible.（绝不用 are！）'], '口诀：肯定 some 疑否 any，不定代词全是单数 is！', 'Everyone is here. Nothing is impossible.'],
      ['核心语法二：-ed 与 -ing 高频区分', '南外科华期中期末头号必考考点！', ['Aladdin is frightened.（人自己的感受 → -ed）', 'The genie is frightening.（事物让人产生的性质 → -ing）', '同理成对记忆：bored/boring、excited/exciting、interested/interesting、surprised/surprising、tired/tiring'], '一句口诀：人用 -ed 表感受，物用 -ing 表性质！', 'Aladdin is frightened. The genie is frightening.'],
      ['Glossary 校园剧词汇表速记', '吃透导学单全部拓展词，阅读剧本毫无障碍！', ['演出与剧本：play script（剧本）、narrator（旁白）、storyline（故事情节）、prop（道具）、stage instruction（舞台说明）、magic show（魔术表演）、kung fu performance（功夫表演）、choral speaking（团体诗歌朗诵）、Chinese opera（京剧）', '故事与活动：questionnaire（调查表）、exhibition（展览）、hut（小屋）、master（主人）、wipe（擦去）、flash on and off（闪烁）、cunning（狡猾的）、absent（缺席的）、chat online（网上聊天）、unclear（不清楚的）、characteristics（特征）'], '小练习自查：delighted 高兴的 / disappointed 失望的 / prop 道具！', 'play script, narrator, storyline, prop, exhibition']
    ],
    cards: [
      ['someone / anyone / no one 用法口诀', '导学单 Unit 2 核心', 'someone 肯定句；anyone 疑问/否定句；no one 表“没有人”，全部配单数动词 is！', '肯定 some 疑否 any，通通当单数用 is！', 'Someone is standing there. Is anyone standing there?'],
      ['frightened vs frightening', '高频易错 -ed/-ing', 'frightened（感到害怕的，饰人）；frightening（令人害怕的，饰物）', '人 -ed（感受），物 -ing（性质）！', 'Aladdin is frightened. The genie is frightening.'],
      ['delighted / disappointed / shocked / worried', '情绪形容词四金刚', '高兴的 / 失望的 / 震惊的 / 担心的（worry→worried）', 'worry 变 worried 注意 y 变 i 加 ed！', 'delighted, disappointed, shocked, worried'],
      ['prop / narrator / play script / cunning', 'Unit 2 Glossary 必背', '道具 / 旁白 / 剧本 / 狡猾的', '校园剧四大关键词：剧本、旁白、道具、狡猾！', 'prop, narrator, play script, cunning']
    ],
    q1: ['There is ______ on the table, and everyone ______ happy at the school play party.', ['anything; are', 'something; is', 'something; are', 'anything; is'], 1, '导学单原题：肯定句 something 与 everyone 单数', '肯定句用 something；everyone 作主语视为单数，be 动词用 is！', '【变式纠错】Nothing ______ impossible if you work hard. Is ______ absent today?', ['is; anyone', 'are; someone', 'is; someone', 'are; anyone'], 0, 'Nothing 视为单数配 is；疑问句用 anyone！'],
    q2: ['The storyline of the Chinese opera is very ______, so all the students are ______ in it.', ['interested; interesting', 'interesting; interested', 'bored; boring', 'excited; exciting'], 1, '-ed 与 -ing 修饰对象颠倒', 'storyline（故事情节，物）用 interesting；students（人）用 interested！', '【变式纠错】Tom got a low mark, so he felt ______. But his brother won first prize and was ______.', ['disappointed; delighted', 'delighted; disappointed', 'frightening; shocked', 'boring; worried'], 0, '考差了感到失望（disappointed），得一等奖感到高兴（delighted）！'],
    q3: ['In the school play, the ______ reads the background story, and we need a magic lamp as a ______.', ['narrator; prop', 'hut; master', 'questionnaire; style', 'exhibition; Spanish'], 0, 'Unit 2 Glossary 词汇精准运用', 'narrator（旁白员）读背景故事，神灯是舞台道具（prop）！', '【变式纠错】The ______ wolf tried to trick the little sheep, and the light began to flash ______ and off.', ['cunning; on', 'absent; in', 'unclear; up', 'tired; on'], 0, 'cunning（狡猾的）狼；闪烁固定短语 flash on and off！'],
    r1: ['— Is there ______ interesting in the exhibition? — Yes, ______ is very excited about the magic show.', ['anything; everyone', 'something; anyone', 'anything; no one', 'nothing; everyone'], 0, '疑问句 anything 与 everyone 单数', '疑问句用 anything，肯定回应“每个人都很兴奋”用 everyone is。'],
    r2: ['The sudden thunder was really ______, and the little dog felt ______.', ['shocking; frightened', 'shocked; frightening', 'frightened; shocking', 'bored; delighted'], 0, '物 -ing 与人 -ed 综合', '雷声（物）令人震惊用 shocking，小狗（有感受）感到害怕用 frightened！']
  },
  {
    id: 'g5-en-guide-u3',
    unitNumber: 10,
    unitTitle: '【科华校本导学单】Unit 3 · Chinese food 中国美食',
    title: '中华美食、would like、too/either 与比较级最高级',
    subtitle: '精准同步南外科华《导学单通关讲义》Unit 3：中国菜名、肯定too/否定either 与 the same as',
    textbookRef: '南外科华学校 · 五年级英语导学单讲义 Unit 3',
    tier: 'advanced',
    tierLabel: '科华校本导学单',
    xpReward: 165,
    keyPoints: ['Would you like to try...? / I\'d like to...', '“也”：肯定句末用 too，否定句末用 either！', '最高级前必加 the（the tastiest / the most expensive）；the same as'],
    d1: ['— Would you like ______ Mapo tofu? — No, I don\'t like spicy food. My sister doesn\'t like it, ______.', ['try; too', 'to try; either', 'trying; either', 'to try; too'], 1, 'would like to do 与否定句用 either', 'Would you like to + 动词原形（to try）；否定句句末表示“也”必须用 either（绝不用 too！）！', 'Would you like to try Mapo tofu? He doesn\'t like it, either.'],
    d2: ['This is ______ restaurant in the city, and its Peking duck is ______ than that one.', ['most expensive; tastier', 'the most expensive; tastier', 'the expensivest; more tasty', 'more expensive; the tastiest'], 1, '最高级漏 the 与多音节变形', '三者以上最高级前必加 the（the most expensive）；两者比较用比较级 tastier than！', 'This is the most expensive restaurant in the city.'],
    lessons: [
      ['核心词汇：地道中国菜名全家桶', '用流利英文向世界介绍中华美食！', ['招牌名菜：Gong Bao chicken（宫保鸡丁）、Mapo tofu（麻婆豆腐）、Peking duck（北京烤鸭）、Dongpo pork（东坡肉）、sweet and sour fish（糖醋鱼）、roast pork（烤猪肉）、scrambled eggs with tomatoes（西红柿炒鸡蛋）', '面点汤品：spring rolls（春卷）、Steamed buns（小笼包）、wontons in soup（上汤云吞）、fried wontons（油炸云吞）、noodles with soybean paste（炸酱面）、beef noodles（牛肉面）、fried noodles（炒面）、hotpot（火锅）、red bean soup（红豆汤）'], '例：Would you like to try Peking duck or spring rolls?', 'Peking duck, Mapo tofu, spring rolls, steamed buns, hotpot'],
      ['核心句型：would like & “肯定 too，否定 either”', '点餐礼貌表达 + 考场头号易错词 too / either！', ['疑问：Would you like to try Peking duck?（Would + 主语 + like + to do...?）', '肯定：I would like to try Peking duck.（I would = I\'d → I\'d like to...）', '“也”口诀：肯定句末用 too（The viewers would like to know, too.）；否定句末用 either（He doesn\'t think so, either.）！'], '四字铁律：肯定 too，否定 either！', 'I would like to try Peking duck. He doesn\'t think so, either.'],
      ['核心语法：比较级、最高级与原级 the same as', '分清两者比（-er / more）与三者以上比（the -est / the most）！', ['短词加 -er / -est：cheap → cheaper → the cheapest；tasty → tastier → the tastiest（去 y 变 i 加 ier/iest！）', '长词用 more / the most：expensive → more expensive → the most expensive', '最高级前必须加 the！', '原级相同比较：the same as（This dish is the same as that one.）'], '小练习真题：Is it cheaper THAN that one? Yes, it\'s the same AS that one.', 'cheaper than, the tastiest, the most expensive, the same as'],
      ['Glossary 速记与美食节目场景词汇', '牢记导学单全部拓展词！', ['dishes（菜肴）、taste（品尝）、delicious（美味）、famous（著名的）、restaurant（餐馆）、viewer（观众）、customer（顾客）、advertisement（广告）', 'take a look（看一下）、special（特别的）、running out of time（超时/时间快用完了）、favourite（最喜欢的）、ichiban（良品/第一）、cluck（咯咯叫）、stuck（卡住）'], '注意：viewer 是电视/节目观众，customer 是餐馆顾客！', 'dishes, viewer, customer, running out of time, advertisement']
    ],
    cards: [
      ['肯定句末“也” vs 否定句末“也”', '导学单 Unit 3 头号考点', '肯定句用 too；否定句用 either（I don\'t like it. He doesn\'t like it, either.）', '肯定 too，否定 either，绝不混用！', 'He doesn\'t like it, either.'],
      ['cheap / tasty / expensive 的比较级与最高级', '形容词变形', 'cheaper/the cheapest；tastier/the tastiest；more expensive/the most expensive', '最高级前面必戴帽子 the！', 'cheaper, the tastiest, the most expensive'],
      ['the same as', '原级比较短语', '与……一样（This dish is the same as that one.）', '比大小用 than，一模一样用 the same as！', 'This dish is the same as that one.'],
      ['Peking duck / spring rolls / viewer / running out of time', 'Unit 3 必记词组', '北京烤鸭 / 春卷 / 观众 / 超时（时间不够了）', '导学单小练习高频词，闭眼稳拿分！', 'Peking duck, spring rolls, viewer, running out of time']
    ],
    q1: ['I don\'t like eating fried wontons. My brother doesn\'t like them, ______.', ['too', 'either', 'also', 'as'], 1, '否定句末“也”误用 too', '否定句句末表示“也”必须用 either！', '【变式纠错】I\'d like ______ some red bean soup, and my mum would like some, ______.', ['to try; too', 'try; too', 'to try; either', 'trying; either'], 0, 'would like to do；肯定句末用 too！'],
    q2: ['— Is the beef noodles cheaper ______ the hotpot? — No, the price is the same ______ the hotpot.', ['as; than', 'than; as', 'than; than', 'as; as'], 1, 'than 与 the same as 混用', '比较级 cheaper 配 than；相同比较 the same 配 as！', '【变式纠错】Among all the dishes in the restaurant, the Gong Bao chicken is ______.', ['tastiest', 'the tastiest', 'more tasty', 'most tasty'], 1, '三者以上最高级且前面必加 the：the tastiest！'],
    q3: ['Hurry up! We are ______ out of time, and the ______ are waiting to taste our dishes.', ['running; customers', 'run; viewer', 'ran; advertisement', 'running; stuck'], 0, 'Glossary 短语与词义', 'be running out of time（快超时了），customers（顾客们）在等品尝菜肴！', '【变式纠错】Which English name means “炸酱面” and “小笼包”?', ['noodles with soybean paste; steamed buns', 'fried noodles; spring rolls', 'beef noodles; wontons in soup', 'red bean soup; Dongpo pork'], 0, '炸酱面 noodles with soybean paste，小笼包 steamed buns。'],
    r1: ['This is ______ (expensive) dish on the menu, so I\'d like ______ (order) Mapo tofu instead.', ['the most expensive; to order', 'most expensive; order', 'the expensivest; to order', 'more expensive; ordering'], 0, '最高级加 the 与 would like to do', '最高级 the most expensive，I\'d like 后接不定式 to order。'],
    r2: ['Would you like ______ Dongpo pork? No, I don\'t eat pork, and my friend doesn\'t, ______.', ['to try; either', 'try; either', 'to try; too', 'trying; too'], 0, 'Unit 3 综合检验', 'Would you like to try...?；否定句末用 either！']
  },
  {
    id: 'g5-en-guide-u4',
    unitNumber: 11,
    unitTitle: '【科华校本导学单】Unit 4 · Food fair 美食会',
    title: '数量词 a few / a little / plenty of 与点餐选择句型',
    subtitle: '精准同步南外科华《导学单通关讲义》Unit 4：可数/不可数食物量词、二选一点餐与表目的不定式',
    textbookRef: '南外科华学校 · 五年级英语导学单讲义 Unit 4',
    tier: 'advanced',
    tierLabel: '科华校本导学单',
    xpReward: 165,
    keyPoints: ['a few + 可数复数（chicken wings）；a little + 不可数（spaghetti）', 'plenty of + 可数/不可数均可（大量）', 'Which one would you like, A or B? / to keep you healthy（表目的）'],
    d1: ['I\'d like ______ chicken wings and ______ spaghetti with tomato sauce, please.', ['a few; a little', 'a little; a few', 'a few; a few', 'a little; a little'], 0, 'a few 与 a little 可数不可数混淆', 'chicken wings（鸡翅）可数复数用 a few；spaghetti（意面）不可数用 a little！', 'I\'d like a few chicken wings and a little spaghetti.'],
    d2: ['— Which one ______ you like, a ham sandwich ______ a tuna sandwich? — I\'d like a ham sandwich, please.', ['do; and', 'would; or', 'would; and', 'will; or'], 1, '二选一点餐句型', '礼貌二选一点餐：Which one would you like, A or B?（选择关系用 or！）。', 'Which one would you like, a ham sandwich or a tuna sandwich?'],
    lessons: [
      ['核心词汇：美食会食物 + 可数/不可数速分', '学会点餐前，先分清哪些能一个个数、哪些是不可数！', ['可数复数（用 a few）：chicken wings（鸡翅）、chicken nuggets（鸡块）、egg tarts（蛋挞）、onion rings（洋葱圈）、ham and cheese sandwiches（芝士火腿三明治）、fish balls', '不可数（用 a little）：spaghetti with tomato sauce（茄汁意面）、cheesecake（芝士蛋糕）、mango pudding（芒果布丁）、fried noodles（炒面）、salad、fruit punch（水果宾治）'], '判断秘诀：能一个一个数清的用 a few；要称量、切块或装碗的用 a little！', 'cheesecake, egg tarts, chicken nuggets, mango pudding, onion rings'],
      ['核心语法：a few / a little / plenty of 三大数量词', '本单元考试绝对重头戏！', ['a few（一些）+ 可数名词复数：a few chicken wings / a few egg tarts', 'a little（一些）+ 不可数名词：a little spaghetti / a little mango pudding', 'plenty of（大量/很多）+ 可数复数或不可数都可以：plenty of crisps / plenty of people / plenty of water'], '三字口诀：可数 a few，不可数 a little，大量通用 plenty of！', 'a few chicken wings, a little spaghetti, plenty of crisps'],
      ['核心句型：点餐、二选一与表目的不定式', '地道又礼貌的英文点餐全流程！', ['二选一：Which one would you like, tea or coffee?', '礼貌点单：I\'d like an egg tart, please.（句末加 please 更礼貌！）', '给健康建议（不定式表目的）：I think you need some salad TO KEEP you healthy and strong.（为了让你保持健康强壮）'], '注意：an egg tart 中 egg 以元音音素开头，用 an！', 'I think you need some salad to keep you healthy and strong.'],
      ['Glossary 美食会必备词组速记', '轻松拿捏导学单 Unit 4 小练习词汇题！', ['choose（选择）、a bowl of（一碗）、a packet of（一包）、coupon（优惠券）、stall（摊位）', 'Italy（意大利）、jumbo（巨大的）、marshmallow（棉花糖）、a shopping list（购物清单）、fruit punch（水果宾治）'], '小练习自查：coupon 优惠券 / stall 摊位 / a packet of 一包！', 'coupon, stall, a packet of, a bowl of, a shopping list']
    ],
    cards: [
      ['a few vs a little vs plenty of', '导学单 Unit 4 王牌语法', 'a few + 可数复数；a little + 不可数；plenty of 两者通用（大量）', '数得清 a few，数不清 a little，很多 plenty of！', 'a few chicken wings, a little spaghetti, plenty of crisps'],
      ['Which one would you like, A or B?', '二选一点餐句型', '你想要哪一个，A 还是 B？（回答：I\'d like..., please.）', '二选一用 or，礼貌回复加 please！', 'Which one would you like, tea or coffee?'],
      ['coupon / stall / a packet of / a bowl of', 'Unit 4 Glossary 高频', '优惠券 / 摊位 / 一包 / 一碗', '美食会摊位 stall，用优惠券 coupon 买一包 a packet of！', 'coupon, stall, a packet of, a bowl of'],
      ['to keep you healthy and strong', '不定式表目的', '为了让你保持健康强壮（to + 动词原形表目的）', 'need sth. to do sth. = 需要某物来达到某目的！', 'I think you need some salad to keep you healthy and strong.']
    ],
    q1: ['There are ______ of people at the food fair, and I\'d like ______ onion rings and ______ mango pudding.', ['plenty; a few; a little', 'plenty; a little; a few', 'a few; plenty; a little', 'many; a few; a few'], 0, 'plenty of / a few / a little 综合', 'plenty of（大量）；onion rings 可数复数用 a few；mango pudding 不可数用 a little！', '【变式纠错】We bought a ______ of crisps and a ______ of fried noodles at the food stall.', ['packet; bowl', 'bowl; packet', 'coupon; jumbo', 'list; stall'], 0, '一包薯片 a packet of crisps，一碗炒面 a bowl of fried noodles！'],
    q2: ['I think you need some fruit and salad ______ you healthy and strong.', ['keep', 'keeping', 'to keep', 'keeps'], 2, '动词不定式表目的', 'to keep you healthy and strong 是不定式作目的状语（为了让你保持健康强壮）！', '【变式纠错】你想礼貌地点一份蛋挞，下面表达最地道规范的是？', ['Give me egg tart!', 'I\'d like an egg tart, please.', 'I like a egg tart.', 'I would like egg tart to please.'], 1, '礼貌点餐 I\'d like..., please.，且 egg 以元音音素开头用 an egg tart！'],
    q3: ['— Which one would you like, a cheesecake ______ a ham and cheese sandwich? — ______.', ['and; Yes, I would', 'or; I\'d like a cheesecake, please', 'or; Yes, please', 'but; A cheesecake'], 1, '选择疑问句不能用 Yes/No 回答', '选择疑问句（A or B）必须从中选一项具体作答，不能答 Yes/No！', '【变式纠错】We used a ______ at the food ______ to buy ______ jumbo marshmallows.', ['coupon; stall; a few', 'stall; coupon; a little', 'Italy; list; a little', 'punch; stall; a little'], 0, '在摊位 stall 用优惠券 coupon 买几个（marshmallows 复数用 a few）大棉花糖！'],
    r1: ['Please give me ______ egg tarts and ______ fruit punch.', ['a few; a little', 'a little; a few', 'a few; a few', 'a little; a little'], 0, '可数与不可数搭配', 'egg tarts 可数复数用 a few，fruit punch 饮料不可数用 a little。'],
    r2: ['There is ______ of water and ______ of sandwiches on the table.', ['plenty; plenty', 'a few; a little', 'plenty; a little', 'a little; plenty'], 0, 'plenty of 通用性', 'plenty of 既可接不可数 water，也可接可数复数 sandwiches！']
  },
  {
    id: 'g5-en-guide-u5',
    unitNumber: 12,
    unitTitle: '【科华校本导学单】Unit 5 · Health tips 健康小贴士',
    title: '看病对话、-ache 构词法、should 与一般过去时疑问句',
    subtitle: '精准同步南外科华《导学单通关讲义》Unit 5：What\'s the matter? 与 10 大不规则动词过去式',
    textbookRef: '南外科华学校 · 五年级英语导学单讲义 Unit 5',
    tier: 'advanced',
    tierLabel: '科华校本导学单',
    xpReward: 170,
    keyPoints: ['身体部位 + ache = 疼（headache, stomach ache, toothache）', 'What\'s the matter with you? / You should(n\'t) + 原形', 'did 后动词必还原！不规则过去式：had/went/felt/caught/ate/saw/took/got/gave/came'],
    d1: ['— What\'s the ______ with you? — I have a sore throat and a runny nose. — You ______ see a doctor.', ['matter; should', 'wrong; shouldn\'t', 'matter; shouldn\'t', 'ill; should'], 0, '看病固定问句与建议', '医生固定问法：What\'s the matter with you?；生病了应该看医生用 should！', 'What is the matter with you? You should see a doctor.'],
    d2: ['— When ______ you ______ a cough? — I ______ it last week and ______ sick.', ['did; had; had; felt', 'did; have; had; felt', 'do; have; have; feel', 'did; have; have; felt'], 1, 'did 照妖镜还原原形与不规则过去式', '问句有了 did 后面动词必须还原原形 have！答句陈述过去用过去式 had 和 felt！', 'When did you have a cough? I had a cough last week.'],
    lessons: [
      ['核心词汇：疾病症状 + “部位 + ache”构词秘诀', '记住词根 -ache（疼），一举记牢所有疼痛表达！', ['部位+ache：a headache（头疼）、a stomach ache（胃疼）、a toothache（牙疼）', '常见症状：a cold（感冒）、a cough（咳嗽）、a runny nose（流鼻水）、a sore throat（喉咙疼）、a fever / a temperature（发烧）、flu（流感）、a broken arm（胳膊受伤）'], '注意：flu（流感）前面通常不加 a；其余症状多带 a（have a cold / have a fever）！', 'a headache, a stomach ache, a toothache, a sore throat, a fever, flu'],
      ['核心句型：看病问诊与 should 建议', '情景对话满分模板！', ['医生问：What\'s the matter with you?（你怎么了？）', '病人答：I have a cough and a runny nose.（我咳嗽还流鼻水。）', '医生建议：You should do a lot of exercise. / You should not (shouldn\'t) go to school or work.'], '铁律：should 和 shouldn\'t 后永远接动词原形！', 'I have a cough and a runny nose. You should not go to school.'],
      ['核心语法：一般过去时特殊疑问句 + 10 大不规则动词', '南外科华期中期末与跨单元复习重中之重！', ['When did you have a cough? → I HAD a cough last week.', 'Where did you go? → I WENT to the beach.', 'How did you feel? → I FELT sick.', 'Who caught a cold? → Mr Wong CAUGHT a cold.（Who 作主语提问直接接过去式 caught，不用 did！）', '10 大必背不规则过去式：have→had, go→went, feel→felt, catch→caught, eat→ate, see→saw, take→took, get→got, give→gave, come→came！'], '防坑铁律：问句有了 did，动词立刻打回原形（did you go，绝不是 did you went）！', 'have had, go went, feel felt, catch caught'],
      ['Glossary 医疗卫生高频词汇速记', '轻松读懂健康宣传单（leaflet）与就医阅读题！', ['healthy lifestyle（健康生活方式）、common illness（常见疾病）、disease（疾病）、prevent（预防）、leaflet（宣传单）', 'mask（口罩）、cover（捂住）、properly（正确地）、patient（病人）、get a vaccination（注射疫苗）、examine（检查）、thermometer（温度计）、role-playing（角色扮演）、draft a questionnaire（起草问卷）'], '小练习自查：a sore throat 喉咙疼 / flu 流感 / prevent 预防！', 'prevent, patient, examine, thermometer, get a vaccination']
    ],
    cards: [
      ['What\'s the matter with you?', '看病必背问句', '你怎么了？（四个词填法：What\'s the matter with you?）', '问人怎么了，What\'s the matter with + 宾格！', 'What is the matter with you?'],
      ['have / go / feel / catch 的过去式', '导学单核心不规则动词', 'had / went / felt / caught', '生病看诊四动词：had、went、felt、caught！', 'had, went, felt, caught'],
      ['eat / see / take / get / give / come 过去式', '跨单元必背 6 动词', 'ate / saw / took / got / gave / came', '吃看拿得给来：ate, saw, took, got, gave, came！', 'ate, saw, took, got, gave, came'],
      ['a sore throat / a runny nose / prevent / thermometer', 'Unit 5 核心词', '喉咙疼 / 流鼻水 / 预防 / 温度计', '戴口罩 mask、打疫苗 get a vaccination 来预防 prevent 疾病！', 'a sore throat, a runny nose, prevent, thermometer']
    ],
    q1: ['— Where ______ you ______ yesterday? — I ______ to the hospital because I ______ a fever.', ['did; went; went; had', 'did; go; went; had', 'do; go; go; have', 'did; go; go; had'], 1, 'did 还原动词与过去式', '问句 did 后用原形 go；答句昨天发生用过去式 went 和 had！', '【变式纠错】— Who ______ a cold last Friday? — Mr Wong ______ a cold.', ['did catch; caught', 'caught; caught', 'catch; catches', 'caught; catch'], 1, 'Who 对主语提问直接用动词过去式 caught！'],
    q2: ['You have a high ______ and a bad cough. You ______ go to school today. Stay in bed and rest.', ['temperature; shouldn\'t', 'toothache; should', 'mask; should', 'leaflet; shouldn\'t'], 0, '症状与 shouldn\'t 语境', '发高烧（high temperature/fever）且重咳，不应该（shouldn\'t）上学！', '【变式纠错】The doctor used a ______ to examine the ______ and told him how to ______ flu.', ['thermometer; patient; prevent', 'patient; thermometer; cover', 'leaflet; disease; mask', 'vaccination; flu; properly'], 0, '医生用温度计 thermometer 检查病人 patient，并教他如何预防 prevent 流感！'],
    q3: ['— How ______ you ______ after taking the medicine last night? — I ______ much better!', ['did; feel; felt', 'did; felt; felt', 'do; feel; feel', 'did; feel; feel'], 0, 'feel 的原形与过去式 felt', 'did 后还原 feel，过去式为 felt！', '【变式纠错】下列不规则动词过去式全部正确的一组是？', ['catch→caught, feel→felt, give→gave', 'catch→catched, feel→feeled, take→took', 'eat→eated, see→saw, come→came', 'go→went, have→haved, get→got'], 0, 'catch→caught, feel→felt, give→gave 完全正确！'],
    r1: ['医生问病人“你怎么了？”最规范的英文问句是：', ['What\'s the matter with you?', 'What\'s matter for you?', 'How\'s the matter to you?', 'Where\'s the matter with you?'], 0, '看病核心句型', '固定句型 What\'s the matter with you?'],
    r2: ['To prevent common illnesses, we should ______ our mouth properly when coughing and ______ a vaccination.', ['cover; get', 'covering; getting', 'covered; got', 'covers; gets'], 0, 'should 后并列原形', 'should 后接动词原形 cover 和 get。']
  },
  {
    id: 'g5-en-guide-u6',
    unitNumber: 13,
    unitTitle: '【科华校本导学单】Unit 6 · Welcome to Rainbow City',
    title: '城市场所冠词 a/an、will 将来时与礼貌问路指路',
    subtitle: '精准同步南外科华《导学单通关讲义》Unit 6：彩虹城场所、Could you show me the way 与 along/across',
    textbookRef: '南外科华学校 · 五年级英语导学单讲义 Unit 6',
    tier: 'advanced',
    tierLabel: '科华校本导学单',
    xpReward: 170,
    keyPoints: ['a bridge vs an art gallery（元音音素开头用 an！）', '主语 + will / will not (won\'t) + 动词原形', 'Could you show me the way to..., please? / along（沿着）vs across（穿过）'],
    d1: ['______ you ______ me the way to ______ art gallery, please?', ['Could; show; an', 'Could; show; the', 'Can; showing; an', 'Will; show; a'], 1, '礼貌问路特指地点与原形', '导学单原句：Could you show me the way to the art gallery, please?（特指去画廊的路用 the；若是泛指“一个画廊”用 an art gallery！）。', 'Could you show me the way to the art gallery, please?'],
    d2: ['He ______ ______ to the beach next Sunday because he will visit a science museum.', ['will; not go', 'won\'t; goes', 'will; not going', 'doesn\'t; go'], 0, 'will 否定式后接动词原形', '一般将来时否定：will not (won\'t) + 动词原形 go！', 'He will not go to the beach next Sunday.'],
    lessons: [
      ['核心词汇：彩虹城 8 大地点 + 冠词 a/an 提醒', '分清辅音音素用 a，元音音素用 an！', ['用 a（辅音音素开头）：a bridge（一座桥）、a harbour（一个港口）、a space museum（太空博物馆）、a wetland park（湿地公园）、a food market（食品市场）、a science museum（科学博物馆）、a square（一个广场）', '用 an（元音音素开头）：an art gallery（一个画廊 — art 发音 /ɑːt/ 元音开头！）'], '深圳联结：我们深圳也有超美的深圳湾湿地公园（wetland park）和科技馆（science museum）！', 'a bridge, a harbour, a wetland park, a science museum, an art gallery'],
      ['核心语法：一般将来时 will 肯定与否定', '看到 tomorrow、next Saturday、next week、next Sunday 立刻反应出 will！', ['肯定句：I will have dinner at the shopping center tomorrow.', '否定句：He will not (won\'t) have dinner there next Saturday.', '结构铁律：主语 + will / will not (won\'t) + 动词原形（无人称变化！）'], '小练习翻译：我明天将去科学博物馆 → I will go to the science museum tomorrow.', 'I will go to the science museum tomorrow.'],
      ['核心句型：礼貌问路与 along / across 精准辨析', '导学单 Unit 6 必考情景交际！', ['礼貌问路：Could you show me the way to the hotel / the art gallery, please?', '指路五连句：Turn left.（向左转）/ Walk along the road.（沿着这条路走）/ Walk across the road.（步行过马路）/ It\'s on the left.（它在左边）/ It\'s on the right.（它在右边）', '易混区分：along = 沿着（顺着路走）；across = 穿过（从马路一边走到另一边）！'], '口诀：顺路走用 along，过马路用 across，左右侧用 on！', 'Turn left. Walk along the road. Walk across the road. It is on the right.'],
      ['Glossary 旅游探索词汇 + 跨单元考前易错清单', '把 Unit 2–6 易错点一次清零！', ['Unit 6 词表：make a wish（许愿）、travel brochure（旅游手册）、travel agency（旅行社）、experiment（实验）、lie back（向后靠/躺）、entrance（入口处）、get lost（迷路）、pretend（假装）、curtain（窗帘）、souvenir（纪念品）', 'Unit 2-6 考前七条黄金防坑：①最高级必加 the；②肯定 too 否定 either；③did 后动词还原；④不定代词当单数 is；⑤可数 a few 不可数 a little；⑥人 -ed 物 -ing；⑦will/won\'t 后接原形！'], '小练习自查：a harbour 一个港口 / get lost 迷路 / souvenir 纪念品！', 'travel brochure, entrance, get lost, souvenir, make a wish']
    ],
    cards: [
      ['an art gallery vs a harbour / a wetland park', 'Unit 6 地点与冠词', '一个画廊（art 元音音素开头用 an！）/ 一个港口 / 一个湿地公园', 'art 元音开口读，前面冠词必用 an！', 'an art gallery, a harbour, a wetland park'],
      ['walk along vs walk across', '指路介词精准区分', 'walk along（沿着路顺向走）；walk across（横穿马路/桥到另一边）', '顺走 along，横穿 across！', 'Walk along the road. Walk across the road.'],
      ['Could you show me the way to..., please?', '礼貌问路黄金句型', '请问你能告诉我去……的路吗？（Could 后接动词原形 show）', 'show me the way to + 地点！', 'Could you show me the way to the hotel, please?'],
      ['get lost / souvenir / entrance / make a wish', 'Unit 6 Glossary 核心', '迷路 / 纪念品 / 入口处 / 许愿', '逛景点买纪念品 souvenir，看准入口 entrance 别迷路 get lost！', 'get lost, souvenir, entrance, make a wish']
    ],
    q1: ['Turn ______ (左). Walk ______ (沿着) the road and walk ______ (穿过) the bridge. It\'s ______ the right.', ['left; along; across; on', 'left; across; along; in', 'right; along; across; on', 'left; along; across; at'], 0, '导学单指路介词综合', '向左转 Turn left；沿着路 Walk along；穿过桥 Walk across；在右边 on the right！', '【变式纠错】There is ______ art gallery and ______ space museum near the square.', ['a; an', 'an; a', 'an; an', 'a; a'], 1, 'art 元音音素开头用 an，space 辅音音素开头用 a！'],
    q2: ['I ______ to the science museum to watch an ______ tomorrow.', ['will go; experiment', 'go; souvenir', 'will going; experiment', 'won\'t goes; curtain'], 0, 'tomorrow 将来时与词汇', 'tomorrow 用一般将来时 will go；在科学博物馆看实验（an experiment）！', '【变式纠错】Take a ______ with you so that you won\'t ______ in Rainbow City.', ['travel brochure; get lost', 'curtain; make a wish', 'souvenir; lie back', 'stall; pretend'], 0, '带上旅游手册（travel brochure）以免在彩虹城迷路（get lost）！'],
    q3: ['【Unit 2–6 跨单元总检】选出下面语法完全无误的一句话：', ['Everyone are happy at the food fair.', 'This is most expensive souvenir in the shop.', 'Where did you go? I went to the wetland park and bought a few souvenirs.', 'I don\'t like it, too.'], 2, '跨单元易错清单综合排查', 'A 应为 Everyone is；B 漏了 the（the most expensive）；D 否定句应用 either；C 完全正确！', '【变式纠错】She ______ not go to the food market next Saturday. She will ______ a wish by the harbour.', ['will; make', 'will; makes', 'does; make', 'is; making'], 0, 'next Saturday 用一般将来时 will not go 和 will make！'],
    r1: ['礼貌问路“请问你能告诉我去太空博物馆的路吗？”：______ you ______ me the way to the space museum, please?', ['Could; show', 'Could; showing', 'Are; show', 'Do; showed'], 0, 'Could you show me the way', 'Could 后接动词原形 show。'],
    r2: ['He ______ (not go) to the wetland park tomorrow. He will stay at home and read a travel brochure.', ['won\'t go', 'won\'t goes', 'didn\'t go', 'not will go'], 0, 'will 否定式', 'tomorrow 表将来，否定式为 will not go / won\'t go。']
  }
];

export const G5_ENGLISH_FULL_NODES: KnowledgeNode[] = G5_ENGLISH_SPECS.map(buildG5EnglishNode);
