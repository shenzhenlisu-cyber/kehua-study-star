import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  Play,
  RefreshCw,
  Sparkles,
  Star,
  Trophy,
  WifiOff,
  Zap
} from 'lucide-react';
import {
  ALL_KNOWLEDGE_NODES,
  getGradeInfo,
  getNodesByGradeAndSubject,
  getTextbookMapping
} from './data/curriculumIndex';
import { GRADES, LOOP_STEPS, STUDENT_INFO, SUBJECTS } from './data/curriculumMeta';
import {
  createSyncEventId,
  fetchCloudWorkspace,
  mergeCloudWorkspace,
  type CloudWorkspaceResponse,
  type MergeSyncPayload
} from './services/cloudSync';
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
type TierFilter = 'all' | NodeTier | 'must-memorize' | 'normal-priority';
type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error';

const SESSION_KEY = 'kehua_study_passcode';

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
  const [passcode, setPasscode] = useState<string>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) || '';
    } catch {
      return '';
    }
  });
  const unlocked = Boolean(passcode);

  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [syncRevision, setSyncRevision] = useState<number>(0);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');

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
  const [studiedSchoolIds, setStudiedSchoolIds] = useState<Record<string, boolean>>({});
  const [totalXp, setTotalXp] = useState<number>(0);
  const [streakDays, setStreakDays] = useState<number>(1);

  const [activeNode, setActiveNode] = useState<KnowledgeNode | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hydratedRef = useRef<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const applyServerWorkspace = useCallback(
    (data: CloudWorkspaceResponse, applyPreferences: boolean) => {
      setProgressMap(data.progressMap || {});
      setMistakes(data.mistakes || []);
      setLogs(data.logs || []);
      setStudiedSchoolIds(data.studiedSchoolIds || {});
      setTotalXp(data.profile?.totalXp ?? 0);
      setStreakDays(data.profile?.streakDays ?? 1);
      setSyncRevision(data.revision || 1);
      setLastSyncedAt(data.serverUpdatedAt || new Date().toISOString());
      setSyncStatus('synced');

      if (applyPreferences && data.profile) {
        const g = getGradeInfo(data.profile.currentGradeId);
        const s = g.subjects.includes(data.profile.currentSubjectId)
          ? data.profile.currentSubjectId
          : g.subjects[0];
        setGradeId(g.id);
        setSubjectId(s);
      }
    },
    []
  );

  const pullCloudState = useCallback(
    async (code: string, isInitial: boolean, notify = false) => {
      if (!code) return;
      setSyncStatus('syncing');
      try {
        const data = await fetchCloudWorkspace(code);
        applyServerWorkspace(data, isInitial);
        hydratedRef.current = true;
        if (notify) showToast('已从云端拉取并合并最新多端进度');
      } catch (err) {
        console.error(err);
        setSyncStatus('error');
        if (notify) showToast('云端拉取失败，请检查网络后重试');
      }
    },
    [applyServerWorkspace, showToast]
  );

  const pushAndMerge = useCallback(
    async (payload: MergeSyncPayload, successToast?: string) => {
      if (!passcode) return;
      setSyncStatus('syncing');
      try {
        const merged = await mergeCloudWorkspace(passcode, payload);
        applyServerWorkspace(merged, false);
        if (successToast) showToast(successToast);
      } catch (err) {
        console.error(err);
        setSyncStatus('error');
        showToast('本次同步遇到网络波动，点击右上角即可重试合并');
      }
    },
    [passcode, applyServerWorkspace, showToast]
  );

  // Initial pull & automatic background multi-device sync (focus + interval)
  useEffect(() => {
    if (!passcode) return;
    void pullCloudState(passcode, !hydratedRef.current);

    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        void pullCloudState(passcode, false);
      }
    };
    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void pullCloudState(passcode, false);
      }
    }, 20000);

    return () => {
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.clearInterval(timer);
    };
  }, [passcode, pullCloudState]);

  const handleUnlocked = (verifiedCode: string) => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, verifiedCode);
    } catch {
      // sessionStorage unavailable
    }
    setPasscode(verifiedCode);
  };

  const currentGrade = useMemo(() => getGradeInfo(gradeId), [gradeId]);
  const currentTextbook = useMemo(
    () => getTextbookMapping(gradeId, subjectId),
    [gradeId, subjectId]
  );
  const subjectNodes = useMemo(
    () => getNodesByGradeAndSubject(gradeId, subjectId),
    [gradeId, subjectId]
  );

  const mustMemorizeNodes = useMemo(
    () => subjectNodes.filter((n) => n.priority === 'must-memorize'),
    [subjectNodes]
  );

  const normalPriorityNodes = useMemo(
    () => subjectNodes.filter((n) => n.priority !== 'must-memorize'),
    [subjectNodes]
  );

  const hasPrioritySplit = mustMemorizeNodes.length > 0;

  const visibleNodes = useMemo(() => {
    if (tierFilter === 'all') return subjectNodes;
    if (tierFilter === 'must-memorize') return mustMemorizeNodes;
    if (tierFilter === 'normal-priority') return normalPriorityNodes;
    return subjectNodes.filter((n) => (n.tier || 'sync') === tierFilter);
  }, [subjectNodes, mustMemorizeNodes, normalPriorityNodes, tierFilter]);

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
    void pushAndMerge({
      preferenceUpdate: {
        currentGradeId: nextGradeId,
        currentSubjectId: nextSubject,
        updatedAt: new Date().toISOString()
      }
    });
  };

  const handleSubjectChange = (nextSubject: SubjectId) => {
    setSubjectId(nextSubject);
    setTierFilter('all');
    void pushAndMerge({
      preferenceUpdate: {
        currentGradeId: gradeId,
        currentSubjectId: nextSubject,
        updatedAt: new Date().toISOString()
      }
    });
  };

  const handleJumpFromTopSchool = (targetSubject: SubjectId) => {
    const targetGrade: GradeId =
      currentGrade.stage === 'primary' ? gradeId : 'g5';
    setGradeId(targetGrade);
    setSubjectId(targetSubject);
    setTierFilter('all');
    setActiveTab('map');
    void pushAndMerge({
      preferenceUpdate: {
        currentGradeId: targetGrade,
        currentSubjectId: targetSubject,
        updatedAt: new Date().toISOString()
      }
    });
    showToast(
      `已切换至「${getGradeInfo(targetGrade).shortName} · ${SUBJECTS[targetSubject].name}」`
    );
  };

  const handleToggleSchoolStudied = (schoolId: string) => {
    const nextVal = !studiedSchoolIds[schoolId];
    setStudiedSchoolIds((prev) => ({ ...prev, [schoolId]: nextVal }));
    void pushAndMerge(
      {
        studiedSchoolsUpdates: {
          [schoolId]: {
            studied: nextVal,
            updatedAt: new Date().toISOString()
          }
        }
      },
      nextVal ? '已标记精读并同步到所有设备' : '已取消精读标记并同步'
    );
  };

  const handleStageEvent = (
    stage: 'diagnostic' | 'quiz' | 'correction' | 'retest' | 'mastered',
    score: number,
    xp: number
  ) => {
    if (!activeNode) return;
    const now = new Date().toISOString();
    const logId = createSyncEventId(`${activeNode.id}_${stage}`);
    const newLog: StudyLogDoc & { id: string } = {
      id: logId,
      ownerId: 'li-jiaying',
      gradeId: activeNode.gradeId,
      subjectId: activeNode.subjectId,
      nodeId: activeNode.id,
      nodeTitle: activeNode.title,
      stage,
      score,
      xpEarned: xp,
      createdAt: now
    };
    setLogs((prev) => [newLog, ...prev].slice(0, 60));
    setTotalXp((prev) => prev + xp);

    void pushAndMerge({
      newLogs: [
        {
          id: logId,
          gradeId: activeNode.gradeId,
          subjectId: activeNode.subjectId,
          nodeId: activeNode.id,
          nodeTitle: activeNode.title,
          stage,
          score,
          xpEarned: xp,
          createdAt: now
        }
      ]
    });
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
    const now = new Date().toISOString();
    const prev = progressMap[payload.node.id];
    const nextProgress: KnowledgeProgressDoc = {
      ownerId: 'li-jiaying',
      nodeId: payload.node.id,
      gradeId: payload.node.gradeId,
      subjectId: payload.node.subjectId,
      status: prev?.status === 'green' ? 'green' : payload.status,
      currentStep: 6,
      stars: Math.max(prev?.stars || 0, payload.stars),
      diagnosticScore: Math.max(prev?.diagnosticScore || 0, payload.diagnosticScore),
      firstQuizScore: Math.max(prev?.firstQuizScore || 0, payload.firstQuizScore),
      retestScore: Math.max(prev?.retestScore || 0, payload.retestScore),
      attempts: (prev?.attempts || 0) + 1,
      updatedAt: now
    };

    // Optimistic local update
    setProgressMap((m) => ({ ...m, [payload.node.id]: nextProgress }));
    setTotalXp((x) => x + payload.xpEarned);

    const logId = createSyncEventId(`${payload.node.id}_complete`);
    const mistakeUpdates = payload.mistakes.map((m) => ({
      ...m,
      updatedAt: now
    }));

    await pushAndMerge(
      {
        progressUpdates: {
          [payload.node.id]: {
            nodeId: nextProgress.nodeId,
            gradeId: nextProgress.gradeId,
            subjectId: nextProgress.subjectId,
            status: nextProgress.status,
            currentStep: 6,
            stars: nextProgress.stars,
            diagnosticScore: nextProgress.diagnosticScore,
            firstQuizScore: nextProgress.firstQuizScore,
            retestScore: nextProgress.retestScore,
            attempts: nextProgress.attempts,
            incrementAttempt: true,
            updatedAt: now
          }
        },
        mistakeUpdates,
        newLogs: [
          {
            id: logId,
            gradeId: payload.node.gradeId,
            subjectId: payload.node.subjectId,
            nodeId: payload.node.id,
            nodeTitle: payload.node.title,
            stage: payload.status === 'green' ? 'mastered' : 'retest',
            score: payload.retestScore,
            xpEarned: payload.xpEarned,
            createdAt: now
          }
        ]
      },
      '本关成绩与错题已自动合并同步到云端！'
    );
  };

  const handleToggleMistakeResolved = async (card: MistakeCardDoc) => {
    const nextResolved = !card.resolved;
    const now = new Date().toISOString();
    setMistakes((prev) =>
      prev.map((m) =>
        m.nodeId === card.nodeId && m.questionId === card.questionId
          ? { ...m, resolved: nextResolved, updatedAt: now }
          : m
      )
    );
    await pushAndMerge(
      {
        mistakeUpdates: [
          {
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
            resolved: nextResolved,
            updatedAt: now
          }
        ]
      },
      nextResolved ? '已标记为掌握并自动同步至多端' : '已移回待巩固清单并同步'
    );
  };

  const unresolvedMistakesCount = mistakes.filter((m) => !m.resolved).length;
  const totalMasteredCount = Object.values(progressMap).filter(
    (p) => p.status === 'green'
  ).length;

  const formattedSyncTime = useMemo(() => {
    if (!lastSyncedAt) return '';
    try {
      return new Date(lastSyncedAt).toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '';
    }
  }, [lastSyncedAt]);

  if (!unlocked) {
    return <PasscodeGate onUnlocked={handleUnlocked} />;
  }

  if (activeNode) {
    return (
      <>
        {toast && <div className="toast-pill">{toast}</div>}
        <LearningArena
          node={activeNode}
          onExit={() => {
            setActiveNode(null);
            void pullCloudState(passcode, false);
          }}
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

            <button
              type="button"
              id="cloud-sync-btn"
              className={`sync-btn ${
                syncStatus === 'error' ? 'sync-error' : 'connected'
              }`}
              onClick={() => void pullCloudState(passcode, false, true)}
              title={`多端自动合并同步（版本 v${syncRevision}${
                formattedSyncTime ? ` · ${formattedSyncTime}` : ''
              }），点击立即刷新合并`}
            >
              {syncStatus === 'syncing' ? (
                <>
                  <RefreshCw size={14} className="spin-icon" />
                  <span>同步合并中…</span>
                </>
              ) : syncStatus === 'error' ? (
                <>
                  <WifiOff size={14} />
                  <span>重试云同步</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={14} />
                  <span>多端已同步</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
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
                  当前学习：<strong>{currentGrade.name} · {SUBJECTS[subjectId].name}</strong>（{currentTextbook.publisher}）— 手机、平板、电脑无需第三方账号，学习进度实时自动云端合并！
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
                {subjectId === 'chinese' ? (
                  <>
                    {hasPrioritySplit && (
                      <button
                        type="button"
                        className={`tier-pill must ${tierFilter === 'must-memorize' ? 'active' : ''}`}
                        onClick={() => setTierFilter('must-memorize')}
                      >
                        <Flame size={13} />
                        老师复习重点（{mustMemorizeNodes.length}）
                      </button>
                    )}
                    <button
                      type="button"
                      className={`tier-pill ${tierFilter === 'sync' ? 'active' : ''}`}
                      onClick={() => setTierFilter('sync')}
                    >
                      普通（{subjectNodes.length - advancedCountInSubject} · 1× XP）
                    </button>
                    <button
                      type="button"
                      className={`tier-pill adv ${tierFilter === 'advanced' ? 'active' : ''}`}
                      onClick={() => setTierFilter('advanced')}
                    >
                      <Zap size={13} />
                      进阶（{advancedCountInSubject} · 2× XP）
                    </button>
                  </>
                ) : hasPrioritySplit ? (
                  <>
                    <button
                      type="button"
                      className={`tier-pill must ${tierFilter === 'must-memorize' ? 'active' : ''}`}
                      onClick={() => setTierFilter('must-memorize')}
                    >
                      <Flame size={13} />
                      必背优先（{mustMemorizeNodes.length} · 1.5× XP）
                    </button>
                    <button
                      type="button"
                      className={`tier-pill ${tierFilter === 'normal-priority' ? 'active' : ''}`}
                      onClick={() => setTierFilter('normal-priority')}
                    >
                      常规考点（{normalPriorityNodes.length} · 1× XP）
                    </button>
                  </>
                ) : (
                  <>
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
                        {gradeId === 'g5' && subjectId === 'english'
                          ? `科华校本导学单与进阶（${advancedCountInSubject}）`
                          : `奥数与思维进阶（${advancedCountInSubject}）`}
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {(() => {
              const isChineseSubject = subjectId === 'chinese';
              const chineseSyncNodes = isChineseSubject
                ? subjectNodes.filter((n) => (n.tier || 'sync') !== 'advanced')
                : [];
              const chineseAdvNodes = isChineseSubject
                ? subjectNodes.filter((n) => n.tier === 'advanced')
                : [];

              const renderNodeCard = (node: KnowledgeNode) => {
                const prog = progressMap[node.id];
                const status: MasteryStatus = prog?.status || 'unstarted';
                const meta = STATUS_META[status];
                const stars = prog?.stars || 0;
                const isAdv = node.tier === 'advanced';
                const isMust = node.priority === 'must-memorize';
                const isNormalPriority = hasPrioritySplit && !isMust;
                const xpMult = node.xpMultiplier ?? 1;

                return (
                  <article
                    key={node.id}
                    className={`node-card status-${status} ${isAdv ? 'tier-advanced' : ''} ${
                      isMust
                        ? 'priority-must-memorize'
                        : isNormalPriority
                          ? 'priority-normal'
                          : ''
                    }`}
                  >
                    <div>
                      <div className="node-top">
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                          <span className="unit-tag">{node.unitTitle}</span>
                          {isMust && (
                            <span className="priority-badge must-memorize">
                              <Flame size={11} />
                              {node.priorityLabel || '必背优先'}
                            </span>
                          )}
                          {isNormalPriority && !isChineseSubject && (
                            <span className="priority-badge normal">
                              {node.priorityLabel || '常规考点'}
                            </span>
                          )}
                          {isChineseSubject && !isAdv && (
                            <span className="tier-badge-normal">普通</span>
                          )}
                          {isAdv && (
                            <span className="adv-badge">
                              <Zap size={11} />
                              {isChineseSubject
                                ? '进阶 · 2× XP'
                                : node.tierLabel || '进阶拔高'}
                            </span>
                          )}
                          {!isAdv && xpMult > 1 && (
                            <span className="xp-weight-pill">
                              {xpMult}× XP 加成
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
                          {xpMult > 1 ? `（${xpMult}×权重）` : ''}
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
                            ? isMust
                              ? isChineseSubject
                                ? '重点优先闯关'
                                : '优先必背闯关'
                              : isAdv && isChineseSubject
                                ? '冲刺双倍进阶'
                                : '开始六步闯关'
                            : '继续攻克'}
                      </button>
                    </div>
                  </article>
                );
              };

              if (hasPrioritySplit && tierFilter === 'all') {
                return (
                  <>
                    <div className="priority-section-banner must-memorize">
                      <span className="priority-section-title">
                        <Flame size={16} />
                        {isChineseSubject
                          ? `学校老师复习宝典重点通关区（共 ${mustMemorizeNodes.length} 关）`
                          : `必背优先通关区（共 ${mustMemorizeNodes.length} 关 · 1.5× XP 权重）`}
                      </span>
                      <span className="priority-section-hint">
                        {isChineseSubject
                          ? '已按普通（1× XP）与进阶（2× XP）分级 · 置顶优先冲至绿灯精通'
                          : '《道法复习宝典》带“必背”标识知识点 · 通关与各阶段均享 1.5 倍 XP 加成'}
                      </span>
                    </div>
                    <div className="nodes-grid">
                      {mustMemorizeNodes.map(renderNodeCard)}
                    </div>

                    {normalPriorityNodes.length > 0 && (
                      <>
                        <div className="priority-section-banner normal">
                          <span className="priority-section-title">
                            <BookOpen size={15} />
                            {isChineseSubject
                              ? `补充与思维进阶区（共 ${normalPriorityNodes.length} 关）`
                              : `常规知识点区（共 ${normalPriorityNodes.length} 关 · 1× XP）`}
                          </span>
                          <span className="priority-section-hint">
                            {isChineseSubject
                              ? '原有课内普通补充（1× XP）与大语文进阶（2× XP）· 排在复习宝典重点下方'
                              : '未带“必背”标识的常规史实、读本与课本单元 · 正常显示，优先级较低'}
                          </span>
                        </div>
                        <div className="nodes-grid">
                          {normalPriorityNodes.map(renderNodeCard)}
                        </div>
                      </>
                    )}
                  </>
                );
              }

              if (isChineseSubject && !hasPrioritySplit && tierFilter === 'all') {
                return (
                  <>
                    <div className="priority-section-banner normal" style={{ marginTop: 0 }}>
                      <span className="priority-section-title">
                        <BookOpen size={15} />
                        语文普通关卡（共 {chineseSyncNodes.length} 关 · 1× 基准 XP）
                      </span>
                      <span className="priority-section-hint">
                        同步校内课本核心课文与基础读写能力过关
                      </span>
                    </div>
                    <div className="nodes-grid">
                      {chineseSyncNodes.map(renderNodeCard)}
                    </div>

                    {chineseAdvNodes.length > 0 && (
                      <>
                        <div className="priority-section-banner must-memorize" style={{ marginTop: 26 }}>
                          <span className="priority-section-title">
                            <Zap size={16} />
                            语文进阶关卡（共 {chineseAdvNodes.length} 关 · 2× 双倍 XP 权重）
                          </span>
                          <span className="priority-section-hint">
                            深度思辨、整本书精读与压轴拔高 · 全程享受 2 倍 XP 经验加成
                          </span>
                        </div>
                        <div className="nodes-grid">
                          {chineseAdvNodes.map(renderNodeCard)}
                        </div>
                      </>
                    )}
                  </>
                );
              }

              return (
                <div className="nodes-grid">
                  {visibleNodes.map(renderNodeCard)}
                </div>
              );
            })()}
          </>
        )}

        {activeTab === 'schools' && (
          <TopSchoolsHub
            studiedSchoolIds={studiedSchoolIds}
            onToggleStudied={handleToggleSchoolStudied}
            onJumpToSubject={handleJumpFromTopSchool}
          />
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
