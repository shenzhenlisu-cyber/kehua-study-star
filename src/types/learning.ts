export type StageId = 'primary' | 'middle' | 'high';

export type GradeId = 'g5' | 'g6' | 'g7' | 'g8' | 'g9' | 'g10' | 'g11' | 'g12';

export type SubjectId =
  | 'chinese'
  | 'math'
  | 'english'
  | 'morality'
  | 'science'
  | 'physics'
  | 'chemistry'
  | 'biology';

export type NodeTier = 'sync' | 'advanced';

export type MasteryStatus = 'unstarted' | 'red' | 'yellow' | 'green';

export type LoopStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface GradeInfo {
  id: GradeId;
  name: string;
  shortName: string;
  stage: StageId;
  stageLabel: string;
  schoolSystem: string;
  tagline: string;
  subjects: SubjectId[];
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  color: string;
  softBg: string;
  accentHex: string;
}

export interface TextbookMapping {
  publisher: string;
  editionNote: string;
  schoolAlignment: string;
}

export interface QuizQuestion {
  id: string;
  difficulty: '基础' | '进阶' | '拓展';
  prompt: string;
  options: [string, string, string, string];
  answerIndex: number;
  errorTag: string;
  explanation: string;
  speechText?: string;
  variant?: {
    id: string;
    prompt: string;
    options: [string, string, string, string];
    answerIndex: number;
    explanation: string;
  };
}

export interface MicroLessonCard {
  id: string;
  badge: '核心概念' | '口诀与模型' | '典例精析' | '易错警示' | '拓展思维';
  title: string;
  content: string;
  highlights: string[];
  example?: string;
  speechText?: string;
  speechLang?: 'zh-CN' | 'en-US';
}

export interface FlashCard {
  id: string;
  front: string;
  phoneticOrHint?: string;
  back: string;
  mnemonic: string;
  speechText?: string;
  speechLang?: 'zh-CN' | 'en-US';
}

export interface KnowledgeNode {
  id: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  unitNumber: number;
  unitTitle: string;
  title: string;
  subtitle: string;
  textbookRef: string;
  tier?: NodeTier;
  tierLabel?: string;
  priority?: 'must-memorize' | 'normal';
  priorityLabel?: string;
  xpMultiplier?: number;
  estimatedMinutes: number;
  xpReward: number;
  keyPoints: string[];
  diagnosticQuestions: QuizQuestion[];
  lessonCards: MicroLessonCard[];
  flashcards: FlashCard[];
  quizQuestions: QuizQuestion[];
  retestQuestions: QuizQuestion[];
}

export interface TopSchoolResource {
  rank: number;
  id: string;
  schoolName: string;
  city: string;
  region: '北京' | '上海' | '广深' | '华东' | '中西部';
  specialty: '数学奥数' | '大语文阅读' | '外语特色' | '科学科创' | '综合拔尖';
  highlightBadge: string;
  packTitle: string;
  summary: string;
  coreMethods: string[];
  sampleChallenge: {
    title: string;
    question: string;
    insight: string;
  };
  dailyHabit: string;
  recommendedSubject: SubjectId;
}

export interface StudentProfileDoc {
  ownerId: string;
  studentName: string;
  schoolName: string;
  currentGradeId: GradeId;
  currentSubjectId: SubjectId;
  totalXp: number;
  streakDays: number;
  completedNodesCount: number;
  updatedAt: string;
}

export interface KnowledgeProgressDoc {
  ownerId: string;
  nodeId: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  status: MasteryStatus;
  currentStep: LoopStep;
  stars: number;
  diagnosticScore: number;
  firstQuizScore: number;
  retestScore: number;
  attempts: number;
  updatedAt: string;
}

export interface MistakeCardDoc {
  id?: string;
  ownerId: string;
  nodeId: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  nodeTitle: string;
  questionId: string;
  prompt: string;
  wrongAnswer: string;
  correctAnswer: string;
  errorTag: string;
  explanation: string;
  resolved: boolean;
  updatedAt: string;
}

export interface StudyLogDoc {
  id?: string;
  ownerId: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  nodeId: string;
  nodeTitle: string;
  stage: 'diagnostic' | 'quiz' | 'correction' | 'retest' | 'mastered';
  score: number;
  xpEarned: number;
  createdAt: string;
}

export interface PetFoodItem {
  id: string;
  name: string;
  emoji: string;
  xpCost: number;
  growthGain: number;
  protectionGain: number;
  tag: string;
  accent: 'milk' | 'fish' | 'meat' | 'salmon' | 'shield' | 'feast';
  description: string;
  catReaction: string;
}

export interface PetFeedLog {
  id: string;
  type: 'buy_and_feed' | 'buy' | 'feed' | 'daily_decay';
  foodId: string;
  foodName: string;
  xpSpent: number;
  growthGain: number;
  protectionGain: number;
  createdAt: string;
}

export interface PetDecaySummary {
  date: string;
  daysElapsed: number;
  growthLost: number;
  protectionLost: number;
  shieldsConsumed: number;
}

export interface PetStateDoc {
  name: string;
  nameUpdatedAt: string;
  growthValue: number;
  protectionValue: number;
  shieldCount: number;
  spentXp: number;
  inventory: Record<string, number>;
  totalFeeds: number;
  pettingCount: number;
  lastFedAt: string | null;
  lastDecayDate?: string;
  lastDecaySummary?: PetDecaySummary | null;
  feedLogs: PetFeedLog[];
}

