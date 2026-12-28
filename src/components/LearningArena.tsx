import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  Volume2,
  XCircle,
  Zap
} from 'lucide-react';
import { LOOP_STEPS, STUDENT_INFO, SUBJECTS } from '../data/curriculumMeta';
import { MathEasterEggModal } from './MathEasterEggModal';
import type {
  KnowledgeNode,
  LoopStep,
  MasteryStatus,
  MistakeCardDoc,
  QuizQuestion
} from '../types/learning';

interface StageCompletionPayload {
  node: KnowledgeNode;
  status: MasteryStatus;
  stars: number;
  diagnosticScore: number;
  firstQuizScore: number;
  retestScore: number;
  xpEarned: number;
  mistakes: Array<Omit<MistakeCardDoc, 'id' | 'ownerId' | 'updatedAt'>>;
}

interface LearningArenaProps {
  node: KnowledgeNode;
  initialStep?: LoopStep;
  petName?: string;
  petStage?: 1 | 2 | 3 | 4;
  onExit: () => void;
  onStageEvent?: (
    stage: 'diagnostic' | 'quiz' | 'correction' | 'retest' | 'mastered',
    score: number,
    xp: number
  ) => void;
  onComplete: (payload: StageCompletionPayload) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function speakText(text: string, lang: 'zh-CN' | 'en-US' = 'zh-CN') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang === 'en-US' ? 0.92 : 1.0;
    window.speechSynthesis.speak(utter);
  } catch {
    // Speech synthesis unavailable on device
  }
}

interface MissedRecord {
  question: QuizQuestion;
  chosenIndex: number;
}

