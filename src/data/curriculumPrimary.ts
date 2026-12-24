import type { KnowledgeNode } from '../types/learning';

export const PRIMARY_NODES: KnowledgeNode[] = [
  // ==================== 五年级 · 数学（北师大版） ====================
  {
    id: 'g5-math-1',
    gradeId: 'g5',
    subjectId: 'math',
    unitNumber: 1,
    unitTitle: '第一单元 · 小数除法',
    title: '小数除法的算理与商的近似值',
    subtitle: '商不变规律转化除数、循环小数与“进一法/去尾法”实际应用',
    textbookRef: '北师大版 五年级上册 第一单元',
    estimatedMinutes: 12,
    xpReward: 120,
    keyPoints: ['除数是小数的转化方法', '商的小数点对齐规则', '四舍五入与进一法/去尾法'],
    diagnosticQuestions: [
      {
        id: 'g5m1-d1',
        difficulty: '基础',
        prompt: '计算 4.8 ÷ 0.16 时，为了把除数转化成整数，被除数和除数应同时扩大到原来的多少倍？',
        options: ['10 倍（变成 48 ÷ 1.6）', '100 倍（变成 480 ÷ 16）', '1000 倍（变成 4800 ÷ 160）', '不需要扩大，直接除'],
        answerIndex: 1,
        errorTag: '小数点移动位数错误',
        explanation: '除数 0.16 是两位小数，向右移动两位变成 16（扩大 100 倍），根据商不变规律，被除数 4.8 也要扩大 100 倍，位数不够补 0，变成 480，结果为 30。'
      },
      {
        id: 'g5m1-d2',
        difficulty: '进阶',
        prompt: '科华学校食堂要把 26 千克食用油分装在最多能装 4 千克的油壶里，至少需要准备多少个这样的油壶？',
        options: ['6 个', '6.5 个', '7 个', '8 个'],
        answerIndex: 2,
        errorTag: '进一法与去尾法混淆',
        explanation: '26 ÷ 4 = 6.5（个）。剩下的 2 千克油也需要 1 个油壶装，因此要用“进一法”，至少需要 7 个油壶。'
      }
    ],
    lessonCards: [
      {
        id: 'g5m1-l1',
        badge: '核心概念',
        title: '把“陌生的小数除数”变成“熟悉的整数”',
        content: '计算除数是小数的除法，核心依据是“商不变的规律”：被除数和除数同时乘相同的非零数（10、100、1000…），商不变。',
        highlights: ['第一步：看除数有几位小数', '第二步：把除数和被除数的小数点同时向右移动相同位数', '第三步：被除数位数不够时，在末尾用 0 补足'],
        example: '例：12.6 ÷ 0.28 → 除数两位小数，同时右移两位 → 1260 ÷ 28 = 45。'
      },
      {
        id: 'g5m1-l2',
        badge: '口诀与模型',
        title: '三句口诀秒杀小数除法',
        content: '记住“一看、二移、三对齐”与“装东西进一、做东西去尾”两大实战模型。',
        highlights: ['一看除数小数位，二移两点同右推，三把商点对齐位', '求容器/车辆数量 → 进一法（哪怕余 0.01 也要 +1）', '求裁剪布料/买文具件数 → 去尾法（余料不够做一件就舍去）'],
        example: '用 10 米彩带包装礼盒，每个用 1.6 米：10 ÷ 1.6 = 6.25 → 去尾法，最多包 6 个。'
      },
      {
        id: 'g5m1-l3',
        badge: '典例精析',
        title: '商中间有 0 与循环小数简记',
        content: '竖式计算时，除到哪一位不够商 1，必须在那一位上写 0 占位；循环小数在循环节首尾数字上方点圆点。',
        highlights: ['5.1 ÷ 0.5 = 10.2，注意十位与个位间的 0 不能漏', '10 ÷ 3 = 3.333… 写作 3.3̇（循环节是 3）', '保留两位小数时，要算到小数点后第三位再四舍五入'],
        example: '例：4.28 ÷ 4 = 1.07（十分位 2 不够 4 除，必须商 0 占位！）'
      },
      {
        id: 'g5m1-l4',
        badge: '易错警示',
        title: '警惕 3 个高频失分陷阱',
        content: '南山区五年级期中检测中，小数除法最常见错误集中在小数点漏补零、余数还原错误以及近似值末尾 0 被划掉。',
        highlights: ['陷阱一：5.4 ÷ 0.06 错算成 54 ÷ 6 = 9（正解 540 ÷ 6 = 90）', '陷阱二：求近似数 2.996 保留两位小数是 3.00，末尾的 0 表示精确度不可省略', '陷阱三：小数除法验算用“商 × 原除数 = 原被除数”'],
        example: '检验：0.84 ÷ 0.12 = 7 → 7 × 0.12 = 0.84 ✓'
      }
    ],
    flashcards: [
      {
        id: 'g5m1-f1',
        front: '除数是小数的转化依据',
        phoneticOrHint: '商不变规律',
        back: '除数右移几位变成整数，被除数小数点同步右移几位，不够补 0',
        mnemonic: '除数变整是关键，被除数步调要一致！'
      },
      {
        id: 'g5m1-f2',
        front: '进一法适用场景',
        phoneticOrHint: '实际问题取近似值',
        back: '装油、运货、租车、坐船等“不能落下余量”的场景，有余数就给整数部分 +1',
        mnemonic: '装人装货不落下，哪怕剩一点也得加一！'
      },
      {
        id: 'g5m1-f3',
        front: '去尾法适用场景',
        phoneticOrHint: '实际问题取近似值',
        back: '做衣服、包礼盒、买本子等“余料不够凑成完整一份”的场景，直接舍去小数部分',
        mnemonic: '做衣买物凑不够，小数尾巴全去掉！'
      },
      {
        id: 'g5m1-f4',
        front: '保留两位小数近似值 4.00 能否写成 4？',
        phoneticOrHint: '精确度辨析',
        back: '不能！末尾的 0 代表精确到百分位，必须保留',
        mnemonic: '近似值末尾的 0 是“精度勋章”，不能随便摘掉！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5m1-q1',
        difficulty: '基础',
        prompt: '下面算式中，与 3.6 ÷ 0.24 的商相等的是哪一个？',
        options: ['36 ÷ 24', '360 ÷ 24', '0.36 ÷ 24', '360 ÷ 2.4'],
        answerIndex: 1,
        errorTag: '商不变规律应用错误',
        explanation: '被除数 3.6 和除数 0.24 同时扩大 100 倍，得到 360 ÷ 24 = 15。',
        variant: {
          id: 'g5m1-q1-v',
          prompt: '【变式纠错】与 7.2 ÷ 0.09 的商相等的算式是？',
          options: ['72 ÷ 9', '720 ÷ 9', '720 ÷ 90', '7.2 ÷ 9'],
          answerIndex: 1,
          explanation: '0.09 扩大 100 倍是 9，7.2 扩大 100 倍是 720，故为 720 ÷ 9 = 80。'
        }
      },
      {
        id: 'g5m1-q2',
        difficulty: '进阶',
        prompt: '李嘉英用 25 米丝带为班级装饰手工花，每朵花需要 1.8 米丝带，她最多可以做出多少朵完整的手工花？',
        options: ['13 朵', '13.8 朵', '14 朵', '15 朵'],
        answerIndex: 0,
        errorTag: '进一法与去尾法混淆',
        explanation: '25 ÷ 1.8 = 13.888…，剩下的丝带不够做第 14 朵完整的花，应用去尾法，最多 13 朵。',
        variant: {
          id: 'g5m1-q2-v',
          prompt: '【变式纠错】每套书 14.5 元，带 100 元最多可以买多少套？',
          options: ['6 套', '6.9 套', '7 套', '8 套'],
          answerIndex: 0,
          explanation: '100 ÷ 14.5 ≈ 6.896，不够买第 7 套，去尾法得 6 套。'
        }
      },
      {
        id: 'g5m1-q3',
        difficulty: '拓展',
        prompt: '已知 2.995 保留两位小数的近似值，正确的是哪一项？',
        options: ['2.99', '3', '3.0', '3.00'],
        answerIndex: 3,
        errorTag: '近似值保留位数漏零',
        explanation: '看千分位是 5，向百分位进 1，连续进位得 3.00；保留两位小数必须写出两个 0。',
        variant: {
          id: 'g5m1-q3-v',
          prompt: '【变式纠错】把 6.998 精确到百分位，结果应写作？',
          options: ['6.99', '7', '7.0', '7.00'],
          answerIndex: 3,
          explanation: '精确到百分位即保留两位小数，千分位 8 进 1 得 7.00。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5m1-r1',
        difficulty: '基础',
        prompt: '【终极验收】计算 6.3 ÷ 0.07 的结果是？',
        options: ['0.9', '9', '90', '900'],
        answerIndex: 2,
        errorTag: '小数点移位漏补零',
        explanation: '同时扩大 100 倍化为 630 ÷ 7 = 90。'
      },
      {
        id: 'g5m1-r2',
        difficulty: '进阶',
        prompt: '【终极验收】五年级研学共有 142 名师生，每辆大巴限坐 40 人，至少要租几辆大巴？',
        options: ['3 辆', '3.55 辆', '4 辆', '5 辆'],
        answerIndex: 2,
        errorTag: '进一法应用',
        explanation: '142 ÷ 40 = 3.55，余下 22 人仍需 1 辆大巴，进一法得 4 辆。'
      }
    ]
  },
  {
    id: 'g5-math-2',
    gradeId: 'g5',
    subjectId: 'math',
    unitNumber: 3,
    unitTitle: '第三单元 · 倍数与因数',
    title: '2、3、5 的倍数特征与质数合数',
    subtitle: '快速判别整除性、区分奇数偶数与质数合数，攻克数论启蒙关',
    textbookRef: '北师大版 五年级上册 第三单元',
    estimatedMinutes: 12,
    xpReward: 130,
    keyPoints: ['2/5 看个位，3 看各位数字和', '质数与合数的定义', '1 既不是质数也不是合数，2 是唯一偶质数'],
    diagnosticQuestions: [
      {
        id: 'g5m2-d1',
        difficulty: '基础',
        prompt: '下列哪个数既是 2 和 5 的倍数，又是 3 的倍数？',
        options: ['45', '70', '120', '105'],
        answerIndex: 2,
        errorTag: '公倍数特征遗漏',
        explanation: '既是 2 又是 5 的倍数个位必须是 0；各位数字和 1+2+0=3 是 3 的倍数，故 120 满足。'
      },
      {
        id: 'g5m2-d2',
        difficulty: '进阶',
        prompt: '关于质数与合数，下面说法正确的是？',
        options: ['所有的奇数都是质数', '所有的偶数都是合数', '2 是最小的质数，也是唯一的偶质数', '1 是最小的质数'],
        answerIndex: 2,
        errorTag: '质数合数特例混淆',
        explanation: '9 是奇数但它是合数；2 是偶数却是质数；1 只有一个因数，既不是质数也不是合数。'
      }
    ],
    lessonCards: [
      {
        id: 'g5m2-l1',
        badge: '核心概念',
        title: '因数与倍数是“互相依存”的好朋友',
        content: '在非零自然数乘法 a × b = c 中，a 和 b 是 c 的因数，c 是 a 和 b 的倍数。不能单独说“12 是倍数”，要说“12 是 3 的倍数”。',
        highlights: ['一个数的最小因数是 1，最大因数是它本身', '一个数的最小倍数是它本身，没有最大倍数', '找因数要一对一对找，不重不漏'],
        example: '24 的因数：(1,24), (2,12), (3,8), (4,6)，共 8 个。'
      },
      {
        id: 'g5m2-l2',
        badge: '口诀与模型',
        title: '2、3、5 倍数判别“闪电法”',
        content: '不用做除法，一眼就能看穿一个数能不能被 2、3、5 整除！',
        highlights: ['2 的倍数：个位是 0、2、4、6、8（偶数）', '5 的倍数：个位是 0 或 5', '3 的倍数：各个数位上的数字之和是 3 的倍数', '同时是 2、3、5 的倍数：个位必为 0，且各位和是 3 的倍数（即 30 的倍数）'],
        example: '判断 4□2 是 3 的倍数：4 + 2 = 6，□ 可填 0、3、6、9。'
      },
      {
        id: 'g5m2-l3',
        badge: '典例精析',
        title: '20 以内的质数“顺口溜”',
        content: '质数只有 1 和它本身两个因数；合数至少有 3 个因数。牢记 20 以内的 8 个质数能大幅提速！',
        highlights: ['2、3、5、7、11、13、17、19（共 8 个）', '口诀：二三五七和十一，十三后面是十七，还有十九别忘记', '4 是最小的合数，2 是最小的质数'],
        example: '把 30 写成两个质数的和：30 = 7 + 23 = 11 + 19 = 13 + 17。'
      },
      {
        id: 'g5m2-l4',
        badge: '易错警示',
        title: '避开四大数论“文字陷阱”',
        content: '判断题最爱拿 1、2、9、15 来设坑，一定要记牢这四个“关键数字”。',
        highlights: ['1 既不是质数，也不是合数', '2 是偶数里唯一的质数', '9 和 15 是奇数但不是质数（都是合数）', '两个质数相加不一定得偶数（如 2 + 3 = 5）'],
        example: '看到“所有质数都是奇数”直接判 ✕（反例：2）！'
      }
    ],
    flashcards: [
      {
        id: 'g5m2-f1',
        front: '3 的倍数判别特征',
        phoneticOrHint: '数位和法则',
        back: '各个数位上的数字相加之和是 3 的倍数',
        mnemonic: '2和5看尾巴（个位），3要全家加一加！'
      },
      {
        id: 'g5m2-f2',
        front: '1 是质数还是合数？',
        phoneticOrHint: '必考特例',
        back: '既不是质数，也不是合数（因为它只有 1 个因数）',
        mnemonic: '质数两因数，合数三起步，光杆司令 1 哪边都不住！'
      },
      {
        id: 'g5m2-f3',
        front: '20 以内的 8 个质数',
        phoneticOrHint: '必背清单',
        back: '2、3、5、7、11、13、17、19',
        mnemonic: '二三五七和十一，十三十七与十九！'
      },
      {
        id: 'g5m2-f4',
        front: '最小的质数与最小的合数之和',
        phoneticOrHint: '经典填空题',
        back: '2 + 4 = 6',
        mnemonic: '最小质数是 2，最小合数是 4，合起来是 6！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5m2-q1',
        difficulty: '基础',
        prompt: '要使三位数 5□4 是 3 的倍数，□ 里最大可以填数字几？',
        options: ['6', '7', '8', '9'],
        answerIndex: 3,
        errorTag: '3的倍数数位和计算失误',
        explanation: '5 + 4 = 9，已是 3 的倍数，故 □ 可填 0、3、6、9，最大填 9。',
        variant: {
          id: 'g5m2-q1-v',
          prompt: '【变式纠错】要使 7□2 是 3 的倍数，□ 里最小可以填？',
          options: ['0', '1', '2', '3'],
          answerIndex: 0,
          explanation: '7 + 2 = 9，填 0 后 7+0+2=9 仍是 3 的倍数，最小填 0。'
        }
      },
      {
        id: 'g5m2-q2',
        difficulty: '进阶',
        prompt: '下列四组数中，全部都是质数的一组是？',
        options: ['2, 5, 9, 13', '3, 7, 11, 19', '1, 3, 5, 7', '2, 13, 15, 17'],
        answerIndex: 1,
        errorTag: '混淆1/9/15与质数',
        explanation: 'A 中 9 是合数；C 中 1 不是质数；D 中 15 是合数；只有 B 全为质数。',
        variant: {
          id: 'g5m2-q2-v',
          prompt: '【变式纠错】在 11、15、17、21、23 中，质数有几个？',
          options: ['2 个', '3 个', '4 个', '5 个'],
          answerIndex: 1,
          explanation: '11、17、23 是质数；15=3×5、21=3×7 是合数，共 3 个。'
        }
      },
      {
        id: 'g5m2-q3',
        difficulty: '拓展',
        prompt: '一个两位数同时是 2、3、5 的倍数，这个两位数最大是多少？',
        options: ['60', '75', '90', '96'],
        answerIndex: 2,
        errorTag: '多条件公倍数筛选',
        explanation: '同时是 2、3、5 的倍数就是 30 的倍数，两位数中最大的是 90。',
        variant: {
          id: 'g5m2-q3-v',
          prompt: '【变式纠错】同时是 2、3、5 的倍数的最小三位数是？',
          options: ['100', '105', '120', '150'],
          answerIndex: 2,
          explanation: '30 × 4 = 120，个位为 0 且 1+2+0=3 是 3 的倍数。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5m2-r1',
        difficulty: '基础',
        prompt: '【终极验收】最小的质数与最小的合数的积是多少？',
        options: ['4', '6', '8', '10'],
        answerIndex: 2,
        errorTag: '质数合数最值概念',
        explanation: '最小质数是 2，最小合数是 4，2 × 4 = 8。'
      },
      {
        id: 'g5m2-r2',
        difficulty: '进阶',
        prompt: '【终极验收】一个四位数 234□ 既是 2 的倍数又是 3 的倍数，□ 里可以填？',
        options: ['0 或 6', '3 或 9', '2 或 8', '只能填 0'],
        answerIndex: 0,
        errorTag: '2与3公倍数综合判断',
        explanation: '2+3+4=9 已是 3 的倍数，□ 需为 3 的倍数（0,3,6,9）且为偶数，故可填 0 或 6。'
      }
    ]
  },
  {
    id: 'g5-math-3',
    gradeId: 'g5',
    subjectId: 'math',
    unitNumber: 4,
    unitTitle: '第四单元 · 多边形的面积',
    title: '平行四边形、三角形与梯形面积推导',
    subtitle: '运用割补转化思想掌握面积公式与等底等高几何关系',
    textbookRef: '北师大版 五年级上册 第四单元',
    estimatedMinutes: 14,
    xpReward: 140,
    keyPoints: ['平行四边形 S=ah', '三角形 S=ah÷2（必除以2）', '梯形 S=(a+b)h÷2 及逆求高'],
    diagnosticQuestions: [
      {
        id: 'g5m3-d1',
        difficulty: '基础',
        prompt: '一个三角形的底是 10 厘米，对应的高是 6 厘米，它的面积是多少平方厘米？',
        options: ['60 平方厘米', '30 平方厘米', '16 平方厘米', '20 平方厘米'],
        answerIndex: 1,
        errorTag: '三角形面积忘记除以2',
        explanation: '三角形面积 = 底 × 高 ÷ 2 = 10 × 6 ÷ 2 = 30（平方厘米）。'
      },
      {
        id: 'g5m3-d2',
        difficulty: '进阶',
        prompt: '一个梯形面积是 36 平方分米，上底 4 分米，下底 8 分米，它的高是多少分米？',
        options: ['3 分米', '4 分米', '6 分米', '9 分米'],
        answerIndex: 2,
        errorTag: '已知面积反求高忘记乘2',
        explanation: '由 S=(a+b)h÷2 得 h = 2S ÷ (a+b) = 72 ÷ 12 = 6（分米）。'
      }
    ],
    lessonCards: [
      {
        id: 'g5m3-l1',
        badge: '核心概念',
        title: '核心数学思想：化新为旧的“转化法”',
        content: '小学几何面积公式都来源于长方形！平行四边形沿高剪拼成长方形，两个完全一样的三角形/梯形拼成平行四边形。',
        highlights: ['平行四边形：S = a × h（底和高必须互相垂直对应！）', '三角形：S = a × h ÷ 2', '梯形：S = (a + b) × h ÷ 2'],
        example: '等底等高的三角形面积，正好是平行四边形面积的一半。'
      },
      {
        id: 'g5m3-l2',
        badge: '口诀与模型',
        title: '已知面积反求底或高，先“乘 2”再除！',
        content: '三角形和梯形正向求面积要“÷ 2”，所以反向求底或高时，一定要先给面积“× 2”！',
        highlights: ['三角形反求高：h = 2S ÷ a', '梯形反求高：h = 2S ÷ (a + b)', '梯形反求下底：b = 2S ÷ h - a'],
        example: '例：三角形面积 24，底 8，高 = 24 × 2 ÷ 8 = 6。'
      },
      {
        id: 'g5m3-l3',
        badge: '典例精析',
        title: '“拉动长方形框架”变与不变',
        content: '把木条钉成的长方形拉成平行四边形：四条边长度没变，所以周长不变；高变矮了，所以面积变小！',
        highlights: ['长方形 → 拉斜成平行四边形：周长不变，面积变小', '平行四边形 → 沿高剪拼成长方形：面积不变，周长变小'],
        example: '南山区期末高频选择题：拉框面积变小，剪拼面积不变！'
      },
      {
        id: 'g5m3-l4',
        badge: '易错警示',
        title: '底与高必须“找对搭档”',
        content: '平行四边形有两组不同的底和高，相乘时一定要找互相垂直的那一对！',
        highlights: ['直角三角形两条直角边互为底和高，别拿斜边乱乘', '单位不统一时（如米和厘米）务必先换算再计算'],
        example: '底 8cm 对应高 5cm，另一条底 10cm 对应高 4cm：8×5 = 10×4 = 40cm²。'
      }
    ],
    flashcards: [
      {
        id: 'g5m3-f1',
        front: '三角形面积公式与反求高公式',
        phoneticOrHint: '正向除2，反向乘2',
        back: 'S = a × h ÷ 2；反求高 h = 2S ÷ a',
        mnemonic: '正算面积别忘除2，反求底高先把面积乘2！'
      },
      {
        id: 'g5m3-f2',
        front: '梯形面积公式',
        phoneticOrHint: '拼成平行四边形',
        back: 'S = (上底 + 下底) × 高 ÷ 2',
        mnemonic: '上下底牵手乘以高，一分为二刚刚好！'
      },
      {
        id: 'g5m3-f3',
        front: '长方形木框拉成平行四边形后周长和面积怎么变？',
        phoneticOrHint: '拉框模型',
        back: '周长不变，高变短所以面积变小',
        mnemonic: '拉框边不变，高矮面积减！'
      },
      {
        id: 'g5m3-f4',
        front: '同底等高的两个三角形面积关系',
        phoneticOrHint: '等积变形',
        back: '面积一定相等，但形状不一定相同',
        mnemonic: '底同高同，面积必同！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5m3-q1',
        difficulty: '基础',
        prompt: '一个直角三角形三条边分别是 3cm、4cm、5cm，它的面积是多少？',
        options: ['12 cm²', '10 cm²', '6 cm²', '7.5 cm²'],
        answerIndex: 2,
        errorTag: '底高未找对应垂直边',
        explanation: '直角三角形最长边 5cm 是斜边，两条直角边 3cm 和 4cm 互为底和高，面积 = 3 × 4 ÷ 2 = 6 cm²。',
        variant: {
          id: 'g5m3-q1-v',
          prompt: '【变式纠错】直角三角形三边为 6cm、8cm、10cm，面积是？',
          options: ['48 cm²', '40 cm²', '30 cm²', '24 cm²'],
          answerIndex: 3,
          explanation: '两条直角边为 6cm 和 8cm，面积 = 6 × 8 ÷ 2 = 24 cm²。'
        }
      },
      {
        id: 'g5m3-q2',
        difficulty: '进阶',
        prompt: '一个平行四边形和一个三角形等底等高，如果平行四边形面积是 48 cm²，那么三角形面积是？',
        options: ['96 cm²', '48 cm²', '24 cm²', '12 cm²'],
        answerIndex: 2,
        errorTag: '等底等高倍数关系混淆',
        explanation: '等底等高时，三角形面积是平行四边形面积的一半：48 ÷ 2 = 24 cm²。',
        variant: {
          id: 'g5m3-q2-v',
          prompt: '【变式纠错】等底等高的三角形面积比平行四边形少 18 cm²，三角形面积是？',
          options: ['9 cm²', '18 cm²', '36 cm²', '27 cm²'],
          answerIndex: 1,
          explanation: '平行四边形面积是三角形的 2 倍，差值正好等于 1 份三角形面积 = 18 cm²。'
        }
      },
      {
        id: 'g5m3-q3',
        difficulty: '拓展',
        prompt: '一个三角形面积是 42 m²，底是 12 m，这条底对应的高是多少米？',
        options: ['3.5 m', '7 m', '14 m', '6 m'],
        answerIndex: 1,
        errorTag: '反求高漏乘2',
        explanation: 'h = 2S ÷ a = 42 × 2 ÷ 12 = 7（米）。',
        variant: {
          id: 'g5m3-q3-v',
          prompt: '【变式纠错】梯形面积 50 cm²，高 5 cm，上底 8 cm，下底是多少 cm？',
          options: ['12 cm', '10 cm', '2 cm', '14 cm'],
          answerIndex: 0,
          explanation: '上底 + 下底 = 2 × 50 ÷ 5 = 20 cm，下底 = 20 - 8 = 12 cm。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5m3-r1',
        difficulty: '基础',
        prompt: '【终极验收】把一个长方形框架拉成平行四边形后，下列说法正确的是？',
        options: ['周长变大，面积不变', '周长不变，面积变小', '周长变小，面积不变', '周长和面积都不变'],
        answerIndex: 1,
        errorTag: '拉框几何特征',
        explanation: '四条边长度不变故周长不变，高变短故面积变小。'
      },
      {
        id: 'g5m3-r2',
        difficulty: '进阶',
        prompt: '【终极验收】一块梯形菜地上底 6 米、下底 10 米、高 5 米，面积是多少平方米？',
        options: ['80 平方米', '40 平方米', '30 平方米', '50 平方米'],
        answerIndex: 1,
        errorTag: '梯形面积计算',
        explanation: 'S = (6 + 10) × 5 ÷ 2 = 40（平方米）。'
      }
    ]
  },
  {
    id: 'g5-math-4',
    gradeId: 'g5',
    subjectId: 'math',
    unitNumber: 5,
    unitTitle: '第五单元 · 分数的意义与性质',
    title: '分数基本性质、约分通分与大小比较',
    subtitle: '打通分数、除法与小数的内在联系，精通最大公因数与最小公倍数',
    textbookRef: '北师大版 五年级上册 第五单元',
    estimatedMinutes: 14,
    xpReward: 150,
    keyPoints: ['单位“1”与分数单位', '分数基本性质（同乘除非零数）', '最简分数约分与通分比大小'],
    diagnosticQuestions: [
      {
        id: 'g5m4-d1',
        difficulty: '基础',
        prompt: '把 3 米长的绳子平均分成 5 段，每段占全长的（  ），每段长（  ）米。',
        options: ['1/5，3/5', '3/5，1/5', '1/3，3/5', '1/5，1/3'],
        answerIndex: 0,
        errorTag: '分率与具体数量混淆',
        explanation: '求每段占全长的几分之几把全长看作“1”，1 ÷ 5 = 1/5；求具体长度用总长 3 ÷ 5 = 3/5 米。'
      },
      {
        id: 'g5m4-d2',
        difficulty: '进阶',
        prompt: '把分数 3/8 的分子加上 6，要使分数的大小不变，分母应该怎么变化？',
        options: ['加上 6', '加上 16', '乘 2', '加上 12'],
        answerIndex: 1,
        errorTag: '分子分母同加误区',
        explanation: '分子 3 + 6 = 9，相当于分子乘 3；分母也要乘 3 变成 24，即 8 + 16 = 24，应加上 16！'
      }
    ],
    lessonCards: [
      {
        id: 'g5m4-l1',
        badge: '核心概念',
        title: '一眼分清“带单位”与“不带单位”的分数',
        content: '这是五年级最爱考的黄金考点：没单位问分率（用 1 ÷ 份数），有单位问具体量（用 总量 ÷ 份数）。',
        highlights: ['每份占整体的几分之几 = 1 ÷ 总份数（无单位）', '每份具体是多少 = 总数量 ÷ 总份数（有单位）', '分数与除法的关系：a ÷ b = a/b（b ≠ 0）'],
        example: '把 4 千克糖平均分给 5 人：每人分得总数的 1/5，每人分得 4/5 千克。'
      },
      {
        id: 'g5m4-l2',
        badge: '口诀与模型',
        title: '分数的基本性质：乘除不变，加减不行！',
        content: '分数的分子和分母同时乘或除以相同的数（0 除外），分数的大小不变。遇到“分子加几”题，必须先转换成“乘几”！',
        highlights: ['步骤一：算新分子 = 原分子 + 加上的数', '步骤二：算扩大倍数 = 新分子 ÷ 原分子', '步骤三：分母乘同样倍数，再减原分母即得应加的数'],
        example: '2/5 分子加 4 → 变成 6（×3）→ 分母 5×3=15 → 分母应加 10。'
      },
      {
        id: 'g5m4-l3',
        badge: '典例精析',
        title: '约分与通分双剑合璧',
        content: '约分用分子分母的“最大公因数”化为最简分数；通分用两个分母的“最小公倍数”作公分母比较大小。',
        highlights: ['约分：24/36 同时除以最大公因数 12 → 2/3', '通分比较 5/6 和 7/9：最小公倍数 18 → 15/18 > 14/18', '分子相同时，分母越小分数值越大'],
        example: '比较 3/4 和 5/7：通分为 21/28 > 20/28，所以 3/4 > 5/7。'
      },
      {
        id: 'g5m4-l4',
        badge: '易错警示',
        title: '真分数、假分数与带分数边界',
        content: '分子等于分母的分数（如 5/5）是假分数而不是真分数！所有假分数都大于或等于 1。',
        highlights: ['真分数 < 1（分子 < 分母）', '假分数 ≥ 1（分子 ≥ 分母）', '最简分数要求分子分母只有公因数 1'],
        example: '以 7 为分母的最大真分数是 6/7，最小假分数是 7/7。'
      }
    ],
    flashcards: [
      {
        id: 'g5m4-f1',
        front: '无单位求分率 vs 有单位求具体量',
        phoneticOrHint: '黄金区分法',
        back: '无单位：1 ÷ 份数；有单位：总数量 ÷ 份数',
        mnemonic: '没单位找 1 除，有单位找总量除！'
      },
      {
        id: 'g5m4-f2',
        front: '分子加数求分母怎么变？',
        phoneticOrHint: '分数基本性质',
        back: '先算出分子扩大了几倍，分母同步扩大相同倍数，绝不能直接同加！',
        mnemonic: '加法陷阱别上当，换成倍数最稳当！'
      },
      {
        id: 'g5m4-f3',
        front: '约分找什么？通分找什么？',
        phoneticOrHint: '公因数 vs 公倍数',
        back: '约分找最大公因数，通分找最小公倍数',
        mnemonic: '约分变小找公因，通分对齐找公倍！'
      },
      {
        id: 'g5m4-f4',
        front: '6/6 是真分数还是假分数？',
        phoneticOrHint: '边界判断',
        back: '假分数（分子大于或等于分母的分数都是假分数）',
        mnemonic: '分子大于等于分母，都是假分数！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5m4-q1',
        difficulty: '基础',
        prompt: '把 2 千克苹果平均分成 7 份，每份重多少千克？',
        options: ['1/7 千克', '2/7 千克', '7/2 千克', '1/2 千克'],
        answerIndex: 1,
        errorTag: '分率与具体量混淆',
        explanation: '题目带有单位“千克”，求具体重量：总重量 2 ÷ 7 = 2/7 千克。',
        variant: {
          id: 'g5m4-q1-v',
          prompt: '【变式纠错】把 5 米长的彩带平均剪成 8 段，每段占全长的？',
          options: ['5/8', '1/8', '8/5', '1/5'],
          answerIndex: 1,
          explanation: '无单位求占比（分率），把全长看作 1，1 ÷ 8 = 1/8。'
        }
      },
      {
        id: 'g5m4-q2',
        difficulty: '进阶',
        prompt: '把 4/9 的分母加上 18，要使分数大小不变，分子应加上？',
        options: ['18', '12', '8', '4'],
        answerIndex: 2,
        errorTag: '分数基本性质误用同加',
        explanation: '分母 9 + 18 = 27（扩大到原来 3 倍），分子 4 × 3 = 12，需加上 12 - 4 = 8。',
        variant: {
          id: 'g5m4-q2-v',
          prompt: '【变式纠错】把 5/6 的分子加上 10，要使大小不变，分母应加上？',
          options: ['10', '12', '18', '6'],
          answerIndex: 1,
          explanation: '分子 5+10=15（×3），分母 6×3=18，应加上 18-6=12。'
        }
      },
      {
        id: 'g5m4-q3',
        difficulty: '拓展',
        prompt: '将 18/24 约分成最简分数后，它的分数单位是？',
        options: ['1/24', '1/12', '1/8', '1/4'],
        answerIndex: 3,
        errorTag: '未约至最简分数',
        explanation: '18 和 24 的最大公因数是 6，约分得 3/4，分母是 4，故分数单位是 1/4。',
        variant: {
          id: 'g5m4-q3-v',
          prompt: '【变式纠错】下面哪个分数是最简分数？',
          options: ['9/15', '14/21', '11/17', '12/18'],
          answerIndex: 2,
          explanation: '11 和 17 互质，公因数只有 1，因此 11/17 是最简分数。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5m4-r1',
        difficulty: '基础',
        prompt: '【终极验收】比较 5/8 和 7/12 的大小，正确的是？',
        options: ['5/8 > 7/12', '5/8 < 7/12', '5/8 = 7/12', '无法比较'],
        answerIndex: 0,
        errorTag: '通分比大小',
        explanation: '公分母为 24：5/8 = 15/24，7/12 = 14/24，故 5/8 > 7/12。'
      },
      {
        id: 'g5m4-r2',
        difficulty: '进阶',
        prompt: '【终极验收】把 3/7 的分子加上 9，要使分数值不变，分母应？',
        options: ['加上 9', '乘 3', '加上 21', '加上 14'],
        answerIndex: 2,
        errorTag: '分数基本性质',
        explanation: '分子 3 + 9 = 12（×4），分母 7 × 4 = 28，应加上 28 - 7 = 21。'
      }
    ]
  },

  // ==================== 五年级 · 语文（部编统编版） ====================
  {
    id: 'g5-chinese-1',
    gradeId: 'g5',
    subjectId: 'chinese',
    unitNumber: 1,
    unitTitle: '第一单元 · 万物有灵（借物抒情）',
    title: '《白鹭》《落花生》借物喻人与对比写法',
    subtitle: '品味郭沫若诗化语言与许地山“借物喻人”的表达智慧',
    textbookRef: '部编版 五年级上册 第一单元',
    estimatedMinutes: 11,
    xpReward: 120,
    keyPoints: ['借助具体事物抒发感情', '对比手法突出事物特点', '体会“人要做有用的人”深层主旨'],
    diagnosticQuestions: [
      {
        id: 'g5c1-d1',
        difficulty: '基础',
        prompt: '《落花生》一文中，父亲拿花生与桃子、石榴、苹果作对比，主要是为了突出花生怎样的品质？',
        options: ['味道比水果更香甜', '价格更便宜', '朴实无华、默默奉献、不图虚名', '生长速度非常快'],
        answerIndex: 2,
        errorTag: '对比作用理解偏差',
        explanation: '桃子、石榴、苹果把果实高挂枝头，而花生埋在地底，通过对比突出了花生虽不好看却很有用、默默奉献的可贵品质。'
      },
      {
        id: 'g5c1-d2',
        difficulty: '进阶',
        prompt: '郭沫若在《白鹭》开头写道“白鹭是一首精巧的诗”，这句话在全文结构上起到什么作用？',
        options: ['承上启下', '总领全文、奠定赞美基调', '设置悬念', '总结全篇'],
        answerIndex: 1,
        errorTag: '首句结构作用判断失误',
        explanation: '开篇点题，运用比喻总领全文，并与结尾“白鹭实在是一首诗，一首韵在骨子里的散文诗”首尾呼应。'
      }
    ],
    lessonCards: [
      {
        id: 'g5c1-l1',
        badge: '核心概念',
        title: '什么是“借物抒情 / 借物喻人”？',
        content: '本单元语文要素是“初步了解课文借助具体事物抒发感情的方法”。作者表面写物，实则赞美一类人的高尚品格或寄托思乡之情。',
        highlights: ['《白鹭》：借白鹭外形与觅食、栖息、低飞三幅画，抒发对平凡之美的赞叹', '《落花生》：借花生埋于土中，喻指默默奉献、做有用之人', '《桂花雨》：借摇桂花的童年记忆，抒发浓浓的思乡情怀'],
        example: '答题公式：本文借【具体事物】的【特点】，赞美/抒发了【人物品质/作者情感】。'
      },
      {
        id: 'g5c1-l2',
        badge: '口诀与模型',
        title: '阅读理解“对比手法”高分模板',
        content: '五年级现代文阅读常考“为什么要写白鹤/朱鹭，或桃子/石榴？”按“三步走”作答稳拿满分！',
        highlights: ['第一步：点明手法（运用了对比的写作手法）', '第二步：指出对象（将 A 与 B 进行对比）', '第三步：揭示效果（鲜明突出了 A 的……特点，表达了作者的……情感）'],
        example: '《白鹭》拿白鹤、朱鹭、苍鹭对比，突出白鹭“色素的配合，身段的大小，一切都很适宜”。'
      },
      {
        id: 'g5c1-l3',
        badge: '典例精析',
        title: '精读名句赏析与“首尾呼应”',
        content: '《白鹭》结尾说“白鹭实在是一首诗，一首韵在骨子里的散文诗”，与开头遥相呼应，情感层层升华。',
        highlights: ['“精巧的诗”侧重外形匀称美', '“韵在骨子里的散文诗”侧重内在神韵美', '结构上首尾呼应，使文章浑然一体'],
        example: '品词技巧：抓关键词（如“适宜”“韵在骨子里”），结合修辞谈美感。'
      },
      {
        id: 'g5c1-l4',
        badge: '易错警示',
        title: '多音字与易错字精准排雷',
        content: '南山区单元检测高频字词辨析，注意区分形近字和语境读音。',
        highlights: ['“便宜”在“花生的价钱便宜”中读 pián yi，在“方便”中读 biàn', '“榨油”的“榨”是木字旁，“爱慕”的“慕”下方是“小”多一点（⺗）', '“吩咐”不要漏掉口字旁'],
        example: '记法：爱慕用心不用心？心字底变小加点（慕）！'
      }
    ],
    flashcards: [
      {
        id: 'g5c1-f1',
        front: '《白鹭》三幅优美画面',
        phoneticOrHint: '课文结构记忆',
        back: '水田钓鱼图、枝头独立（望哨）图、黄昏低飞图',
        mnemonic: '一钓、二立、三低飞，画中有诗白鹭美！'
      },
      {
        id: 'g5c1-f2',
        front: '《落花生》中心句',
        phoneticOrHint: '必背名言',
        back: '人要做有用的人，不要做只讲体面，而对别人没有好处的人。',
        mnemonic: '有用胜体面，落花生精神记心间！'
      },
      {
        id: 'g5c1-f3',
        front: '对比手法答题三步公式',
        phoneticOrHint: '阅读提分法宝',
        back: '①点手法（对比）→ ②明对象（A与B）→ ③析效果（突出特点+表达情感）',
        mnemonic: '手法 + 对象 + 突出情感，三步答全不丢分！'
      },
      {
        id: 'g5c1-f4',
        front: '“便宜”一词的两种读音与含义',
        phoneticOrHint: '高频多音字',
        back: 'pián yi（价钱低）；biàn yí（方便合适，如便宜行事）',
        mnemonic: '买东西便宜读 pián，做事方便读 biàn！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5c1-q1',
        difficulty: '基础',
        prompt: '下列词语中，字形完全正确的一组是？',
        options: ['精巧  爱幕  吩咐', '恩惠  懂得  榨油', '白鹤  兼直  韵味', '缠绕  浸入  茅停'],
        answerIndex: 1,
        errorTag: '形近字误写',
        explanation: 'A“爱幕”应为“爱慕”；C“兼直”应为“简直”；D“茅停”应为“茅亭”；B 全部正确。',
        variant: {
          id: 'g5c1-q1-v',
          prompt: '【变式纠错】选出没有错别字的一项：',
          options: ['配合  适宜  寻常', '镜匣  望哨  播中', '浇水  矮小  茅停', '萝框  糕饼  婆婆'],
          answerIndex: 0,
          explanation: 'B 应为“播种”；C 应为“茅亭”；D 应为“箩筐”；只有 A 全部正确。'
        }
      },
      {
        id: 'g5c1-q2',
        difficulty: '进阶',
        prompt: '《桂花雨》中母亲说：“这里的桂花再香，也比不上家乡院子里的桂花。”这句话表达了什么情感？',
        options: ['外地桂花品种不好', '母亲年纪大了嗅觉退化', '通过对比，表达母亲对家乡深深的眷恋与思念', '说明家乡的气候更适合种桂花'],
        answerIndex: 2,
        errorTag: '句子深层情感理解浅层化',
        explanation: '不是桂花本身香味不同，而是“月是故乡明”般的思乡之情，家乡的桂花承载着回忆与亲情。',
        variant: {
          id: 'g5c1-q2-v',
          prompt: '【变式纠错】与“这里的桂花再香，也比不上家乡院子里的桂花”情感最相近的诗句是？',
          options: ['春风又绿江南岸', '露从今夜白，月是故乡明', '白日依山尽', '欲把西湖比西子'],
          answerIndex: 1,
          explanation: '杜甫“月是故乡明”同样以故乡之物最美来抒发浓烈思乡之情。'
        }
      },
      {
        id: 'g5c1-q3',
        difficulty: '拓展',
        prompt: '下面关于《白鹭》的写法赏析，不准确的一项是？',
        options: ['首尾呼应，把白鹭比作“诗”', '通过与白鹤、朱鹭对比，突出白鹭身段色素适宜', '全文运用大量华丽辞藻和排比句来堆砌赞美', '描绘了钓鱼、望哨、低飞三幅优美画面'],
        answerIndex: 2,
        errorTag: '文章语言风格判断错误',
        explanation: '《白鹭》语言凝练、素雅、含蓄而富有诗意，并非“华丽辞藻堆砌”。',
        variant: {
          id: 'g5c1-q3-v',
          prompt: '【变式纠错】《落花生》详略安排的特点是？',
          options: ['详写种花生和收花生，略写议花生', '略写种、收、尝花生，详写议花生', '平均分配篇幅', '只写吃花生的过程'],
          answerIndex: 1,
          explanation: '文章主旨在于借花生谈做人道理，因此“议花生”写得最详细，突出中心。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5c1-r1',
        difficulty: '基础',
        prompt: '【终极验收】“借物喻人”最典型的课文是本单元的哪一篇？',
        options: ['《落花生》', '《搭石》', '《太阳》', '《猎人海力布》'],
        answerIndex: 0,
        errorTag: '表现手法识别',
        explanation: '《落花生》借默默埋于地下生长的花生，比喻不图虚名、默默奉献的人。'
      },
      {
        id: 'g5c1-r2',
        difficulty: '进阶',
        prompt: '【终极验收】《白鹭》开头写“是一首精巧的诗”，结尾写“是一首韵在骨子里的散文诗”，这种结构叫？',
        options: ['倒叙', '首尾呼应', '插叙', '欲扬先抑'],
        answerIndex: 1,
        errorTag: '谋篇布局识别',
        explanation: '开头与结尾内容相照应，即为首尾呼应，深化赞美之情。'
      }
    ]
  },
  {
    id: 'g5-chinese-2',
    gradeId: 'g5',
    subjectId: 'chinese',
    unitNumber: 5,
    unitTitle: '第五单元 · 说明文阅读方法',
    title: '说明方法辨析与语言准确性（《太阳》《松鼠》）',
    subtitle: '掌握列数字、举例子、作比较、打比方四大说明方法及答题规范',
    textbookRef: '部编版 五年级上册 第五单元',
    estimatedMinutes: 12,
    xpReward: 130,
    keyPoints: ['列数字/作比较/打比方/举例子', '说明文语言的准确性（“大约/左右”能否删）', '平实说明与文艺说明风格对比'],
    diagnosticQuestions: [
      {
        id: 'g5c2-d1',
        difficulty: '基础',
        prompt: '“约一百三十万个地球的体积才能抵得上一个太阳。”这句话主要运用了哪两种说明方法？',
        options: ['打比方、举例子', '列数字、作比较', '分类别、打比方', '举例子、作比较'],
        answerIndex: 1,
        errorTag: '说明方法识别不全',
        explanation: '“一百三十万”是列数字，把地球体积与太阳对比是作比较，具体形象地说明了太阳“大”的特点。'
      },
      {
        id: 'g5c2-d2',
        difficulty: '进阶',
        prompt: '句子“太阳离我们约有一亿五千万千米远”中的“约”字能否删去？为什么？',
        options: ['能删，删了句子更简洁', '不能删，“约”表示估计，删去后变成确切数字，与事实不符，体现了说明文语言的准确性', '不能删，因为显得句子更生动优美', '能删，一亿五千万已经是精确值'],
        answerIndex: 1,
        errorTag: '说明文限制词作用表述不规范',
        explanation: '“约”表估计，并非精确到千米，删去则过于绝对，留着正体现说明文语言的严谨准确。'
      }
    ],
    lessonCards: [
      {
        id: 'g5c2-l1',
        badge: '核心概念',
        title: '四大核心说明方法一眼识别',
        content: '说明文的核心是把事物特征说清楚、说明白，四大高频说明方法各有清晰标志词。',
        highlights: ['列数字：出现具体数据（1.5亿千米、5500摄氏度）', '作比较：出现“抵得上、比……更、相当于”', '打比方：用比喻词（“像、仿佛、是”）说明特征', '举例子：出现“例如、比如、像……”列举具体事例'],
        example: '“太阳会发光，会发热，是个大火球。”→ 打比方，形象说明太阳的形状与炽热。'
      },
      {
        id: 'g5c2-l2',
        badge: '口诀与模型',
        title: '“加点词能否删去”万能四步模板',
        content: '五年级至中考必考送分题！背下四步模板，每次都拿满分！',
        highlights: ['①表态：不能删去', '②解词：说明该词含义（如“约”表估计，“主要”表大部分）', '③比较：如果删去，句意会变成……，与事实不符', '④总结：体现了说明文语言的准确性、严谨性'],
        example: '口诀：表态 + 解词 + 删后不符 + 准确严谨！'
      },
      {
        id: 'g5c2-l3',
        badge: '典例精析',
        title: '《太阳》vs《松鼠》两种说明风格',
        content: '同样是说明文，《太阳》严谨平实，《松鼠》生动活泼，各有千秋。',
        highlights: ['《太阳》：平实说明，多用列数字、作比较、举例子', '《松鼠》：文艺性说明，多用拟人、打比方，充满喜爱之情'],
        example: '写科技产品可用平实风格，写可爱动物适合生动说明！'
      },
      {
        id: 'g5c2-l4',
        badge: '易错警示',
        title: '切莫把“说明方法”和“修辞手法”混为一谈',
        content: '在说明文里问“说明方法”，写“比喻”会扣分，必须写“打比方”！',
        highlights: ['说明方法叫“打比方”，修辞手法叫“比喻”', '说明方法叫“作比较”，写作手法叫“对比”', '审清题干问的是“说明方法”还是“修辞手法”'],
        example: '问说明方法 → 答“打比方”；问修辞手法 → 答“比喻”。'
      }
    ],
    flashcards: [
      {
        id: 'g5c2-f1',
        front: '说明文“能否删去某词”四步答题法',
        phoneticOrHint: '满分模板',
        back: '不能删 → 解词义 → 删后过于绝对/与事实不符 → 体现说明文语言准确性',
        mnemonic: '不删、解词、说后果、准确严谨来收尾！'
      },
      {
        id: 'g5c2-f2',
        front: '说明方法 vs 修辞手法易混词',
        phoneticOrHint: '术语精准',
        back: '说明方法写“打比方、作比较”，不写“比喻、对比”',
        mnemonic: '说明文里打比方，莫把比喻错填上！'
      },
      {
        id: 'g5c2-f3',
        front: '《太阳》介绍了太阳哪三大特点？',
        phoneticOrHint: '课文脉络',
        back: '距离远、体积大、温度高（以及与人类的密切关系）',
        mnemonic: '远、大、热，万物生长全靠它！'
      },
      {
        id: 'g5c2-f4',
        front: '列数字说明方法的作用关键词',
        phoneticOrHint: '答题得分词',
        back: '具体、准确地说明了……的特征',
        mnemonic: '列数字→具体准确；作比较→鲜明突出；打比方→生动形象！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5c2-q1',
        difficulty: '基础',
        prompt: '“到太阳上去，如果步行，日夜不停地走，差不多要走三千五百年。”运用的说明方法是？',
        options: ['打比方、列数字', '举例子、列数字', '分类别、作比较', '下定义、举例子'],
        answerIndex: 1,
        errorTag: '举例子与打比方混淆',
        explanation: '以步行去太阳为例（举例子），配合“三千五百年”（列数字），具体说明太阳离地球极远。',
        variant: {
          id: 'g5c2-q1-v',
          prompt: '【变式纠错】“松鼠的尾巴老是翘起来，一直翘到头上，自己就躲在尾巴底下歇凉，像一把小伞。”主要运用了？',
          options: ['列数字', '作比较', '打比方', '分类别'],
          answerIndex: 2,
          explanation: '把尾巴比作小伞，属于说明方法中的“打比方”。'
        }
      },
      {
        id: 'g5c2-q2',
        difficulty: '进阶',
        prompt: '分析“鲸的寿命很长，一般可以活几十年，有的甚至能活近一百年”中“一般”的作用，最准确的是？',
        options: ['去掉后更有气势', '表通常情况，不排除特殊情况，体现说明文语言准确严谨', '表示鲸活不了多久', '运用了打比方使句子更生动'],
        answerIndex: 1,
        errorTag: '限制词准确作用判断',
        explanation: '“一般”限定为通常情况，留有余地，体现说明文语言的科学严谨性。',
        variant: {
          id: 'g5c2-q2-v',
          prompt: '【变式纠错】“松鼠通常一胎生三四个”中的“通常”体现了说明文语言的什么特点？',
          options: ['生动性', '准确性与严谨性', '抒情性', '夸张性'],
          answerIndex: 1,
          explanation: '限制性副词“通常”体现的是说明文语言的准确性与严谨性。'
        }
      },
      {
        id: 'g5c2-q3',
        difficulty: '拓展',
        prompt: '下列哪一句话既用了“作比较”，又用了“列数字”？',
        options: ['太阳表面温度有五千多摄氏度', '一条蓝鲸重达一百六十吨，相当于三十多头大象的重量', '松鼠是一种漂亮的小动物，乖巧，驯良', '太阳是个大火球'],
        answerIndex: 1,
        errorTag: '复合说明方法识别',
        explanation: '“一百六十吨、三十多头”是列数字，将蓝鲸与大象重量对比是作比较。',
        variant: {
          id: 'g5c2-q3-v',
          prompt: '【变式纠错】在说明文答题中，说明方法“打比方”最核心的表达效果关键词是？',
          options: ['具体准确', '生动形象', '条理清晰', '首尾呼应'],
          answerIndex: 1,
          explanation: '打比方使抽象或陌生事物变得“生动形象、通俗易懂”。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5c2-r1',
        difficulty: '基础',
        prompt: '【终极验收】“灰鲸的舌头重达两吨，比一头小汽车还重。”使用的说明方法是？',
        options: ['列数字、作比较', '打比方、分类别', '举例子、打比方', '作比较、下定义'],
        answerIndex: 0,
        errorTag: '说明方法综合辨析',
        explanation: '“两吨”为列数字，“比一头小汽车还重”为作比较。'
      },
      {
        id: 'g5c2-r2',
        difficulty: '进阶',
        prompt: '【终极验收】说明文里“大约、左右、可能、目前”这类词语的核心作用是？',
        options: ['凑字数', '体现说明文语言的准确性与科学严谨性', '增强幽默感', '增加文章抒情色彩'],
        answerIndex: 1,
        errorTag: '说明文语言准确性',
        explanation: '限制与估计类词语精准界定范围，体现科学严谨性。'
      }
    ]
  },
  {
    id: 'g5-chinese-3',
    gradeId: 'g5',
    subjectId: 'chinese',
    unitNumber: 7,
    unitTitle: '第七单元 · 古诗文与动态静态描写',
    title: '《山居秋暝》《枫桥夜泊》意境与动静结合',
    subtitle: '赏析王维“诗中有画”的以动衬静与张继羁旅愁思',
    textbookRef: '部编版 五年级上册 第七单元',
    estimatedMinutes: 12,
    xpReward: 135,
    keyPoints: ['动静结合与以动衬静', '《山居秋暝》“明月松间照，清泉石上流”', '《枫桥夜泊》一个“愁”字贯通全诗'],
    diagnosticQuestions: [
      {
        id: 'g5c3-d1',
        difficulty: '基础',
        prompt: '“明月松间照，清泉石上流”两句诗中，属于静态描写和动态描写的分别是？',
        options: ['两句都是静态描写', '前句静态描写，后句动态描写，动静结合', '前句动态描写，后句静态描写', '两句都是动态描写'],
        answerIndex: 1,
        errorTag: '动静描写判断颠倒',
        explanation: '“明月松间照”描绘皎洁月光洒在松林间的静谧（静态），“清泉石上流”描绘泉水潺潺流淌（动态），动静结合美妙绝伦。'
      },
      {
        id: 'g5c3-d2',
        difficulty: '进阶',
        prompt: '张继《枫桥夜泊》中，点明诗人整夜难眠核心心境的“诗眼”是哪一个字？',
        options: ['霜', '寒', '愁', '眠'],
        answerIndex: 2,
        errorTag: '诗眼把握不准',
        explanation: '“江枫渔火对愁眠”中的“愁”字凝聚了诗人漂泊羁旅的孤寂与忧愁，是全诗诗眼。'
      }
    ],
    lessonCards: [
      {
        id: 'g5c3-l1',
        badge: '核心概念',
        title: '静态描写 vs 动态描写',
        content: '静态描写展现景物安宁、祥和的模样；动态描写展现景物生机勃勃的画面。二者相融叫“动静结合”。',
        highlights: ['静态描写：形状、颜色、静止姿态（明月松间照）', '动态描写：动作、声音、变化过程（竹喧归浣女，莲动下渔舟）', '以动衬静：用鸟鸣、水流、钟声反衬环境的格外幽静'],
        example: '《鸟的天堂》中：早晨的大榕树枝繁叶茂（静态）→ 群鸟纷飞欢鸣（动态）。'
      },
      {
        id: 'g5c3-l2',
        badge: '口诀与模型',
        title: '古诗词赏析“景—情—法”三连击',
        content: '看到古诗赏析题，先翻译画面，再点出手法（动静结合/借景抒情），最后落脚到诗人情感！',
        highlights: ['王维《山居秋暝》：清新幽美 → 热爱自然、向往闲适隐居', '张继《枫桥夜泊》：凄清孤寂 → 羁旅漂泊之愁', '纳兰性德《长相思》：风雪征途 → 思乡怀人'],
        example: '“竹喧归浣女”先听见笑声再看见人影，用热闹反衬山林的清幽！'
      },
      {
        id: 'g5c3-l3',
        badge: '典例精析',
        title: '《山居秋暝》高频字词释义',
        content: '准确理解文言单字意思，是读懂古诗词与文言文的基础。',
        highlights: ['暝（míng）：日落时分，天色将晚', '浣（huàn）女：洗衣服的女子', '随意：任凭', '王孙：原指贵族子弟，这里指诗人自己'],
        example: '“空山新雨后，天气晚来秋”点明了地点（空山）、天气（新雨后）和季节（秋晚）。'
      },
      {
        id: 'g5c3-l4',
        badge: '易错警示',
        title: '古诗默写 3 个最易错字',
        content: '写对这 3 个字，五年级古诗默写告别扣分！',
        highlights: ['《山居秋暝》的“暝”是日字旁（不是目字旁“瞑”）', '《枫桥夜泊》的“霜满天”与“寒山寺”注意字形结构', '《长相思》的“聒碎乡心梦不成”中“聒（guō）”是耳字旁，意为声音嘈杂'],
        example: '记法：日落为“暝”（日字旁），声音吵耳为“聒”（耳字旁）！'
      }
    ],
    flashcards: [
      {
        id: 'g5c3-f1',
        front: '“暝”与“浣女”的含义',
        phoneticOrHint: '《山居秋暝》字词',
        back: '暝：日落时分、天色将晚；浣女：洗衣服的女子',
        mnemonic: '日落天晚是“暝”，三点水洗衣叫“浣”！'
      },
      {
        id: 'g5c3-f2',
        front: '“聒碎乡心梦不成”中“聒”的意思',
        phoneticOrHint: '《长相思》高频考点',
        back: '声音嘈杂，这里指风雪声喧闹，惊碎了思乡梦',
        mnemonic: '耳字旁+舌=声音嘈杂吵耳朵！'
      },
      {
        id: 'g5c3-f3',
        front: '“明月松间照，清泉石上流”的写法',
        phoneticOrHint: '王维名句',
        back: '动静结合（月照为静，泉流为动），展现雨后秋夜山林的清幽之美',
        mnemonic: '月照静、泉流动，诗中有画王摩诘！'
      },
      {
        id: 'g5c3-f4',
        front: '《枫桥夜泊》借寒山寺钟声表达什么？',
        phoneticOrHint: '以动衬静',
        back: '以半夜悠远的钟声反衬江夜寂静，加深游子孤寂愁思',
        mnemonic: '夜半钟声响，更衬江夜静与孤！'
      }
    ],
    quizQuestions: [
      {
        id: 'g5c3-q1',
        difficulty: '基础',
        prompt: '“竹喧归浣女，莲动下渔舟”两句诗属于什么描写？',
        options: ['纯粹静态描写', '动态描写，以动衬静', '心理描写', '说明文列举'],
        answerIndex: 1,
        errorTag: '动静结合识别失误',
        explanation: '竹林喧笑、莲叶晃动、渔舟顺流而下都是生动的动态描写，以人的活动反衬山村宁静。',
        variant: {
          id: 'g5c3-q1-v',
          prompt: '【变式纠错】下列诗句中，同样运用“以动衬静”手法的是？',
          options: ['夜半钟声到客船', '春眠不觉晓', '床前明月光', '白毛浮绿水'],
          answerIndex: 0,
          explanation: '深夜寂静中传来的钟声，正是典型的以声衬静、以动衬静。'
        }
      },
      {
        id: 'g5c3-q2',
        difficulty: '进阶',
        prompt: '《山居秋暝》“随意春芳歇，王孙自可留”中“王孙”指的是？',
        options: ['皇帝的儿子', '路过的樵夫', '诗人王维自己', '远方的朋友'],
        answerIndex: 2,
        errorTag: '古诗典故指代不清',
        explanation: '化用《楚辞》典故，这里诗人以“王孙”自指，表达流连山间美景、不愿离去的闲适之情。',
        variant: {
          id: 'g5c3-q2-v',
          prompt: '【变式纠错】《山居秋暝》“空山新雨后”描绘的季节是？',
          options: ['春季', '夏季', '秋季', '冬季'],
          answerIndex: 2,
          explanation: '题目“秋暝”与诗句“天气晚来秋”明确点出是秋天傍晚。'
        }
      },
      {
        id: 'g5c3-q3',
        difficulty: '拓展',
        prompt: '纳兰性德《长相思》中“风一更，雪一更，聒碎乡心梦不成”表达的情感是？',
        options: ['赞美雪景壮丽', '抒发将士边塞行军时的深切思乡之情', '抱怨天气太冷不想出门', '表达丰收的喜悦'],
        answerIndex: 1,
        errorTag: '诗词情感理解肤浅',
        explanation: '风雪交加、彻夜难眠，“故园无此声”直抒胸臆，表达对故乡温暖宁静的深切思念。',
        variant: {
          id: 'g5c3-q3-v',
          prompt: '【变式纠错】《枫桥夜泊》中写了哪几样视觉与听觉景物？',
          options: ['落月、啼乌、霜、江枫、渔火、钟声', '桃花、燕子、春风', '荷花、青蛙、雷雨', '白雪、红梅、爆竹'],
          answerIndex: 0,
          explanation: '全诗融合月落、乌啼、霜满天、江枫、渔火、夜半钟声六重意象。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5c3-r1',
        difficulty: '基础',
        prompt: '【终极验收】选出《山居秋暝》中字形完全正确的一句：',
        options: ['山居秋瞑', '明月松间照，清泉石上流', '竹喧归涣女', '刮碎乡心梦不成'],
        answerIndex: 1,
        errorTag: '易错字辨析',
        explanation: 'A 应为“暝”，C 应为“浣”，D 应为“聒”；B 完全正确。'
      },
      {
        id: 'g5c3-r2',
        difficulty: '进阶',
        prompt: '【终极验收】在写景作文中，要让画面“既有静谧美又有生命力”，最好的方法是？',
        options: ['全部罗列颜色词', '动静结合，先写静态轮廓再写动态变化', '只写人物对话', '只列数字说明'],
        answerIndex: 1,
        errorTag: '写景迁移运用',
        explanation: '动静结合能使景物描写立体鲜活，既有画面感又有生命力。'
      }
    ]
  },

  // ==================== 五年级 · 英语（沪教牛津深圳版） ====================
  {
    id: 'g5-english-1',
    gradeId: 'g5',
    subjectId: 'english',
    unitNumber: 1,
    unitTitle: 'Unit 1 · My future & Travel',
    title: '一般现在时三单与“want to be / by + 交通工具”',
    subtitle: '精准掌握沪教牛津深圳版核心句型、职业词汇与交通出行表达',
    textbookRef: '沪教牛津深圳版 五年级上册 Module 1',
    estimatedMinutes: 11,
    xpReward: 120,
    keyPoints: ['What do you want to be? I want to be a...', '第三人称单数动词变化 (wants / goes / flies)', 'by bus / by underground / on foot 介词搭配'],
    diagnosticQuestions: [
      {
        id: 'g5e1-d1',
        difficulty: '基础',
        prompt: '— How does Alice come to school? — She ______ to school ______ foot.',
        options: ['come; by', 'comes; on', 'comes; by', 'coming; on'],
        answerIndex: 1,
        errorTag: '三单漏加s / on foot介词错误',
        explanation: '主语 She 是第三人称单数，动词 come 变为 comes；步行固定搭配为 on foot，不能用 by foot！',
        speechText: 'She comes to school on foot.'
      },
      {
        id: 'g5e1-d2',
        difficulty: '进阶',
        prompt: 'Kitty wants ______ a pilot because she likes flying a plane in the sky.',
        options: ['be', 'being', 'to be', 'is'],
        answerIndex: 2,
        errorTag: 'want to do 不定式遗漏to',
        explanation: '固定句型 want to be + 职业，表示“想成为……”。',
        speechText: 'Kitty wants to be a pilot.'
      }
    ],
    lessonCards: [
      {
        id: 'g5e1-l1',
        badge: '核心概念',
        title: '询问梦想职业的黄金问答',
        content: '南外集团英语非常注重地道问答与三单精准转换：区分第一/二人称与第三人称单数！',
        highlights: ['问自己/你：What do you want to be? → I want to be a doctor / pilot / lifeguard.', '问他/她：What does he/she want to be? → He/She wants to be a cook.', 'be good at + doing（擅长做某事）：She is good at swimming.'],
        example: 'Alice wants to be a teacher. She wants to teach English in Shenzhen.',
        speechText: 'What do you want to be? I want to be a pilot.',
        speechLang: 'en-US'
      },
      {
        id: 'g5e1-l2',
        badge: '口诀与模型',
        title: '交通方式介词口诀：乘车用 by，走路用 on！',
        content: '深圳版五年级高频考点：by + 交通工具（中间绝不加 a 或 the），唯独步行用 on foot！',
        highlights: ['by underground（坐地铁，深圳版常用 underground）', 'by bus / by bike / by car / by plane', 'on foot（步行，绝对不加 s 也不用 by！）', 'take a bus / walk to school 可作谓语动词替换'],
        example: 'I go to Kehua School by underground. = I take the underground to Kehua School.',
        speechText: 'I go to school by underground, and my friend goes on foot.',
        speechLang: 'en-US'
      },
      {
        id: 'g5e1-l3',
        badge: '典例精析',
        title: '一般现在时“三单动词”变形三规则',
        content: '当主语是 he / she / it / 单个人名（如 Li Jiaying）时，肯定句谓语动词必须变三单！',
        highlights: ['一般情况直接加 -s：wants, likes, helps, comes', '以 s, x, ch, sh, o 结尾加 -es：teaches, watches, goes, does', '辅音字母 + y 结尾变 y 为 i 加 -es：flies (fly → flies), studies'],
        example: 'She flies a plane. / He teaches Maths. / Does she walk to school?（助动词 does 出现，后面动词打回原形！）',
        speechText: 'He teaches Maths and she flies a plane.',
        speechLang: 'en-US'
      },
      {
        id: 'g5e1-l4',
        badge: '易错警示',
        title: '“照妖镜 does”一出现，后面动词变原形！',
        content: '南山区英语测验头号失分点：在否定句 doesn\'t 或疑问句 Does... 中还给动词加 s！',
        highlights: ['✕ Does he wants to be a cook? → ✓ Does he want to be a cook?', '✕ She doesn\'t likes swimming. → ✓ She doesn\'t like swimming.', '✕ by a bus / by foot → ✓ by bus / on foot'],
        example: '记住口诀：助动词 does 是“照妖镜”，动词见它现原形！'
      }
    ],
    flashcards: [
      {
        id: 'g5e1-f1',
        front: 'by underground / on foot',
        phoneticOrHint: '深圳牛津版高频交通词组',
        back: '乘地铁 / 步行（注意 by 后无冠词，步行用 on foot）',
        mnemonic: '乘车 by 后光秃秃，两条腿走 on foot！',
        speechText: 'by underground, on foot',
        speechLang: 'en-US'
      },
      {
        id: 'g5e1-f2',
        front: 'lifeguard / pilot',
        phoneticOrHint: 'Unit 1 核心职业词',
        back: '救生员 / 飞行员',
        mnemonic: 'life(生命)+guard(守卫)=救生员；pilot 驾驶飞机冲云霄！',
        speechText: 'lifeguard, pilot',
        speechLang: 'en-US'
      },
      {
        id: 'g5e1-f3',
        front: 'be good at doing sth.',
        phoneticOrHint: '高频动词搭配',
        back: '擅长做某事（at 是介词，后面动词必须加 -ing）',
        mnemonic: '介词 at 后面跟动名词 ing，比如 good at swimming！',
        speechText: 'She is good at swimming.',
        speechLang: 'en-US'
      },
      {
        id: 'g5e1-f4',
        front: 'fly / teach / go 的三单形式',
        phoneticOrHint: '三单变形',
        back: 'flies / teaches / goes',
        mnemonic: '辅+y 变 ies，ch/o 结尾加 es！',
        speechText: 'flies, teaches, goes',
        speechLang: 'en-US'
      }
    ],
    quizQuestions: [
      {
        id: 'g5e1-q1',
        difficulty: '基础',
        prompt: 'My father ______ to work by underground every morning.',
        options: ['go', 'goes', 'going', 'to go'],
        answerIndex: 1,
        errorTag: '第三人称单数动词变形错误',
        explanation: 'My father 是第三人称单数，every morning 表示一般现在时，go 变为 goes。',
        speechText: 'My father goes to work by underground every morning.',
        variant: {
          id: 'g5e1-q1-v',
          prompt: '【变式纠错】Miss Wang ______ English at Kehua School.',
          options: ['teach', 'teachs', 'teaches', 'teaching'],
          answerIndex: 2,
          explanation: 'teach 以 ch 结尾，三单加 -es，为 teaches。'
        }
      },
      {
        id: 'g5e1-q2',
        difficulty: '进阶',
        prompt: '— ______ your brother want to be a lifeguard? — Yes, he is good at ______.',
        options: ['Do; swim', 'Does; swimming', 'Does; swim', 'Is; swimming'],
        answerIndex: 1,
        errorTag: '助动词选用与动名词搭配错误',
        explanation: '主语 your brother 为三单，用 Does 提问；be good at 后接动词 -ing，swim 双写 m 加 ing 为 swimming。',
        variant: {
          id: 'g5e1-q2-v',
          prompt: '【变式纠错】Does Peter ______ playing football after school?',
          options: ['likes', 'like', 'liking', 'to like'],
          answerIndex: 1,
          explanation: '前面已有助动词 Does，后面实义动词用原形 like！'
        }
      },
      {
        id: 'g5e1-q3',
        difficulty: '拓展',
        prompt: '选出与 “Joe walks to school.” 意思完全相同的一句：',
        options: ['Joe goes to school by foot.', 'Joe goes to school on feet.', 'Joe goes to school on foot.', 'Joe goes to school by walk.'],
        answerIndex: 2,
        errorTag: '步行固定搭配错误',
        explanation: 'walk to school = go to school on foot（固定单数 foot，介词用 on）。',
        variant: {
          id: 'g5e1-q3-v',
          prompt: '【变式纠错】“Lily takes a bus to the library.” 同意句为：Lily goes to the library ______.',
          options: ['by a bus', 'by bus', 'on bus', 'in bus'],
          answerIndex: 1,
          explanation: 'by bus 中间不能加冠词 a/the。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5e1-r1',
        difficulty: '基础',
        prompt: '【终极验收】— What ______ your sister want to be? — She ______ to be a doctor.',
        options: ['do; want', 'does; wants', 'does; want', 'is; wants'],
        answerIndex: 1,
        errorTag: '三单疑问与肯定综合',
        explanation: '疑问句用 does + 原形 want，肯定句主语 She 后动词用 wants。'
      },
      {
        id: 'g5e1-r2',
        difficulty: '进阶',
        prompt: '【终极验收】Froggy is afraid of ______ in the sky, so he becomes a lifeguard.',
        options: ['fly', 'flies', 'flying', 'to flying'],
        answerIndex: 2,
        errorTag: '介词后接动名词',
        explanation: 'be afraid of 中的 of 是介词，后接动词 -ing 形式 flying。'
      }
    ]
  },
  {
    id: 'g5-english-2',
    gradeId: 'g5',
    subjectId: 'english',
    unitNumber: 5,
    unitTitle: 'Unit 5-6 · Friends & Family Life',
    title: '现在进行时（be + doing）与频率副词辨析',
    subtitle: '掌握“正在做某事”与“经常做某事”的双时态精准切换',
    textbookRef: '沪教牛津深圳版 五年级上册 Module 2',
    estimatedMinutes: 12,
    xpReward: 130,
    keyPoints: ['be + V-ing 构成现在进行时', 'Look! / Listen! / Now 时态标志词', 'always / usually / often / sometimes / never'],
    diagnosticQuestions: [
      {
        id: 'g5e2-d1',
        difficulty: '基础',
        prompt: 'Look! My mother ______ dinner in the kitchen now.',
        options: ['cook', 'cooks', 'is cooking', 'cooking'],
        answerIndex: 2,
        errorTag: '现在进行时漏掉be动词',
        explanation: 'Look! 和 now 是现在进行时标志，结构必须包含 be 动词 + doing，主语 My mother 配 is cooking。',
        speechText: 'Look! My mother is cooking dinner in the kitchen now.'
      },
      {
        id: 'g5e2-d2',
        difficulty: '进阶',
        prompt: 'Ben ______ plays table tennis with his grandpa at weekends, but now he ______ a storybook.',
        options: ['usually; reads', 'usually; is reading', 'now; is reading', 'is usually; reads'],
        answerIndex: 1,
        errorTag: '一般现在时与现在进行时混用',
        explanation: '前半句 at weekends 表习惯（usually plays），后半句 now 表正在进行（is reading）。'
      }
    ],
    lessonCards: [
      {
        id: 'g5e2-l1',
        badge: '核心概念',
        title: '现在进行时双要素：be + doing 缺一不可！',
        content: '表示此时此刻正在进行的动作。记住“小火车头 be 动词（am/is/are）”和“尾巴 -ing”永远手拉手！',
        highlights: ['标志词：Look! / Listen! / now / Where is...? / at the moment', '结构：主语 + am / is / are + V-ing', '疑问句：把 be 动词提前（Are you doing your homework?）'],
        example: 'I am doing my homework in the bedroom.',
        speechText: 'I am doing my homework in the bedroom.',
        speechLang: 'en-US'
      },
      {
        id: 'g5e2-l2',
        badge: '口诀与模型',
        title: '动词变 -ing 的三大变形规律',
        content: '拼写不出错，记住“直加、去哑e、重闭双写”口诀！',
        highlights: ['直接加 -ing：reading, cooking, watching, playing', '去不发音的 e 加 -ing：writing (write), making (make), dancing', '重读闭音节双写尾字母：running, swimming, sitting, shopping'],
        example: 'write → writing（切莫写成 writeing！）；swim → swimming（双写 m！）',
        speechText: 'writing, making, running, swimming',
        speechLang: 'en-US'
      },
      {
        id: 'g5e2-l3',
        badge: '典例精析',
        title: '频率副词梯度与位置',
        content: '沪教牛津深圳版 Unit 4-5 重点区分频率副词从 100% 到 0% 的强弱梯度。',
        highlights: ['always (100%) > usually (80%) > often (60%) > sometimes (30%) > never (0%)', '位置规律：“be 后实前”（放在 be 动词之后，实义动词之前）'],
        example: 'She is always happy. / She usually visits her grandparents.',
        speechText: 'She usually visits her grandparents on Sunday.',
        speechLang: 'en-US'
      },
      {
        id: 'g5e2-l4',
        badge: '易错警示',
        title: 'same 与 different 的单复数铁律',
        content: 'Unit 5 Friends 必考辨析：the same 后通常跟单数，different 后必须跟复数！',
        highlights: ['We are in the same class.（same 前必加 the，class 用单数）', 'We are in different classes.（different 后用复数 classes）', 'both 表示“两者都”，放在 be 动词后、实义动词前（We both like sport.）'],
        example: 'Alice and Kitty both like helping people.'
      }
    ],
    flashcards: [
      {
        id: 'g5e2-f1',
        front: '现在进行时标志词',
        phoneticOrHint: '时态信号灯',
        back: 'Look! / Listen! / now / at the moment',
        mnemonic: '看见 Look、Listen、now，be 加 doing 马上到！',
        speechText: 'Look! Listen! Now!',
        speechLang: 'en-US'
      },
      {
        id: 'g5e2-f2',
        front: 'write / swim / run 的 -ing 形式',
        phoneticOrHint: '高频拼写考点',
        back: 'writing / swimming / running',
        mnemonic: '去哑 e，双写尾，拼写满分的秘密！',
        speechText: 'writing, swimming, running',
        speechLang: 'en-US'
      },
      {
        id: 'g5e2-f3',
        front: 'in the same class vs in different classes',
        phoneticOrHint: 'Unit 5 必考搭配',
        back: 'same 前加 the 配单数；different 配复数',
        mnemonic: 'same 戴帽(the)跟单数，different 光头跟复数！',
        speechText: 'in the same class, in different classes',
        speechLang: 'en-US'
      },
      {
        id: 'g5e2-f4',
        front: '频率副词五大天王（从高到低）',
        phoneticOrHint: '频率梯度',
        back: 'always > usually > often > sometimes > never',
        mnemonic: '总是、通常、经常、有时、从不！',
        speechText: 'always, usually, often, sometimes, never',
        speechLang: 'en-US'
      }
    ],
    quizQuestions: [
      {
        id: 'g5e2-q1',
        difficulty: '基础',
        prompt: 'Listen! The students ______ an English song in the music room.',
        options: ['sing', 'sings', 'are singing', 'is singing'],
        answerIndex: 2,
        errorTag: '主谓一致或时态错误',
        explanation: 'Listen! 提示现在进行时，主语 The students 是复数，因此选 are singing。',
        variant: {
          id: 'g5e2-q1-v',
          prompt: '【变式纠错】Where is Paul? He ______ a model plane in the living room.',
          options: ['make', 'makes', 'is making', 'making'],
          answerIndex: 2,
          explanation: '询问此时此刻人在哪里做什么，用现在进行时 is making（去 e 加 ing）。'
        }
      },
      {
        id: 'g5e2-q2',
        difficulty: '进阶',
        prompt: 'Oliver and I are good friends. We are in ______ school, but in ______ classes.',
        options: ['same; different', 'the same; different', 'the same; a different', 'a same; different'],
        answerIndex: 1,
        errorTag: 'same遗漏the',
        explanation: 'same 前必须加定冠词 the；different 后直接接复数名词 classes。',
        variant: {
          id: 'g5e2-q2-v',
          prompt: '【变式纠错】Alice and I ______ like reading storybooks.',
          options: ['all', 'both', 'same', 'too'],
          answerIndex: 1,
          explanation: '两者都用 both（三者及以上才用 all）。'
        }
      },
      {
        id: 'g5e2-q3',
        difficulty: '拓展',
        prompt: '下列动词的现在分词（-ing）拼写全部正确的一组是？',
        options: ['runing, swiming, dancing', 'running, swimming, writing', 'writeing, sitting, playing', 'makeing, shopping, reading'],
        answerIndex: 1,
        errorTag: '动词-ing拼写规则错误',
        explanation: 'running 双写 n，swimming 双写 m，writing 去 e 加 ing，全部正确！',
        variant: {
          id: 'g5e2-q3-v',
          prompt: '【变式纠错】— What is Sally doing? — She is ______ her hair in the bathroom.',
          options: ['wash', 'washes', 'washing', 'washhing'],
          answerIndex: 2,
          explanation: 'wash 直接加 -ing 变为 washing。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g5e2-r1',
        difficulty: '基础',
        prompt: '【终极验收】Look! The boys ______ football on the playground.',
        options: ['play', 'plays', 'are playing', 'is playing'],
        answerIndex: 2,
        errorTag: '现在进行时主谓一致',
        explanation: 'Look! 提示现在进行时，主语复数配 are playing。'
      },
      {
        id: 'g5e2-r2',
        difficulty: '进阶',
        prompt: '【终极验收】My grandma ______ watches TV at night, so she goes to bed early every day.',
        options: ['always', 'never', 'usually', 'often'],
        answerIndex: 1,
        errorTag: '频率副词语境逻辑',
        explanation: '由后文“每天早睡”可知她晚上“从不”看电视，选 never。'
      }
    ]
  },

  // ==================== 六年级（小升初 · 南外集团科华体系） ====================
  {
    id: 'g6-math-1',
    gradeId: 'g6',
    subjectId: 'math',
    unitNumber: 1,
    unitTitle: '第一单元 · 圆的周长与面积',
    title: '圆的周长、面积与组合阴影求法',
    subtitle: '掌握 π 的运用、环形面积模型与小升初高频“割补/容斥”巧求阴影',
    textbookRef: '北师大版 六年级上册 第一单元',
    estimatedMinutes: 14,
    xpReward: 150,
    keyPoints: ['C = πd = 2πr', 'S = πr² 与半圆周长 C半圆 = πr + 2r', '圆环面积 S = π(R² - r²)'],
    diagnosticQuestions: [
      {
        id: 'g6m1-d1',
        difficulty: '基础',
        prompt: '一个半圆的半径是 4 厘米，这个半圆的周长是多少厘米？（π 取 3.14）',
        options: ['12.56 厘米', '20.56 厘米', '25.12 厘米', '16.56 厘米'],
        answerIndex: 1,
        errorTag: '半圆周长漏加直径',
        explanation: '半圆周长 = 圆周长的一半 + 一条直径 = 3.14×4 + 2×4 = 12.56 + 8 = 20.56（厘米）。'
      },
      {
        id: 'g6m1-d2',
        difficulty: '进阶',
        prompt: '一个圆的半径扩大到原来的 3 倍，它的面积扩大到原来的多少倍？',
        options: ['3 倍', '6 倍', '9 倍', '12 倍'],
        answerIndex: 2,
        errorTag: '半径与面积平方倍关系混淆',
        explanation: '面积公式 S = πr²，半径扩大 3 倍，面积扩大 3² = 9 倍！'
      }
    ],
    lessonCards: [
      {
        id: 'g6m1-l1',
        badge: '核心概念',
        title: '半径 r、直径 d、周长 C、面积 S 四维联动',
        content: '在同圆或等圆中，d = 2r；圆的周长与直径的比值叫圆周率 π（约 3.14）。',
        highlights: ['周长：C = πd = 2πr', '面积：S = πr²（把圆剪拼成近似长方形，长=πr，宽=r）', '半径扩大 k 倍 → 直径、周长扩大 k 倍，面积扩大 k² 倍'],
        example: '常用 π 值速记：2π=6.28，3π=9.42，4π=12.56，9π=28.26，16π=50.24。'
      },
      {
        id: 'g6m1-l2',
        badge: '口诀与模型',
        title: '“半圆周长”与“圆环面积”必考公式',
        content: '小升初最爱考的两大模型，记清公式绝不掉坑！',
        highlights: ['半圆周长 ≠ 圆周长的一半！C半圆 = πr + 2r = 5.14r', '圆环面积：S环 = π(R² - r²)，先算平方差再乘 π 更省时', '外方内圆面积比 4 : π；外圆内方面积比 π : 2'],
        example: '圆环 R=5, r=3：S = 3.14 × (25 - 9) = 3.14 × 16 = 50.24。'
      },
      {
        id: 'g6m1-l3',
        badge: '典例精析',
        title: '周长相等时谁的面积最大？',
        content: '周长相等的长方形、正方形和圆中，圆的面积最大！',
        highlights: ['若周长均为 12.56：圆面积 12.56 > 正方形 9.86 > 长方形', '这就是为什么水桶、下水道井盖多做成圆形'],
        example: '记住结论：同周长，圆老大！'
      },
      {
        id: 'g6m1-l4',
        badge: '易错警示',
        title: 'r² 不是 2r！',
        content: '计算 S = πr² 时，r=5 时 r² = 5×5 = 25，千万不要算成 5×2 = 10！',
        highlights: ['先算 r²，最后一步再乘 3.14（可极大减少计算量）', '注意题目给的是“半径”还是“直径”，给直径一定要先除以 2'],
        example: '直径 6cm 的圆面积：r=3，S = 3.14 × 9 = 28.26 cm²。'
      }
    ],
    flashcards: [
      {
        id: 'g6m1-f1',
        front: '半圆周长速算公式',
        phoneticOrHint: '5.14r 模型',
        back: 'C半圆 = πr + 2r ≈ 5.14r（一定别忘加直径 2r！）',
        mnemonic: '半圈弯弯加条直，5.14 乘半径！'
      },
      {
        id: 'g6m1-f2',
        front: '圆环面积巧算公式',
        phoneticOrHint: '提取公因数 π',
        back: 'S环 = π(R² - r²)',
        mnemonic: '大平方减小平方，最后再乘 3.14！'
      },
      {
        id: 'g6m1-f3',
        front: '半径扩大 n 倍，周长和面积怎么变？',
        phoneticOrHint: '比例缩放规律',
        back: '周长扩大 n 倍，面积扩大 n² 倍',
        mnemonic: '线随一次走，面按平方翻！'
      },
      {
        id: 'g6m1-f4',
        front: '把圆沿半径剪拼成近似长方形，周长增加了多少？',
        phoneticOrHint: '经典推导题',
        back: '增加了两条半径的长度，即 2r（一条直径）',
        mnemonic: '拼成长方形面积不变，左右多了两条半径边！'
      }
    ],
    quizQuestions: [
      {
        id: 'g6m1-q1',
        difficulty: '基础',
        prompt: '一个圆形花坛的直径是 10 米，它的面积是多少平方米？（π 取 3.14）',
        options: ['31.4 平方米', '78.5 平方米', '314 平方米', '15.7 平方米'],
        answerIndex: 1,
        errorTag: '未将直径化为半径',
        explanation: '半径 r = 10 ÷ 2 = 5 米，S = 3.14 × 5² = 78.5 平方米。',
        variant: {
          id: 'g6m1-q1-v',
          prompt: '【变式纠错】圆的周长是 18.84 cm，它的面积是？',
          options: ['9.42 cm²', '18.84 cm²', '28.26 cm²', '56.52 cm²'],
          answerIndex: 2,
          explanation: 'r = 18.84 ÷ 3.14 ÷ 2 = 3 cm，S = 3.14 × 9 = 28.26 cm²。'
        }
      },
      {
        id: 'g6m1-q2',
        difficulty: '进阶',
        prompt: '把一个半径 3cm 的圆剪拼成一个近似长方形，这个长方形的周长比原来圆的周长增加了多少？',
        options: ['3 cm', '6 cm', '9.42 cm', '18.84 cm'],
        answerIndex: 1,
        errorTag: '剪拼周长变化遗漏',
        explanation: '上下两条长之和等于圆周长，左右两条宽是半径，因此增加 2r = 6 cm。',
        variant: {
          id: 'g6m1-q2-v',
          prompt: '【变式纠错】半圆直径 10 cm，它的周长是多少 cm？',
          options: ['15.7 cm', '25.7 cm', '31.4 cm', '20.7 cm'],
          answerIndex: 1,
          explanation: '半圆周长 = 3.14 × 5 + 10 = 25.7 cm。'
        }
      },
      {
        id: 'g6m1-q3',
        difficulty: '拓展',
        prompt: '外圆半径 6cm、内圆半径 4cm 的圆环面积是多少？（π 取 3.14）',
        options: ['12.56 cm²', '62.8 cm²', '31.4 cm²', '113.04 cm²'],
        answerIndex: 1,
        errorTag: '圆环计算错用(R-r)²',
        explanation: 'S = 3.14 × (6² - 4²) = 3.14 × 20 = 62.8 cm²，注意不是 (6-4)²！',
        variant: {
          id: 'g6m1-q3-v',
          prompt: '【变式纠错】大圆半径是小圆半径的 2 倍，大圆面积是小圆面积的几倍？',
          options: ['2 倍', '4 倍', '6 倍', '8 倍'],
          answerIndex: 1,
          explanation: '面积比等于半径比的平方：2² = 4 倍。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g6m1-r1',
        difficulty: '基础',
        prompt: '【终极验收】周长都是 16 厘米的长方形、正方形和圆，面积最大的是？',
        options: ['长方形', '正方形', '圆', '一样大'],
        answerIndex: 2,
        errorTag: '等周长面积比较',
        explanation: '周长相等的平面图形中，圆的面积最大。'
      },
      {
        id: 'g6m1-r2',
        difficulty: '进阶',
        prompt: '【终极验收】一个半圆半径为 2 分米，其周长为？',
        options: ['6.28 分米', '10.28 分米', '12.56 分米', '8.28 分米'],
        answerIndex: 1,
        errorTag: '半圆周长计算',
        explanation: '5.14 × 2 = 10.28（分米）。'
      }
    ]
  },
  {
    id: 'g6-chinese-1',
    gradeId: 'g6',
    subjectId: 'chinese',
    unitNumber: 2,
    unitTitle: '第二单元 · 点面结合写场面',
    title: '《狼牙山五壮士》《开国大典》点面结合手法',
    subtitle: '掌握小升初必考的“点面结合”阅读赏析与场面描写作文技法',
    textbookRef: '部编版 六年级上册 第二单元',
    estimatedMinutes: 12,
    xpReward: 140,
    keyPoints: ['“面”写整体宏大氛围，“点”写个体细节特写', '点面结合的表达效果', '古诗文豪情意境赏析'],
    diagnosticQuestions: [
      {
        id: 'g6c1-d1',
        difficulty: '基础',
        prompt: '《狼牙山五壮士》既写了五位战士共同痛击敌人的整体场景，又逐一描写了马宝玉、葛振林等人的动作神态，这种写法叫？',
        options: ['借物抒情', '点面结合', '欲扬先抑', '总分总结构'],
        answerIndex: 1,
        errorTag: '点面结合概念识别',
        explanation: '整体场景为“面”，具体到每个人物的动作神态为“点”，合称“点面结合”。'
      },
      {
        id: 'g6c1-d2',
        difficulty: '进阶',
        prompt: '在阅兵式或运动会场面描写中，运用“点面结合”最大的好处是？',
        options: ['字数凑得更多', '既展现宏大热烈的整体气势，又刻画出鲜明生动的人物细节，层次感强', '避免使用标点符号', '只突出一个主角即可'],
        answerIndex: 1,
        errorTag: '表达效果概括不完整',
        explanation: '有“面”才见格局气势，有“点”才见鲜活神韵，点面结合使场面立体感人。'
      }
    ],
    lessonCards: [
      {
        id: 'g6c1-l1',
        badge: '核心概念',
        title: '像电影镜头一样的“点面结合”',
        content: '把文章想象成拍电影：“面”是航拍全景，渲染整体氛围；“点”是特写镜头，聚焦具体人物的动作、语言、神态。',
        highlights: ['“面”的描写：全体群众欢呼、各兵种方阵整齐划一', '“点”的描写：马宝玉拧开盖子、胡福才紧绷着脸瞄准', '先面后点，或点面交错，画面立体丰满'],
        example: '《开国大典》阅兵式：先写受检阅部队总阵容（面），再分写海军、步兵、空军各兵种特色（点）。'
      },
      {
        id: 'g6c1-l2',
        badge: '口诀与模型',
        title: '点面结合阅读题满分公式',
        content: '遇到分析某段场面描写好处的题目，套用“识别—拆解—效果”三步法！',
        highlights: ['①点明手法：运用了点面结合的写法', '②具体分析：先写……（面），又细致刻画了……（点）', '③点出效果：既烘托出……的宏大氛围，又突出了人物……的精神品质'],
        example: '口诀：全景搭舞台，特写亮风采！'
      },
      {
        id: 'g6c1-l3',
        badge: '典例精析',
        title: '《七律·长征》夸张与对偶赏析',
        content: '“五岭逶迤腾细浪，乌蒙磅礴走泥丸”用极端夸张与工整对偶，写出红军藐视艰难的革命乐观主义精神。',
        highlights: ['总领句：“红军不怕远征难，万水千山只等闲”', '巧用“暖”“寒”对比，既写气候更写心理感受（喜悦与惊险）'],
        example: '背诵重点：金沙水拍云崖暖，大渡桥横铁索寒。'
      },
      {
        id: 'g6c1-l4',
        badge: '易错警示',
        title: '不要只写“面”成流水账',
        content: '六年级写《记一次校运会》时，很多同学通篇写“大家都在喊加油”，缺少 2-3 个具体人物的神态动作特写（点），文章就会平淡。',
        highlights: ['写活动至少抓 1 个全景 + 2 个特写人物', '特写必带动词与神态细节'],
        example: '点睛之笔：特写冲刺同学“青筋微凸的双手”和“紧抿的嘴唇”。'
      }
    ],
    flashcards: [
      {
        id: 'g6c1-f1',
        front: '点面结合中“点”与“面”分别指什么？',
        phoneticOrHint: '六年级核心语文要素',
        back: '“面”指整体概况与宏大氛围；“点”指个体人物的动作、语言、神态特写',
        mnemonic: '面是全景图，点是放大镜！'
      },
      {
        id: 'g6c1-f2',
        front: '《七律·长征》的总领句',
        phoneticOrHint: '必背名句',
        back: '红军不怕远征难，万水千山只等闲。',
        mnemonic: '首联定基调，不怕难、只等闲！'
      },
      {
        id: 'g6c1-f3',
        front: '“金沙水拍云崖暖”的“暖”字妙在哪里？',
        phoneticOrHint: '炼字赏析',
        back: '既写金沙江温暖气候，更烘托红军巧渡金沙江后的欢快喜悦心情',
        mnemonic: '暖写喜悦，寒写惊险！'
      },
      {
        id: 'g6c1-f4',
        front: '场面描写避免流水账的秘诀',
        phoneticOrHint: '写作提分',
        back: '既有全场气氛烘托（面），又抓 2-3 个精彩细节特写（点）',
        mnemonic: '全景 + 特写，文章活起来！'
      }
    ],
    quizQuestions: [
      {
        id: 'g6c1-q1',
        difficulty: '基础',
        prompt: '“广场上爆发出一阵排山倒海的掌声……坐在前排的少先队员激动地挥舞红领巾，眼眶湿润了。”运用的写法是？',
        options: ['列数字', '点面结合', '托物言志', '插叙'],
        answerIndex: 1,
        errorTag: '点面结合辨析',
        explanation: '“广场上”是全景（面），“前排的少先队员”是具体特写（点）。',
        variant: {
          id: 'g6c1-q1-v',
          prompt: '【变式纠错】下面属于“面”的描写的是？',
          options: ['班长马宝玉沉着地指挥战斗', '全班同学沸腾了，欢呼声响彻教学楼', '副班长葛振林打一枪就大吼一声', '宋学义扔手榴弹总要把胳膊抡一个圈'],
          answerIndex: 1,
          explanation: '“全班同学沸腾了”写整体场景，属于“面”。'
        }
      },
      {
        id: 'g6c1-q2',
        difficulty: '进阶',
        prompt: '“五岭逶迤腾细浪，乌蒙磅礴走泥丸”主要运用了哪两种修辞？',
        options: ['设问、反问', '夸张、对偶（兼比喻）', '拟人、排比', '借代、反复'],
        answerIndex: 1,
        errorTag: '古诗修辞辨析',
        explanation: '把绵延山脉夸张比作细浪与泥丸，且上下句字数词性工整对仗。',
        variant: {
          id: 'g6c1-q2-v',
          prompt: '【变式纠错】《七律·长征》表现的核心精神是？',
          options: ['思乡惆怅', '大无畏的革命英雄主义与乐观主义精神', '归隐山林', '珍惜时光'],
          answerIndex: 1,
          explanation: '全诗高度赞颂红军不畏艰险、乐观豪迈的英雄气概。'
        }
      },
      {
        id: 'g6c1-q3',
        difficulty: '拓展',
        prompt: '阅读《开国大典》阅兵式段落时，把各兵种依次详细介绍，在点面结合中属于什么？',
        options: ['只写了面没有点', '以多角度的“点”支撑宏大的“面”，展现人民军队威武雄壮', '跑题了', '说明文下定义'],
        answerIndex: 1,
        errorTag: '多点支撑结构理解',
        explanation: '多个兵种方阵的细致刻画作为“点”，与宏大阅兵场面的“面”相得益彰。',
        variant: {
          id: 'g6c1-q3-v',
          prompt: '【变式纠错】下面对《狼牙山五壮士》“痛击敌人”部分理解正确的是？',
          options: ['点面结合突出了集体英勇和个人特点', '只写了马宝玉一个人', '完全没有动作描写', '属于说明文'],
          answerIndex: 0,
          explanation: '既有整体战斗描写，又逐人刻画动作神态，极具画面感。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g6c1-r1',
        difficulty: '基础',
        prompt: '【终极验收】写“拔河比赛”时，想让文章最有现场感，最佳策略是？',
        options: ['只写裁判吹哨', '点面结合：写全场呐喊助威，再特写主力队员的动作表情', '只报最终比分', '抄写比赛规则'],
        answerIndex: 1,
        errorTag: '点面结合迁移运用',
        explanation: '全景加细节特写最有感染力。'
      },
      {
        id: 'g6c1-r2',
        difficulty: '进阶',
        prompt: '【终极验收】“更喜岷山千里雪”下一句是？',
        options: ['乌蒙磅礴走泥丸', '大渡桥横铁索寒', '三军过后尽开颜', '万水千山只等闲'],
        answerIndex: 2,
        errorTag: '古诗名句默写',
        explanation: '尾联：更喜岷山千里雪，三军过后尽开颜。'
      }
    ]
  },
  {
    id: 'g6-english-1',
    gradeId: 'g6',
    subjectId: 'english',
    unitNumber: 1,
    unitTitle: 'Unit 1-2 · Growing up & My summer holiday',
    title: '一般过去时规则与不规则动词精讲',
    subtitle: '攻克小升初英语核心语法关：was/were 与动词过去式精准切换',
    textbookRef: '沪教牛津深圳版 六年级上册 Module 1',
    estimatedMinutes: 12,
    xpReward: 140,
    keyPoints: ['am/is → was; are → were', '过去时时间标志 (yesterday / last week / ...ago)', '高频不规则动词 (went / saw / ate / had / took)'],
    diagnosticQuestions: [
      {
        id: 'g6e1-d1',
        difficulty: '基础',
        prompt: 'Alice ______ to Beijing and ______ the Great Wall last summer holiday.',
        options: ['go; visit', 'went; visited', 'goes; visits', 'went; visit'],
        answerIndex: 1,
        errorTag: '过去时动词未同步变过去式',
        explanation: 'last summer holiday 是一般过去时标志，and 连接并列动作，go → went，visit → visited。',
        speechText: 'Alice went to Beijing and visited the Great Wall last summer holiday.'
      },
      {
        id: 'g6e1-d2',
        difficulty: '进阶',
        prompt: '— Did you ______ a good time in Shenzhen Bay Park? — Yes, I ______.',
        options: ['had; did', 'have; did', 'had; was', 'have; do'],
        answerIndex: 1,
        errorTag: 'Did后未还原动词原形',
        explanation: '助动词 Did 同样是“照妖镜”，后面动词必须用原形 have；肯定回答用 Yes, I did。'
      }
    ],
    lessonCards: [
      {
        id: 'g6e1-l1',
        badge: '核心概念',
        title: '一般过去时的“时间坐标”',
        content: '只要看到表示过去的时间状语，谓语动词必须换成过去式！',
        highlights: ['高频时间标志：yesterday, last week/year, two days ago, in 2020, just now', 'be 动词过去式：am / is → was；are → were', '否定缩写：was not = wasn\'t；were not = weren\'t'],
        example: 'She was a cute baby six years ago. Now she is a primary school student.',
        speechText: 'She was a cute baby six years ago.',
        speechLang: 'en-US'
      },
      {
        id: 'g6e1-l2',
        badge: '口诀与模型',
        title: '小升初必背 10 组不规则动词过去式',
        content: '把这些每天高频出现的不规则动词练成肌肉记忆！',
        highlights: ['go → went；do → did；have → had；see → saw；eat → ate', 'take → took；buy → bought；spend → spent；swim → swam；come → came'],
        example: 'We spent a wonderful holiday and took many photos.',
        speechText: 'went, did, had, saw, ate, took, bought, spent',
        speechLang: 'en-US'
      },
      {
        id: 'g6e1-l3',
        badge: '典例精析',
        title: '助动词 did 的“照妖镜”铁律',
        content: '无论否定句 didn\'t 还是疑问句 Did...，后面实义动词统统恢复原形！',
        highlights: ['肯定句：I went to the museum.', '否定句：I didn\'t go to the museum.', '疑问句：Did you go to the museum? → Yes, I did. / No, I didn\'t.'],
        example: '千万别写 Did you went...? 助动词 did 已经扛起了过去时标志！'
      },
      {
        id: 'g6e1-l4',
        badge: '易错警示',
        title: 'was/were 不能与实义动词原形直接连用',
        content: '有 be 动词（was/were）通常接形容词、名词或介词短语；有实义动词动作就用 did 提问！',
        highlights: ['✓ Were you happy yesterday?（happy 是形容词）', '✓ Did you play football yesterday?（play 是实义动词）', '✕ Were you play football?'],
        example: '口诀：形容词找 was/were，动作找 did！'
      }
    ],
    flashcards: [
      {
        id: 'g6e1-f1',
        front: 'go / see / eat / take 的过去式',
        phoneticOrHint: '不规则动词核心组',
        back: 'went / saw / ate / took',
        mnemonic: '去 went、看 saw、吃 ate、拍 took！',
        speechText: 'went, saw, ate, took',
        speechLang: 'en-US'
      },
      {
        id: 'g6e1-f2',
        front: 'spend / buy / swim 的过去式',
        phoneticOrHint: '假期高频动词',
        back: 'spent / bought / swam',
        mnemonic: '度过 spent、买 bought、游泳 swam！',
        speechText: 'spent, bought, swam',
        speechLang: 'en-US'
      },
      {
        id: 'g6e1-f3',
        front: 'Did / didn\'t 后面的动词用什么形式？',
        phoneticOrHint: '高频防坑法则',
        back: '永远用动词原形！（例如：Did you go? / I didn\'t eat.）',
        mnemonic: 'Did 是照妖镜，动词现原形！'
      },
      {
        id: 'g6e1-f4',
        front: 'am/is 和 are 的过去式',
        phoneticOrHint: 'be动词变形',
        back: 'am/is → was；are → were',
        mnemonic: '单数 was，复数 were！',
        speechText: 'was, were',
        speechLang: 'en-US'
      }
    ],
    quizQuestions: [
      {
        id: 'g6e1-q1',
        difficulty: '基础',
        prompt: 'Her hair ______ short last year, and now it ______ long.',
        options: ['is; was', 'was; is', 'were; is', 'was; are'],
        answerIndex: 1,
        errorTag: '不可数名词hair主谓一致',
        explanation: 'hair 是不可数名词视为单数；last year 用 was，now 用 is。',
        variant: {
          id: 'g6e1-q1-v',
          prompt: '【变式纠错】Her eyes ______ big when she was a baby.',
          options: ['was', 'were', 'is', 'are'],
          answerIndex: 1,
          explanation: 'eyes 是复数，过去时用 were。'
        }
      },
      {
        id: 'g6e1-q2',
        difficulty: '进阶',
        prompt: 'Kitty didn\'t ______ her homework yesterday evening because she was ill.',
        options: ['did', 'does', 'do', 'doing'],
        answerIndex: 2,
        errorTag: 'didn\'t后未用动词原形',
        explanation: 'didn\'t 后必须接动词原形 do。',
        variant: {
          id: 'g6e1-q2-v',
          prompt: '【变式纠错】— What did you ______ for breakfast? — I ______ some bread.',
          options: ['have; had', 'had; had', 'have; have', 'had; have'],
          answerIndex: 0,
          explanation: '问句有 did 用原形 have，答句肯定过去时用 had。'
        }
      },
      {
        id: 'g6e1-q3',
        difficulty: '拓展',
        prompt: 'We ______ three days in Sanya and ______ in the sea last winter.',
        options: ['spend; swim', 'spent; swam', 'spended; swimmed', 'spent; swim'],
        answerIndex: 1,
        errorTag: '不规则过去式误加ed',
        explanation: 'spend → spent，swim → swam，都是不规则变化。',
        variant: {
          id: 'g6e1-q3-v',
          prompt: '【变式纠错】My dad ______ a new bike for me two days ago.',
          options: ['buy', 'buys', 'bought', 'buyed'],
          answerIndex: 2,
          explanation: 'two days ago 提示过去时，buy 过去式为 bought。'
        }
      }
    ],
    retestQuestions: [
      {
        id: 'g6e1-r1',
        difficulty: '基础',
        prompt: '【终极验收】— Did Joe ______ many photos in London? — Yes, he ______.',
        options: ['take; did', 'took; did', 'take; was', 'takes; does'],
        answerIndex: 0,
        errorTag: '一般过去时疑问与回答',
        explanation: 'Did 后用原形 take，回答用 Yes, he did。'
      },
      {
        id: 'g6e1-r2',
        difficulty: '进阶',
        prompt: '【终极验收】My family ______ happy at the beach yesterday.',
        options: ['did', 'were', 'are', 'do'],
        answerIndex: 1,
        errorTag: 'be动词过去式选用',
        explanation: 'happy 是形容词，yesterday 表过去，family 此处指家人（复数概念）选 were。'
      }
    ]
  }
];
