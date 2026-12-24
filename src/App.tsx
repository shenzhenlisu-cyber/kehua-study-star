import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Cloud,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  LogOut,
  Play,
  Sparkles,
  Star,
  Trophy,
  Zap
} from 'lucide-react';
import { auth, signInWithGoogle, signOutAccount } from './firebase';
import {
  ALL_KNOWLEDGE_NODES,
  getGradeInfo,
  getNodesByGradeAndSubject,
  getTextbookMapping
} from './data/curriculumIndex';
import { GRADES, LOOP_STEPS, STUDENT_INFO, SUBJECTS } from './data/curriculumMeta';
import {
  appendStudyLog,
  saveKnowledgeProgress,
  saveMistakeCard,
  saveStudentProfile,
  subscribeUserLearningData
} from './services/learningStore';
import { PasscodeGate } from './components/PasscodeGate';
import { LearningArena } from './components/LearningArena';
import { AnalyticsView } from './components/AnalyticsAndMistakes';
import { TopSchoolsHub } from './components/TopSchoolsHub';
import type {
  GradeId,
  KnowledgeNode,
  KnowledgeProgressDoc,
  MasteryStatus,
  MistakeCardDoc,
  NodeTier,
  StudyLogDoc,
  SubjectId
} from './types/learning';

type ActiveTab = 'map' | 'schools' | 'analytics' | 'mistakes';
type TierFilter = 'all' | NodeTier;

const STATUS_META: Record<
  MasteryStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  green: { label: '绿灯精通', dotClass: 'green', badgeClass: 'green' },
  yellow: { label: '黄灯待巩固', dotClass: 'yellow', badgeClass: 'yellow' },
  red: { label: '红灯待攻克', dotClass: 'red', badgeClass: 'red' },
  unstarted: { label: '待探索', dotClass: 'unstarted', badgeClass: 'unstarted' }
};