export const LearningArena: React.FC<LearningArenaProps> = ({
  node,
  initialStep = 1,
  petName = '小科喵',
  petStage = 1,
  onExit,
  onStageEvent,
  onComplete
}) => {
  const [step, setStep] = useState<LoopStep>(initialStep);
  const [combo, setCombo] = useState<number>(0);

  // Step 1: Diagnostic
  const [diagIdx, setDiagIdx] = useState(0);
  const [diagSelected, setDiagSelected] = useState<number | null>(null);
  const [diagCorrect, setDiagCorrect] = useState(0);
  const [diagDone, setDiagDone] = useState(false);
  const [diagWeakTags, setDiagWeakTags] = useState<string[]>([]);

  // Step 2: Micro-lesson
  const [lessonIdx, setLessonIdx] = useState(0);

  // Step 3: BaiCiZhan Flashcards
  const [flashQueue, setFlashQueue] = useState<string[]>(() =>
    node.flashcards.map((c) => c.id)
  );
  const [flashSlashed, setFlashSlashed] = useState<string[]>([]);
  const [flashRevealed, setFlashRevealed] = useState(false);

  // Step 4: Quiz
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizMissed, setQuizMissed] = useState<MissedRecord[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  // Step 5: Targeted Correction
  const [corrIdx, setCorrIdx] = useState(0);
  const [corrSelected, setCorrSelected] = useState<number | null>(null);
  const [corrClearedCount, setCorrClearedCount] = useState(0);

  // Step 6: Final Retest
  const [retestIdx, setRetestIdx] = useState(0);
  const [retestSelected, setRetestSelected] = useState<number | null>(null);
  const [retestCorrect, setRetestCorrect] = useState(0);
  const [finishedSummary, setFinishedSummary] = useState<{
    status: MasteryStatus;
    stars: number;
    retestScore: number;
    xpEarned: number;
  } | null>(null);
  const [showMathEasterEgg, setShowMathEasterEgg] = useState<boolean>(false);

  const subjectInfo = SUBJECTS[node.subjectId];

  const diagnosticScore = Math.round(
    (diagCorrect / Math.max(1, node.diagnosticQuestions.length)) * 100
  );
  const firstQuizScore = Math.round(
    (quizCorrect / Math.max(1, node.quizQuestions.length)) * 100
  );

  // Build correction items: missed quiz questions OR bonus challenge from last quiz question if 100%
  const correctionItems = useMemo(() => {
    if (quizMissed.length > 0) {
      return quizMissed.map((m) => ({
        isBonus: false,
        original: m.question,
        wrongAnswerText: m.question.options[m.chosenIndex] || '',
        variant: m.question.variant || {
          id: `${m.question.id}-fallback`,
          prompt: `【巩固重练】${m.question.prompt}`,
          options: m.question.options,
          answerIndex: m.question.answerIndex,
          explanation: m.question.explanation
        }
      }));
    }
    const bonusQ = node.quizQuestions[node.quizQuestions.length - 1];
    return bonusQ?.variant
      ? [
          {
            isBonus: true,
            original: bonusQ,
            wrongAnswerText: '',
            variant: bonusQ.variant
          }
        ]
      : [];
  }, [quizMissed, node.quizQuestions]);

  // Step 1 handlers
  const currentDiagQ = node.diagnosticQuestions[diagIdx];
  const handleDiagSelect = (optIdx: number) => {
    if (diagSelected !== null) return;
    setDiagSelected(optIdx);
    const isRight = optIdx === currentDiagQ.answerIndex;
    if (isRight) {
      setDiagCorrect((c) => c + 1);
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
      setDiagWeakTags((prev) =>
        prev.includes(currentDiagQ.errorTag)
          ? prev
          : [...prev, currentDiagQ.errorTag]
      );
    }
  };

  const xpWeight = node.xpMultiplier ?? 1;

  const handleDiagNext = () => {
    if (diagIdx + 1 < node.diagnosticQuestions.length) {
      setDiagIdx((i) => i + 1);
      setDiagSelected(null);
    } else {
      setDiagDone(true);
      onStageEvent?.('diagnostic', diagnosticScore, Math.round(20 * xpWeight));
    }
  };

  // Step 3 Flashcards
  const currentFlashCard = useMemo(() => {
    if (flashQueue.length === 0) return null;
    return node.flashcards.find((c) => c.id === flashQueue[0]) || null;
  }, [flashQueue, node.flashcards]);

  const handleSlashCard = () => {
    if (!currentFlashCard) return;
    setFlashSlashed((prev) => [...prev, currentFlashCard.id]);
    setFlashQueue((prev) => prev.slice(1));
    setFlashRevealed(false);
    setCombo((c) => c + 1);
  };

  const handleRequeueCard = () => {
    if (!currentFlashCard) return;
    setFlashQueue((prev) => [...prev.slice(1), prev[0]]);
    setFlashRevealed(false);
  };

  // Step 4 Quiz handlers
  const currentQuizQ = node.quizQuestions[quizIdx];
  const handleQuizSelect = (optIdx: number) => {
    if (quizSelected !== null) return;
    setQuizSelected(optIdx);
    const isRight = optIdx === currentQuizQ.answerIndex;
    if (isRight) {
      setQuizCorrect((c) => c + 1);
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
      setQuizMissed((prev) => [
        ...prev,
        { question: currentQuizQ, chosenIndex: optIdx }
      ]);
    }
  };

  const handleQuizNext = () => {
    if (quizIdx + 1 < node.quizQuestions.length) {
      setQuizIdx((i) => i + 1);
      setQuizSelected(null);
    } else {
      setQuizDone(true);
      onStageEvent?.('quiz', firstQuizScore, Math.round(35 * xpWeight));
    }
  };

  // Step 5 Correction handlers
  const currentCorr = correctionItems[corrIdx];
  const handleCorrSelect = (optIdx: number) => {
    if (!currentCorr) return;
    if (corrSelected === currentCorr.variant.answerIndex) return;
    setCorrSelected(optIdx);
    if (optIdx === currentCorr.variant.answerIndex) {
      setCombo((c) => c + 1);
      setCorrClearedCount((c) => c + 1);
    } else {
      setCombo(0);
    }
  };

  const handleCorrNext = () => {
    if (corrIdx + 1 < correctionItems.length) {
      setCorrIdx((i) => i + 1);
      setCorrSelected(null);
    } else {
      onStageEvent?.('correction', 100, Math.round(25 * xpWeight));
      setStep(6);
    }
  };

  // Step 6 Retest handlers
  const currentRetestQ = node.retestQuestions[retestIdx];
  const handleRetestSelect = (optIdx: number) => {
    if (retestSelected !== null) return;
    setRetestSelected(optIdx);
    const isRight = optIdx === currentRetestQ.answerIndex;
    if (isRight) {
      setRetestCorrect((c) => c + 1);
      setCombo((c) => c + 1);
    } else {
      setCombo(0);
    }
  };

  const handleRetestNext = () => {
    if (retestIdx + 1 < node.retestQuestions.length) {
      setRetestIdx((i) => i + 1);
      setRetestSelected(null);
      return;
    }

    const total = Math.max(1, node.retestQuestions.length);
    const score = Math.round((retestCorrect / total) * 100);
    const status: MasteryStatus =
      score >= 85 ? 'green' : score >= 50 ? 'yellow' : 'red';
    const stars = score === 100 ? 3 : score >= 50 ? 2 : 1;
    const xpEarned =
      status === 'green'
        ? node.xpReward
        : Math.round(node.xpReward * 0.6);

    const mistakesPayload: Array<
      Omit<MistakeCardDoc, 'id' | 'ownerId' | 'updatedAt'>
    > = quizMissed.map((m) => ({
      nodeId: node.id,
      gradeId: node.gradeId,
      subjectId: node.subjectId,
      nodeTitle: node.title,
      questionId: m.question.id,
      prompt: m.question.prompt,
      wrongAnswer: m.question.options[m.chosenIndex] || '',
      correctAnswer: m.question.options[m.question.answerIndex] || '',
      errorTag: m.question.errorTag,
      explanation: m.question.explanation,
      resolved: status === 'green'
    }));

    setFinishedSummary({ status, stars, retestScore: score, xpEarned });
    if (node.subjectId === 'math') {
      setShowMathEasterEgg(true);
    }
    onComplete({
      node,
      status,
      stars,
      diagnosticScore,
      firstQuizScore,
      retestScore: score,
      xpEarned,
      mistakes: mistakesPayload
    });
  };

  const restartRetest = () => {
    setRetestIdx(0);
    setRetestSelected(null);
    setRetestCorrect(0);
    setFinishedSummary(null);
    setShowMathEasterEgg(false);
  };

  return (
    <div className="arena-overlay">
      <header className="arena-topbar">
        <div className="arena-topbar-inner">
          <div className="arena-head-row">
            <button
              type="button"
              className="back-btn"
              onClick={onExit}
              id="arena-exit-btn"
            >
              <ArrowLeft size={16} />
              返回知识图谱
            </button>

            <div className="arena-node-heading" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              <span>{subjectInfo.name} · {node.title}</span>
              {xpWeight > 1 && (
                <span className="xp-weight-pill">{xpWeight}× XP 加成</span>
              )}
            </div>

            <div className="combo-pill" title="当前连击">
              <Flame size={15} />
              <span>{combo} 连击</span>
            </div>
          </div>

          <nav className="stepper-rail" aria-label="六步闭环学习进度">
            {LOOP_STEPS.map((s) => {
              const isDone = s.step < step || Boolean(finishedSummary);
              const isActive = s.step === step && !finishedSummary;
              return (
                <button
                  key={s.step}
                  type="button"
                  className={`step-item ${isActive ? 'active' : ''} ${
                    isDone ? 'done' : ''
                  }`}
                  onClick={() => {
                    if (!finishedSummary && s.step <= step) setStep(s.step);
                  }}
                >
                  <span className="step-num">
                    {isDone ? <Check size={13} /> : s.step}
                  </span>
                  <span>{s.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="arena-body">
        {/* ==================== STEP 1: 摸底诊断 ==================== */}
        {step === 1 && !diagDone && currentDiagQ && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Target size={15} />
              第 1 步 · AI 摸底诊断（{diagIdx + 1} /{' '}
              {node.diagnosticQuestions.length}）
            </div>
            <h2 className="stage-heading">先测再学，精准定位薄弱点</h2>
            <p className="stage-lead">
              {node.textbookRef} · 请凭借现有基础独立作答
            </p>

            {currentDiagQ.speechText && (
              <button
                type="button"
                className="speech-btn"
                onClick={() => speakText(currentDiagQ.speechText!, 'en-US')}
              >
                <Volume2 size={15} />
                朗读英文例句
              </button>
            )}

            <p className="q-prompt">{currentDiagQ.prompt}</p>

            <div className="options-stack">
              {currentDiagQ.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (diagSelected !== null) {
                  if (idx === currentDiagQ.answerIndex) cls += ' correct';
                  else if (idx === diagSelected) cls += ' wrong';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={diagSelected !== null}
                    onClick={() => handleDiagSelect(idx)}
                  >
                    <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {diagSelected !== null && (
              <>
                <div
                  className={`feedback-box ${
                    diagSelected === currentDiagQ.answerIndex ? 'ok' : 'err'
                  }`}
                >
                  <div className="feedback-title">
                    {diagSelected === currentDiagQ.answerIndex ? (
                      <>
                        <CheckCircle2 size={17} /> 摸底回答正确！基础很扎实
                      </>
                    ) : (
                      <>
                        <XCircle size={17} /> 已定位薄弱点：{currentDiagQ.errorTag}
                      </>
                    )}
                  </div>
                  <div>{currentDiagQ.explanation}</div>
                </div>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleDiagNext}
                  >
                    {diagIdx + 1 < node.diagnosticQuestions.length
                      ? '下一道摸底题'
                      : '查看 AI 诊断报告'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {step === 1 && diagDone && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Sparkles size={15} />
              AI 精准学 · 摸底诊断报告
            </div>
            <h2 className="stage-heading">
              {diagnosticScore === 100
                ? '摸底全对！你对本关基础掌握得非常稳健'
                : diagnosticScore >= 50
                  ? '发现 1 处薄弱环节，接下来精准攻克！'
                  : '发现核心知识漏洞，跟着微课逐一打通！'}
            </h2>
            <p className="stage-lead">
              摸底得分：<strong>{diagnosticScore} 分</strong>（答对 {diagCorrect} /{' '}
              {node.diagnosticQuestions.length} 题）
            </p>

            {diagWeakTags.length > 0 ? (
              <div className="feedback-box err">
                <div className="feedback-title">
                  <Target size={16} /> 精准定位薄弱考点
                </div>
                <div>
                  {diagWeakTags.join('、')} —— 系统已为你匹配针对性微课精讲与闪卡强化。
                </div>
              </div>
            ) : (
              <div className="feedback-box ok">
                <div className="feedback-title">
                  <CheckCircle2 size={16} /> 状态良好（绿灯潜力）
                </div>
                <div>
                  你可以选择按完整流程快速复盘微课，或者直接跳级挑战“第 6 步终极验收”！
                </div>
              </div>
            )}

            <div className="btn-row">
              {diagnosticScore === 100 && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setStep(6)}
                >
                  <Zap size={16} />
                  跳级直通终极验收
                </button>
              )}
              <button
                type="button"
                className="btn-primary"
                onClick={() => setStep(2)}
              >
                进入第 2 步：名师微课精讲
                <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}

        {/* ==================== STEP 2: 互动教学（微课卡片） ==================== */}
        {step === 2 && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <BookOpen size={15} />
              第 2 步 · 名师微课精讲（卡片 {lessonIdx + 1} /{' '}
              {node.lessonCards.length}）
            </div>

            {(() => {
              const card = node.lessonCards[lessonIdx];
              return (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 8,
                      flexWrap: 'wrap'
                    }}
                  >
                    <span className="unit-tag">{card.badge}</span>
                    {card.speechText && (
                      <button
                        type="button"
                        className="speech-btn"
                        style={{ marginBottom: 0 }}
                        onClick={() =>
                          speakText(card.speechText!, card.speechLang || 'zh-CN')
                        }
                      >
                        <Volume2 size={15} />
                        点读语音示范
                      </button>
                    )}
                  </div>

                  <h2 className="stage-heading">{card.title}</h2>
                  <p className="stage-lead">{card.content}</p>

                  <ul className="lesson-highlights">
                    {card.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>

                  {card.example && (
                    <div className="lesson-example">
                      <strong>典型例析：</strong>
                      {card.example}
                    </div>
                  )}

                  <div className="btn-row">
                    {lessonIdx > 0 && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setLessonIdx((i) => i - 1)}
                      >
                        上一张卡片
                      </button>
                    )}
                    {lessonIdx + 1 < node.lessonCards.length ? (
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setLessonIdx((i) => i + 1)}
                      >
                        听懂了，下一张
                        <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-jade"
                        onClick={() => setStep(3)}
                      >
                        微课学完，进入第 3 步“斩考点”复习
                        <ArrowRight size={16} />
                      </button>
                    )}
                  </div>
                </>
              );
            })()}
          </section>
        )}

        {/* ==================== STEP 3: 闪电复习（百词斩模式） ==================== */}
        {step === 3 && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Zap size={15} />
              第 3 步 · 闪电记忆复习（已斩 {flashSlashed.length} /{' '}
              {node.flashcards.length} 张考点卡）
            </div>

            {currentFlashCard ? (
              <>
                <h2 className="stage-heading">百词斩式“斩考点”强化记忆</h2>
                <p className="stage-lead">
                  先在脑海里回想答案，再点击翻开卡片。彻底记住就点「秒懂·斩！」，拿不准就点「再记一遍」。
                </p>

                <div className="flashcard-stage">
                  {currentFlashCard.phoneticOrHint && (
                    <span className="flash-hint">
                      {currentFlashCard.phoneticOrHint}
                    </span>
                  )}
                  <div className="flash-front">{currentFlashCard.front}</div>

                  {currentFlashCard.speechText && (
                    <button
                      type="button"
                      className="speech-btn"
                      onClick={() =>
                        speakText(
                          currentFlashCard.speechText!,
                          currentFlashCard.speechLang || 'en-US'
                        )
                      }
                    >
                      <Volume2 size={15} />
                      点击听发音
                    </button>
                  )}

                  {!flashRevealed ? (
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => setFlashRevealed(true)}
                      style={{ marginTop: 6 }}
                    >
                      翻开答案与口诀
                    </button>
                  ) : (
                    <div className="flash-back">
                      <div className="flash-answer">{currentFlashCard.back}</div>
                      <div className="flash-mnemonic">
                        速记口诀：{currentFlashCard.mnemonic}
                      </div>
                    </div>
                  )}
                </div>

                {flashRevealed && (
                  <div className="btn-row" style={{ justifyContent: 'center' }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={handleRequeueCard}
                    >
                      <RotateCcw size={16} />
                      有点模糊，再记一遍
                    </button>
                    <button
                      type="button"
                      className="btn-jade"
                      onClick={handleSlashCard}
                    >
                      <Check size={17} />
                      秒懂 · 斩！
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 className="stage-heading">
                  太棒了！本关 {node.flashcards.length} 张核心考点卡已全部“斩”完！
                </h2>
                <p className="stage-lead">
                  记忆热身完成，现在进入第 4 步实战闯关测验，检验真实掌握水平。
                </p>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setStep(4)}
                  >
                    开始第 4 步：实战闯关测验
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {/* ==================== STEP 4: 闯关测验 ==================== */}
        {step === 4 && !quizDone && currentQuizQ && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Flame size={15} />
              第 4 步 · 实战闯关测验（{quizIdx + 1} / {node.quizQuestions.length}{' '}
              · {currentQuizQ.difficulty}题）
            </div>
            <h2 className="stage-heading">阶梯题组实战演练</h2>

            {currentQuizQ.speechText && (
              <button
                type="button"
                className="speech-btn"
                onClick={() => speakText(currentQuizQ.speechText!, 'en-US')}
              >
                <Volume2 size={15} />
                朗读英文题干
              </button>
            )}

            <p className="q-prompt">{currentQuizQ.prompt}</p>

            <div className="options-stack">
              {currentQuizQ.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (quizSelected !== null) {
                  if (idx === currentQuizQ.answerIndex) cls += ' correct';
                  else if (idx === quizSelected) cls += ' wrong';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={quizSelected !== null}
                    onClick={() => handleQuizSelect(idx)}
                  >
                    <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {quizSelected !== null && (
              <>
                <div
                  className={`feedback-box ${
                    quizSelected === currentQuizQ.answerIndex ? 'ok' : 'err'
                  }`}
                >
                  <div className="feedback-title">
                    {quizSelected === currentQuizQ.answerIndex ? (
                      <>
                        <CheckCircle2 size={17} /> 回答正确！连击 +1
                      </>
                    ) : (
                      <>
                        <XCircle size={17} /> 已加入本关靶向纠错清单（错因：
                        {currentQuizQ.errorTag}）
                      </>
                    )}
                  </div>
                  <div>{currentQuizQ.explanation}</div>
                </div>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={handleQuizNext}
                  >
                    {quizIdx + 1 < node.quizQuestions.length
                      ? '下一题'
                      : '查看测验结果并进入纠正'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {step === 4 && quizDone && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Target size={15} />
              实战测验反馈单
            </div>
            <h2 className="stage-heading">
              测验得分：{firstQuizScore} 分（答对 {quizCorrect} /{' '}
              {node.quizQuestions.length} 题）
            </h2>
            <p className="stage-lead">
              {quizMissed.length === 0
                ? '全对零失误！接下来为你开启 1 道“举一反三”学霸拓展变式题，进一步稳固！'
                : `系统已为你抓取 ${quizMissed.length} 道错题并生成同考点变式题，逐一彻底纠正后再参加终极验收！`}
            </p>
            <div className="btn-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setStep(5)}
              >
                进入第 5 步：错因靶向纠正
                <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}

        {/* ==================== STEP 5: 精准纠正（同考点变式） ==================== */}
        {step === 5 && currentCorr && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Sparkles size={15} />
              第 5 步 ·{' '}
              {currentCorr.isBonus
                ? '零错题 · 学霸举一反三挑战'
                : `错因靶向纠正（${corrIdx + 1} / ${correctionItems.length}）`}
            </div>

            {!currentCorr.isBonus ? (
              <div className="feedback-box err" style={{ marginBottom: 18 }}>
                <div className="feedback-title">
                  原题错因诊断：{currentCorr.original.errorTag}
                </div>
                <div style={{ marginBottom: 6 }}>
                  <strong>原题：</strong>
                  {currentCorr.original.prompt}
                </div>
                <div style={{ marginBottom: 6 }}>
                  <strong>你的作答：</strong>
                  {currentCorr.wrongAnswerText} ｜ <strong>正确答案：</strong>
                  {currentCorr.original.options[currentCorr.original.answerIndex]}
                </div>
                <div>
                  <strong>名师点拨：</strong>
                  {currentCorr.original.explanation}
                </div>
              </div>
            ) : (
              <div className="feedback-box ok" style={{ marginBottom: 18 }}>
                <div className="feedback-title">
                  <CheckCircle2 size={16} /> 初测满分奖励：举一反三变式过关
                </div>
                <div>做对下面这道同源变式题，即可直接向三星终极验收冲锋！</div>
              </div>
            )}

            <p className="q-prompt">{currentCorr.variant.prompt}</p>

            <div className="options-stack">
              {currentCorr.variant.options.map((opt, idx) => {
                let cls = 'option-btn';
                const solved = corrSelected === currentCorr.variant.answerIndex;
                if (corrSelected !== null) {
                  if (solved && idx === currentCorr.variant.answerIndex) {
                    cls += ' correct';
                  } else if (idx === corrSelected && !solved) {
                    cls += ' wrong';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    onClick={() => handleCorrSelect(idx)}
                  >
                    <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {corrSelected !== null && (
              <>
                {corrSelected === currentCorr.variant.answerIndex ? (
                  <>
                    <div className="feedback-box ok">
                      <div className="feedback-title">
                        <CheckCircle2 size={17} /> 变式纠错成功！这个坑再也难不倒你了
                      </div>
                      <div>{currentCorr.variant.explanation}</div>
                    </div>
                    <div className="btn-row">
                      <button
                        type="button"
                        className="btn-jade"
                        onClick={handleCorrNext}
                      >
                        {corrIdx + 1 < correctionItems.length
                          ? '攻克下一道错题'
                          : `纠错通关（已攻克 ${corrClearedCount} 题），进入第 6 步再次测验`}
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="feedback-box err">
                    <div className="feedback-title">
                      <XCircle size={17} /> 差一点点！再细看上方点拨重新选一次
                    </div>
                    <div>本题需要选对才算彻底纠错通关，别着急，再思考一下！</div>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {/* ==================== STEP 6: 再次测验（终极通关验收） ==================== */}
        {step === 6 && !finishedSummary && currentRetestQ && (
          <section className="stage-card">
            <div className="stage-eyebrow">
              <Award size={15} />
              第 6 步 · 再次测验·终极通关验收（{retestIdx + 1} /{' '}
              {node.retestQuestions.length}）
            </div>
            <h2 className="stage-heading">最后冲刺！全对点亮三星绿灯徽章</h2>
            <p className="stage-lead">
              独立验收新题，检验“摸底—教学—复习—测验—纠正”全闭环真实成效。
            </p>

            <p className="q-prompt">{currentRetestQ.prompt}</p>

            <div className="options-stack">
              {currentRetestQ.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (retestSelected !== null) {
                  if (idx === currentRetestQ.answerIndex) cls += ' correct';
                  else if (idx === retestSelected) cls += ' wrong';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={retestSelected !== null}
                    onClick={() => handleRetestSelect(idx)}
                  >
                    <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {retestSelected !== null && (
              <>
                <div
                  className={`feedback-box ${
                    retestSelected === currentRetestQ.answerIndex ? 'ok' : 'err'
                  }`}
                >
                  <div className="feedback-title">
                    {retestSelected === currentRetestQ.answerIndex ? (
                      <>
                        <CheckCircle2 size={17} /> 漂亮！验收命中
                      </>
                    ) : (
                      <>
                        <XCircle size={17} /> 惜败一题，看解析巩固一下
                      </>
                    )}
                  </div>
                  <div>{currentRetestQ.explanation}</div>
                </div>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn-jade"
                    onClick={handleRetestNext}
                  >
                    {retestIdx + 1 < node.retestQuestions.length
                      ? '最后一题'
                      : '生成本关通关反馈报告'}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {/* ==================== 通关反馈庆祝卡 ==================== */}
        {finishedSummary && (
          <section className="stage-card" style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                gap: 8,
                marginBottom: 14,
                justifyContent: 'center'
              }}
            >
              {[1, 2, 3].map((n) => (
                <Star
                  key={n}
                  size={40}
                  fill={n <= finishedSummary.stars ? '#e5a01d' : '#e6e0d4'}
                  color={n <= finishedSummary.stars ? '#d48d0c' : '#cfc7b8'}
                />
              ))}
            </div>

            <h2 className="stage-heading" style={{ fontSize: 24 }}>
              {finishedSummary.status === 'green'
                ? '恭喜李嘉英！本知识点三星精通通关！'
                : '本轮学习已完成，再冲一次即可点亮绿灯！'}
            </h2>
            <p className="stage-lead">
              {node.unitTitle} · {node.title}
            </p>

            <div
              className="stats-grid"
              style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 18 }}
            >
              <div className="stat-card">
                <div className="stat-card-label">摸底得分</div>
                <div className="stat-card-value">{diagnosticScore}%</div>
              </div>
              <div className="stat-card">
                <div className="stat-card-label">再次测验验收</div>
                <div
                  className="stat-card-value"
                  style={{
                    color:
                      finishedSummary.status === 'green'
                        ? 'var(--brand-jade)'
                        : 'var(--brand-amber)'
                  }}
                >
                  {finishedSummary.retestScore}%
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-card-label">
                  获得星耀 XP{xpWeight > 1 ? `（${xpWeight}×权重）` : ''}
                </div>
                <div
                  className="stat-card-value"
                  style={{ color: 'var(--brand-gold)' }}
                >
                  +{finishedSummary.xpEarned}
                </div>
              </div>
            </div>

            <div className="btn-row" style={{ justifyContent: 'center' }}>
              {node.subjectId === 'math' && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowMathEasterEgg(true)}
                >
                  <Sparkles size={16} />
                  再看一次数学彩蛋 🎁
                </button>
              )}
              {finishedSummary.status !== 'green' && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={restartRetest}
                >
                  <RotateCcw size={16} />
                  立即再测一次冲绿灯
                </button>
              )}
              <button
                type="button"
                className="btn-primary"
                onClick={onExit}
              >
                返回知识图谱挑战下一关
                <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}
      </main>

      {showMathEasterEgg && finishedSummary && node.subjectId === 'math' && (
        <MathEasterEggModal
          studentName={STUDENT_INFO.name}
          nodeTitle={node.title}
          score={finishedSummary.retestScore}
          status={finishedSummary.status}
          xpEarned={finishedSummary.xpEarned}
          petName={petName}
          petStage={petStage}
          onClose={() => setShowMathEasterEgg(false)}
        />
      )}
    </div>
  );
};