export const App: React.FC = () => {
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [authFallbackUrl, setAuthFallbackUrl] = useState<string | null>(null);
  const [authHint, setAuthHint] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [gradeId, setGradeId] = useState<GradeId>(STUDENT_INFO.defaultGradeId);
  const [subjectId, setSubjectId] = useState<SubjectId>(
    STUDENT_INFO.defaultSubjectId
  );
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');

  const [progressMap, setProgressMap] = useState<
    Record<string, KnowledgeProgressDoc>
  >({});
  const [mistakes, setMistakes] = useState<MistakeCardDoc[]>([]);
  const [logs, setLogs] = useState<StudyLogDoc[]>([]);
  const [totalXp, setTotalXp] = useState<number>(0);
  const [streakDays, setStreakDays] = useState<number>(1);

  const [activeNode, setActiveNode] = useState<KnowledgeNode | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  useEffect(() => {
    let unsubData: (() => void) | null = null;
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubData?.();
      unsubData = null;
      setUser(currentUser);
      if (!currentUser) return;

      setAuthFallbackUrl(null);
      setAuthHint(null);
      unsubData = subscribeUserLearningData(currentUser.uid, {
        onProfile: (profile) => {
          if (profile) {
            setGradeId(profile.currentGradeId);
            setSubjectId(profile.currentSubjectId);
            setTotalXp(profile.totalXp);
            setStreakDays(profile.streakDays);
          }
        },
        onProgress: (map) => setProgressMap(map),
        onMistakes: (cards) => setMistakes(cards),
        onLogs: (list) => setLogs(list),
        onError: () => {
          showToast('云端数据读取受限，请稍候重试');
        }
      });
    });

    return () => {
      unsubData?.();
      unsubAuth();
    };
  }, []);

  const currentGrade = useMemo(() => getGradeInfo(gradeId), [gradeId]);
  const currentTextbook = useMemo(
    () => getTextbookMapping(gradeId, subjectId),
    [gradeId, subjectId]
  );
  const subjectNodes = useMemo(
    () => getNodesByGradeAndSubject(gradeId, subjectId),
    [gradeId, subjectId]
  );

  const visibleNodes = useMemo(() => {
    if (tierFilter === 'all') return subjectNodes;
    return subjectNodes.filter(
      (n) => (n.tier || 'sync') === tierFilter
    );
  }, [subjectNodes, tierFilter]);

  const advancedCountInSubject = useMemo(
    () => subjectNodes.filter((n) => n.tier === 'advanced').length,
    [subjectNodes]
  );

  const handleGradeChange = (nextGradeId: GradeId) => {
    setGradeId(nextGradeId);
    setTierFilter('all');
    const nextGrade = getGradeInfo(nextGradeId);
    const nextSubject = nextGrade.subjects.includes(subjectId)
      ? subjectId
      : nextGrade.subjects[0];
    setSubjectId(nextSubject);
    if (auth.currentUser) {
      void saveStudentProfile({
        currentGradeId: nextGradeId,
        currentSubjectId: nextSubject,
        totalXp,
        streakDays,
        completedNodesCount: Object.values(progressMap).filter(
          (p) => p.status === 'green'
        ).length
      });
    }
  };

  const handleSubjectChange = (nextSubject: SubjectId) => {
    setSubjectId(nextSubject);
    setTierFilter('all');
    if (auth.currentUser) {
      void saveStudentProfile({
        currentGradeId: gradeId,
        currentSubjectId: nextSubject,
        totalXp,
        streakDays,
        completedNodesCount: Object.values(progressMap).filter(
          (p) => p.status === 'green'
        ).length
      });
    }
  };

  const handleJumpFromTopSchool = (targetSubject: SubjectId) => {
    const targetGrade: GradeId =
      currentGrade.stage === 'primary' ? gradeId : 'g5';
    setGradeId(targetGrade);
    setSubjectId(targetSubject);
    setTierFilter('all');
    setActiveTab('map');
    showToast(`已切换至「${getGradeInfo(targetGrade).shortName} · ${SUBJECTS[targetSubject].name}」`);
  };

  const handleCloudSignIn = async () => {
    const res = await signInWithGoogle();
    if (res.user) {
      showToast('已登录 Google 账号，手机、平板与电脑进度将自动云端同步！');
      const masteredCount = Object.values(progressMap).filter(
        (p) => p.status === 'green'
      ).length;
      await saveStudentProfile({
        currentGradeId: gradeId,
        currentSubjectId: subjectId,
        totalXp,
        streakDays,
        completedNodesCount: masteredCount
      });
      for (const prog of Object.values(progressMap)) {
        await saveKnowledgeProgress({
          nodeId: prog.nodeId,
          gradeId: prog.gradeId,
          subjectId: prog.subjectId,
          status: prog.status,
          currentStep: prog.currentStep,
          stars: prog.stars,
          diagnosticScore: prog.diagnosticScore,
          firstQuizScore: prog.firstQuizScore,
          retestScore: prog.retestScore,
          attempts: prog.attempts
        });
      }
      for (const card of mistakes) {
        await saveMistakeCard({
          nodeId: card.nodeId,
          gradeId: card.gradeId,
          subjectId: card.subjectId,
          nodeTitle: card.nodeTitle,
          questionId: card.questionId,
          prompt: card.prompt,
          wrongAnswer: card.wrongAnswer,
          correctAnswer: card.correctAnswer,
          errorTag: card.errorTag,
          explanation: card.explanation,
          resolved: card.resolved
        });
      }
    } else if (res.fallbackUrl) {
      setAuthFallbackUrl(res.fallbackUrl);
      setAuthHint(res.errorMessage || '请在新浏览器窗口打开以完成登录');
    } else if (res.errorMessage) {
      setAuthHint(res.errorMessage);
    }
  };

  const handleSignOut = async () => {
    await signOutAccount();
    setProgressMap({});
    setMistakes([]);
    setLogs([]);
    setTotalXp(0);
    showToast('已退出云端账号');
  };

  const handleStageEvent = (
    stage: 'diagnostic' | 'quiz' | 'correction' | 'retest' | 'mastered',
    score: number,
    xp: number
  ) => {
    if (!activeNode) return;
    const now = new Date().toISOString();
    const newLog: StudyLogDoc = {
      ownerId: auth.currentUser?.uid || '',
      gradeId: activeNode.gradeId,
      subjectId: activeNode.subjectId,
      nodeId: activeNode.id,
      nodeTitle: activeNode.title,
      stage,
      score,
      xpEarned: xp,
      createdAt: now
    };
    setLogs((prev) => [newLog, ...prev].slice(0, 40));
    if (auth.currentUser) {
      void appendStudyLog({
        gradeId: activeNode.gradeId,
        subjectId: activeNode.subjectId,
        nodeId: activeNode.id,
        nodeTitle: activeNode.title,
        stage,
        score,
        xpEarned: xp
      });
    }
  };

  const handleNodeComplete = async (payload: {
    node: KnowledgeNode;
    status: MasteryStatus;
    stars: number;
    diagnosticScore: number;
    firstQuizScore: number;
    retestScore: number;
    xpEarned: number;
    mistakes: Array<Omit<MistakeCardDoc, 'id' | 'ownerId' | 'updatedAt'>>;
  }) => {
    const prev = progressMap[payload.node.id];
    const nextProgress: KnowledgeProgressDoc = {
      ownerId: auth.currentUser?.uid || '',
      nodeId: payload.node.id,
      gradeId: payload.node.gradeId,
      subjectId: payload.node.subjectId,
      status: prev?.status === 'green' ? 'green' : payload.status,
      currentStep: 6,
      stars: Math.max(prev?.stars || 0, payload.stars),
      diagnosticScore: payload.diagnosticScore,
      firstQuizScore: payload.firstQuizScore,
      retestScore: Math.max(prev?.retestScore || 0, payload.retestScore),
      attempts: (prev?.attempts || 0) + 1,
      updatedAt: new Date().toISOString()
    };

    const nextXp = totalXp + payload.xpEarned;
    const nextMap = { ...progressMap, [payload.node.id]: nextProgress };
    const completedCount = Object.values(nextMap).filter(
      (p) => p.status === 'green'
    ).length;

    setProgressMap(nextMap);
    setTotalXp(nextXp);

    if (payload.mistakes.length > 0) {
      const now = new Date().toISOString();
      setMistakes((existing) => {
        const merged = [...existing];
        payload.mistakes.forEach((m) => {
          const idx = merged.findIndex(
            (e) => e.nodeId === m.nodeId && e.questionId === m.questionId
          );
          const item: MistakeCardDoc = {
            ...m,
            ownerId: auth.currentUser?.uid || '',
            updatedAt: now
          };
          if (idx >= 0) merged[idx] = item;
          else merged.unshift(item);
        });
        return merged;
      });
    }

    if (auth.currentUser) {
      await Promise.all([
        saveKnowledgeProgress({
          nodeId: nextProgress.nodeId,
          gradeId: nextProgress.gradeId,
          subjectId: nextProgress.subjectId,
          status: nextProgress.status,
          currentStep: nextProgress.currentStep,
          stars: nextProgress.stars,
          diagnosticScore: nextProgress.diagnosticScore,
          firstQuizScore: nextProgress.firstQuizScore,
          retestScore: nextProgress.retestScore,
          attempts: nextProgress.attempts
        }),
        saveStudentProfile({
          currentGradeId: gradeId,
          currentSubjectId: subjectId,
          totalXp: nextXp,
          streakDays,
          completedNodesCount: completedCount
        }),
        appendStudyLog({
          gradeId: payload.node.gradeId,
          subjectId: payload.node.subjectId,
          nodeId: payload.node.id,
          nodeTitle: payload.node.title,
          stage: payload.status === 'green' ? 'mastered' : 'retest',
          score: payload.retestScore,
          xpEarned: payload.xpEarned
        }),
        ...payload.mistakes.map((m) => saveMistakeCard(m))
      ]);
      showToast('本关成绩与错题反馈已实时同步到云端！');
    } else {
      showToast('本关已完成！点击顶部“开启云端同步”即可跨设备永久保存成绩');
    }
  };

  const handleToggleMistakeResolved = async (card: MistakeCardDoc) => {
    const nextResolved = !card.resolved;
    if (!auth.currentUser) {
      const signInRes = await signInWithGoogle();
      if (!signInRes.user) {
        if (signInRes.fallbackUrl) {
          setAuthFallbackUrl(signInRes.fallbackUrl);
          setAuthHint(signInRes.errorMessage || '请在新浏览器窗口打开完成云端登录');
        }
        return;
      }
    }
    setMistakes((prev) =>
      prev.map((m) =>
        m.nodeId === card.nodeId && m.questionId === card.questionId
          ? { ...m, resolved: nextResolved }
          : m
      )
    );
    await saveMistakeCard({
      nodeId: card.nodeId,
      gradeId: card.gradeId,
      subjectId: card.subjectId,
      nodeTitle: card.nodeTitle,
      questionId: card.questionId,
      prompt: card.prompt,
      wrongAnswer: card.wrongAnswer,
      correctAnswer: card.correctAnswer,
      errorTag: card.errorTag,
      explanation: card.explanation,
      resolved: nextResolved
    });
    showToast(nextResolved ? '已标记为掌握并同步云端' : '已移回待巩固清单');
  };

  const unresolvedMistakesCount = mistakes.filter((m) => !m.resolved).length;
  const totalMasteredCount = Object.values(progressMap).filter(
    (p) => p.status === 'green'
  ).length;

  if (!unlocked) {
    return <PasscodeGate onUnlocked={() => setUnlocked(true)} />;
  }

  if (activeNode) {
    return (
      <>
        {toast && <div className="toast-pill">{toast}</div>}
        <LearningArena
          node={activeNode}
          onExit={() => setActiveNode(null)}
          onStageEvent={handleStageEvent}
          onComplete={(payload) => void handleNodeComplete(payload)}
        />
      </>
    );
  }

  return (
    <div className="app-shell">
      {toast && <div className="toast-pill">{toast}</div>}

      <header className="top-header">
        <div className="header-inner">
          <div className="brand-lockup">
            <img
              src="/mascot.jpg"
              alt="科华智学星"
              className="brand-avatar"
            />
            <div className="brand-meta">
              <h1>{STUDENT_INFO.systemName}</h1>
              <p>
                {STUDENT_INFO.name} · {STUDENT_INFO.school}
              </p>
            </div>
          </div>

          <nav className="desktop-nav" aria-label="主导航">
            <button
              type="button"
              className={`nav-pill ${activeTab === 'map' ? 'active' : ''}`}
              onClick={() => setActiveTab('map')}
            >
              <Compass size={15} />
              知识图谱闯关
            </button>
            <button
              type="button"
              id="nav-top-schools-btn"
              className={`nav-pill ${activeTab === 'schools' ? 'active' : ''}`}
              onClick={() => setActiveTab('schools')}
            >
              <Award size={15} />
              全国名校Top30
            </button>
            <button
              type="button"
              className={`nav-pill ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart3 size={15} />
              学情报告
            </button>
            <button
              type="button"
              className={`nav-pill ${activeTab === 'mistakes' ? 'active' : ''}`}
              onClick={() => setActiveTab('mistakes')}
            >
              <BookOpen size={15} />
              错题本
              {unresolvedMistakesCount > 0 && (
                <span className="nav-badge">{unresolvedMistakesCount}</span>
              )}
            </button>
          </nav>

          <div className="header-actions">
            <div className="xp-chip" title="累计星耀经验值">
              <Trophy size={14} />
              <span>{totalXp} XP</span>
            </div>

            {user ? (
              <button
                type="button"
                className="sync-btn connected"
                onClick={() => void handleSignOut()}
                title={`已登录：${user.email || '云端账号'}，点击退出`}
              >
                <CheckCircle2 size={15} />
                <span>已云端同步</span>
                <LogOut size={13} />
              </button>
            ) : (
              <button
                type="button"
                className="sync-btn"
                id="cloud-sync-btn"
                onClick={() => void handleCloudSignIn()}
              >
                <Cloud size={15} />
                <span>开启云端同步</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main-container">
        {(authFallbackUrl || authHint) && (
          <div className="sync-alert-bar" role="alert">
            <span>{authHint}</span>
            {authFallbackUrl && (
              <a
                href={authFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sync-alert-link"
              >
                在新浏览器窗口打开登录
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}

        {activeTab === 'map' && (
          <>
            <section className="student-hero">
              <div>
                <div className="hero-eyebrow">
                  <GraduationCap size={15} />
                  <span>{currentGrade.stageLabel}</span>
                  <span>·</span>
                  <span>{currentGrade.schoolSystem}</span>
                </div>
                <h2 className="hero-title">
                  你好，{STUDENT_INFO.name}！今天向哪一关发起冲锋？
                </h2>
                <p className="hero-sub">
                  当前学习：<strong>{currentGrade.name} · {SUBJECTS[subjectId].name}</strong>（{currentTextbook.publisher}）— 课内全单元同步 + 奥数与各科拓展思维拔高！
                </p>
              </div>

              <div className="hero-metrics">
                <div className="metric-box">
                  <div className="metric-val">{totalMasteredCount}</div>
                  <div className="metric-lbl">绿灯已通关</div>
                </div>
                <div className="metric-box">
                  <div className="metric-val">{ALL_KNOWLEDGE_NODES.length}</div>
                  <div className="metric-lbl">全学段关卡</div>
                </div>
                <div className="metric-box">
                  <div className="metric-val">30</div>
                  <div className="metric-lbl">名校资料集</div>
                </div>
              </div>
            </section>

            <section className="selector-panel" aria-label="年级与科目切换">
              <div className="selector-row">
                <div className="selector-header">
                  <span className="selector-label">
                    <Layers size={15} />
                    选择学段与年级（支持五年级一路成长至高三）
                  </span>
                  <span className="edition-pill">{currentGrade.tagline}</span>
                </div>

                <div className="stage-groups">
                  {GRADES.map((g) => (
                    <button
                      key={g.id}
                      id={`grade-btn-${g.id}`}
                      type="button"
                      className={`grade-chip ${gradeId === g.id ? 'active' : ''}`}
                      onClick={() => handleGradeChange(g.id)}
                    >
                      {g.shortName}
                      <span className="stage-mini">
                        {g.stage === 'primary'
                          ? '南外小学'
                          : g.stage === 'middle'
                            ? '南外初中'
                            : '深中高中'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="selector-row">
                <div className="selector-header">
                  <span className="selector-label">
                    <Sparkles size={15} />
                    选择学习科目（
                    {currentGrade.stage === 'primary'
                      ? '小学语数外 · 道德与法治 · 科学'
                      : '初高中语数外 · 物化生'}
                    ）
                  </span>
                  <span className="edition-pill">
                    同步教材：{currentTextbook.publisher} · {currentTextbook.schoolAlignment}
                  </span>
                </div>

                <div className="subject-tabs">
                  {currentGrade.subjects.map((sid) => {
                    const info = SUBJECTS[sid];
                    const isActive = subjectId === sid;
                    return (
                      <button
                        key={sid}
                        id={`subject-btn-${sid}`}
                        type="button"
                        className={`subject-btn ${isActive ? 'active' : ''}`}
                        style={
                          isActive
                            ? { backgroundColor: info.accentHex }
                            : undefined
                        }
                        onClick={() => handleSubjectChange(sid)}
                      >
                        <span
                          className="subject-dot"
                          style={{
                            backgroundColor: isActive ? '#fff' : info.accentHex
                          }}
                        />
                        {info.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <div className="map-header">
              <div>
                <h2>
                  {currentGrade.name} · {SUBJECTS[subjectId].name} AI 知识图谱闯关
                </h2>
                <p>
                  {currentTextbook.editionNote} · 每关覆盖“
                  {LOOP_STEPS.map((s) => s.name).join(' → ')}”六步闭环
                </p>
              </div>
              <div className="tier-filter-bar">
                <button
                  type="button"
                  className={`tier-pill ${tierFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setTierFilter('all')}
                >
                  全部关卡（{subjectNodes.length}）
                </button>
                <button
                  type="button"
                  className={`tier-pill ${tierFilter === 'sync' ? 'active' : ''}`}
                  onClick={() => setTierFilter('sync')}
                >
                  课内同步
                </button>
                {advancedCountInSubject > 0 && (
                  <button
                    type="button"
                    className={`tier-pill adv ${tierFilter === 'advanced' ? 'active' : ''}`}
                    onClick={() => setTierFilter('advanced')}
                  >
                    <Zap size={13} />
                    奥数与思维进阶（{advancedCountInSubject}）
                  </button>
                )}
              </div>
            </div>

            <div className="nodes-grid">
              {visibleNodes.map((node) => {
                const prog = progressMap[node.id];
                const status: MasteryStatus = prog?.status || 'unstarted';
                const meta = STATUS_META[status];
                const stars = prog?.stars || 0;
                const isAdv = node.tier === 'advanced';

                return (
                  <article
                    key={node.id}
                    className={`node-card status-${status} ${isAdv ? 'tier-advanced' : ''}`}
                  >
                    <div>
                      <div className="node-top">
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                          <span className="unit-tag">{node.unitTitle}</span>
                          {isAdv && (
                            <span className="adv-badge">
                              <Zap size={11} />
                              {node.tierLabel || '进阶拔高'}
                            </span>
                          )}
                        </div>
                        <span className={`status-badge ${meta.badgeClass}`}>
                          <span className={`status-dot ${meta.dotClass}`} />
                          {meta.label}
                        </span>
                      </div>

                      <h3 className="node-title" style={{ marginTop: 12 }}>
                        {node.title}
                      </h3>
                      <p className="node-sub">{node.subtitle}</p>

                      <div className="keypoint-list">
                        {node.keyPoints.map((kp, i) => (
                          <span key={i} className="keypoint-chip">
                            {kp}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="node-footer">
                      <div className="node-meta-left">
                        <div className="stars-row" aria-label={`获得 ${stars} 星`}>
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              size={16}
                              fill={n <= stars ? '#e5a01d' : 'transparent'}
                              color={n <= stars ? '#d48d0c' : '#c9c1b2'}
                            />
                          ))}
                        </div>
                        <span>
                          约 {node.estimatedMinutes} 分钟 · +{node.xpReward} XP
                        </span>
                      </div>

                      <button
                        type="button"
                        id={`start-node-${node.id}`}
                        className={`start-stage-btn ${
                          status === 'green' ? 'review-mode' : ''
                        }`}
                        onClick={() => setActiveNode(node)}
                      >
                        <Play size={15} fill="currentColor" />
                        {status === 'green'
                          ? '巩固重刷'
                          : status === 'unstarted'
                            ? '开始六步闯关'
                            : '继续攻克'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {activeTab === 'schools' && (
          <TopSchoolsHub onJumpToSubject={handleJumpFromTopSchool} />
        )}

        {(activeTab === 'analytics' || activeTab === 'mistakes') && (
          <AnalyticsView
            mode={activeTab}
            progressMap={progressMap}
            mistakes={mistakes}
            logs={logs}
            totalXp={totalXp}
            streakDays={streakDays}
            onPracticeNode={(node) => setActiveNode(node)}
            onToggleMistakeResolved={(card) =>
              void handleToggleMistakeResolved(card)
            }
          />
        )}
      </main>

      <nav className="mobile-nav mobile-nav-4" aria-label="移动端底部导航">
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          <Compass size={19} />
          <span>知识闯关</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'schools' ? 'active' : ''}`}
          onClick={() => setActiveTab('schools')}
        >
          <Award size={19} />
          <span>名校Top30</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart3 size={19} />
          <span>学情报告</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'mistakes' ? 'active' : ''}`}
          onClick={() => setActiveTab('mistakes')}
        >
          <BookOpen size={19} />
          <span>
            错题本{unresolvedMistakesCount > 0 ? `(${unresolvedMistakesCount})` : ''}
          </span>
        </button>
      </nav>
    </div>
  );
};

export default App;
