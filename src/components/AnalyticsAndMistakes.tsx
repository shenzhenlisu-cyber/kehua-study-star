import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookMarked,
  CheckCircle2,
  Clock,
  PlayCircle,
  Sparkles,
  Target
} from 'lucide-react';
import { ALL_KNOWLEDGE_NODES, getNodeById } from '../data/curriculumIndex';
import { GRADES, SUBJECTS } from '../data/curriculumMeta';
import type {
  KnowledgeNode,
  KnowledgeProgressDoc,
  MistakeCardDoc,
  StudyLogDoc,
  SubjectId
} from '../types/learning';

interface AnalyticsViewProps {
  mode: 'analytics' | 'mistakes';
  progressMap: Record<string, KnowledgeProgressDoc>;
  mistakes: MistakeCardDoc[];
  logs: StudyLogDoc[];
  totalXp: number;
  streakDays: number;
  onPracticeNode: (node: KnowledgeNode) => void;
  onToggleMistakeResolved: (card: MistakeCardDoc) => void;
}

const STAGE_LABELS: Record<StudyLogDoc['stage'], string> = {
  diagnostic: '摸底诊断',
  quiz: '实战测验',
  correction: '错因纠正',
  retest: '再次测验',
  mastered: '精通通关'
};

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  mode,
  progressMap,
  mistakes,
  logs,
  totalXp,
  streakDays,
  onPracticeNode,
  onToggleMistakeResolved
}) => {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');

  const summary = useMemo(() => {
    let green = 0;
    let yellow = 0;
    let red = 0;
    Object.values(progressMap).forEach((p) => {
      if (p.status === 'green') green += 1;
      else if (p.status === 'yellow') yellow += 1;
      else if (p.status === 'red') red += 1;
    });
    const total = ALL_KNOWLEDGE_NODES.length;
    const rate = Math.round((green / Math.max(1, total)) * 100);
    return { green, yellow, red, unstarted: total - green - yellow - red, total, rate };
  }, [progressMap]);

  const subjectStats = useMemo(() => {
    const ids: SubjectId[] = [
      'chinese',
      'math',
      'english',
      'morality',
      'science',
      'physics',
      'chemistry',
      'biology'
    ];
    return ids.map((sid) => {
      const nodes = ALL_KNOWLEDGE_NODES.filter((n) => n.subjectId === sid);
      const mastered = nodes.filter(
        (n) => progressMap[n.id]?.status === 'green'
      ).length;
      const pct = Math.round((mastered / Math.max(1, nodes.length)) * 100);
      return { subject: SUBJECTS[sid], total: nodes.length, mastered, pct };
    });
  }, [progressMap]);

  const topWeakTags = useMemo(() => {
    const counts: Record<string, number> = {};
    mistakes
      .filter((m) => !m.resolved)
      .forEach((m) => {
        counts[m.errorTag] = (counts[m.errorTag] || 0) + 1;
      });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [mistakes]);

  const filteredMistakes = useMemo(() => {
    if (subjectFilter === 'all') return mistakes;
    return mistakes.filter((m) => m.subjectId === subjectFilter);
  }, [mistakes, subjectFilter]);

  if (mode === 'mistakes') {
    const activeCount = mistakes.filter((m) => !m.resolved).length;
    return (
      <section>
        <div className="map-header">
          <div>
            <h2>智能错题本（精准消错）</h2>
            <p>
              每次实战测验中做错的题目会自动归类错因，攻克后可标记为“已掌握”并同步云端。
            </p>
          </div>
          <span className="edition-pill">
            待攻克 {activeCount} 题 · 共收录 {mistakes.length} 题
          </span>
        </div>

        <div className="selector-panel" style={{ padding: '14px 16px' }}>
          <div className="subject-tabs">
            <button
              type="button"
              className={`grade-chip ${subjectFilter === 'all' ? 'active' : ''}`}
              onClick={() => setSubjectFilter('all')}
            >
              全部学科
            </button>
            {(Object.keys(SUBJECTS) as SubjectId[]).map((sid) => (
              <button
                key={sid}
                type="button"
                className={`grade-chip ${subjectFilter === sid ? 'active' : ''}`}
                onClick={() => setSubjectFilter(sid)}
              >
                {SUBJECTS[sid].name}
              </button>
            ))}
          </div>
        </div>

        {filteredMistakes.length === 0 ? (
          <div className="panel-card" style={{ textAlign: 'center', padding: 36 }}>
            <CheckCircle2
              size={40}
              color="var(--brand-jade)"
              style={{ marginBottom: 10 }}
            />
            <h3 style={{ margin: '0 0 6px' }}>当前筛选下暂无错题记录</h3>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 14 }}>
              去“知识图谱闯关”完成六步闭环学习，做错的题目会自动整理到这里！
            </p>
          </div>
        ) : (
          filteredMistakes.map((card) => {
            const node = getNodeById(card.nodeId);
            const grade = GRADES.find((g) => g.id === card.gradeId);
            const subject = SUBJECTS[card.subjectId];
            return (
              <article
                key={`${card.nodeId}-${card.questionId}`}
                className={`mistake-card ${card.resolved ? 'resolved' : ''}`}
              >
                <div className="mistake-meta">
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="unit-tag">
                      {grade?.shortName} · {subject.name}
                    </span>
                    <span className="error-tag-badge">错因：{card.errorTag}</span>
                  </div>
                  <span
                    className={`status-badge ${card.resolved ? 'green' : 'red'}`}
                  >
                    {card.resolved ? '已彻底掌握' : '待二次巩固'}
                  </span>
                </div>

                <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 15 }}>
                  {card.prompt}
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    color: 'var(--ink-secondary)',
                    marginBottom: 8
                  }}
                >
                  <span style={{ color: 'var(--brand-coral)', fontWeight: 600 }}>
                    原误选：{card.wrongAnswer}
                  </span>{' '}
                  ｜{' '}
                  <span style={{ color: 'var(--brand-jade)', fontWeight: 700 }}>
                    正解：{card.correctAnswer}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    background: 'var(--bg-surface)',
                    padding: '10px 12px',
                    borderRadius: 10,
                    marginBottom: 12,
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <strong>名师解析：</strong>
                  {card.explanation}
                </div>

                <div className="btn-row">
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ padding: '8px 14px', fontSize: 13 }}
                    onClick={() => onToggleMistakeResolved(card)}
                  >
                    <CheckCircle2 size={15} />
                    {card.resolved ? '重新标记为待巩固' : '标记已掌握消错'}
                  </button>
                  {node && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '8px 14px', fontSize: 13 }}
                      onClick={() => onPracticeNode(node)}
                    >
                      <PlayCircle size={15} />
                      重练本关
                    </button>
                  )}
                </div>
              </article>
            );
          })
        )}
      </section>
    );
  }

  return (
    <section>
      <div className="map-header">
        <div>
          <h2>AI 学情诊断与成长反馈中心</h2>
          <p>
            融合讯飞精准学知识图谱热力反馈，家长与孩子随时掌握全学段通关进度、奥数进阶与薄弱错因。
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-label">绿灯精通关卡</div>
          <div className="stat-card-value" style={{ color: 'var(--brand-jade)' }}>
            {summary.green}{' '}
            <span style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
              / {summary.total}
            </span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">黄/红灯待强化</div>
          <div className="stat-card-value" style={{ color: 'var(--brand-amber)' }}>
            {summary.yellow + summary.red}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">累计星耀 XP</div>
          <div className="stat-card-value" style={{ color: 'var(--brand-gold)' }}>
            {totalXp}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-label">坚持学习打卡</div>
          <div className="stat-card-value" style={{ color: 'var(--brand-primary)' }}>
            {streakDays} 天
          </div>
        </div>
      </div>

      <div className="panel-card">
        <h3 className="panel-title">
          <BarChart3 size={18} color="var(--brand-primary)" />
          全学段八大学科掌握率（含小学道德与法治、科学及奥数/竞赛进阶）
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {subjectStats.map((item) => (
            <div key={item.subject.id}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 13.5,
                  fontWeight: 700,
                  marginBottom: 6
                }}
              >
                <span>{item.subject.name}</span>
                <span style={{ color: 'var(--ink-secondary)' }}>
                  已通关 {item.mastered} / {item.total} 关（{item.pct}%）
                </span>
              </div>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${item.pct}%`,
                    backgroundColor: item.subject.accentHex
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="nodes-grid">
        <div className="panel-card" style={{ marginBottom: 0 }}>
          <h3 className="panel-title">
            <AlertTriangle size={18} color="var(--brand-coral)" />
            AI 高频薄弱错因榜
          </h3>
          {topWeakTags.length === 0 ? (
            <p style={{ color: 'var(--ink-secondary)', fontSize: 14, margin: 0 }}>
              <Sparkles
                size={15}
                style={{ verticalAlign: '-2px', marginRight: 5 }}
              />
              目前没有未解决的高频错因，继续保持精准学习节奏！
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {topWeakTags.map(([tag, count]) => (
                <div
                  key={tag}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--bg-canvas)'
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{tag}</span>
                  <span className="error-tag-badge">出现 {count} 次</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel-card" style={{ marginBottom: 0 }}>
          <h3 className="panel-title">
            <Clock size={18} color="var(--brand-primary)" />
            近期六步闯关动态
          </h3>
          {logs.length === 0 ? (
            <p style={{ color: 'var(--ink-secondary)', fontSize: 14, margin: 0 }}>
              <Target
                size={15}
                style={{ verticalAlign: '-2px', marginRight: 5 }}
              />
              完成任意一关的摸底或终极验收后，成长足迹将实时记录于此。
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {logs.slice(0, 6).map((log, i) => (
                <div
                  key={log.id || `${log.nodeId}-${i}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '9px 12px',
                    borderRadius: 12,
                    background: 'var(--bg-canvas)',
                    gap: 10
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13.5,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {SUBJECTS[log.subjectId].name} · {log.nodeTitle}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                      {STAGE_LABELS[log.stage]} · 得分 {log.score}%
                    </div>
                  </div>
                  <span className="xp-chip" style={{ flexShrink: 0 }}>
                    +{log.xpEarned} XP
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="panel-card" style={{ marginTop: 18 }}>
        <h3 className="panel-title">
          <BookMarked size={18} color="var(--brand-jade)" />
          南外集团科华学校 → 深圳中学 贯通培养路径说明
        </h3>
        <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
          本系统已为李嘉英同学完整配置从<strong>五年级到高三</strong>全 8
          个年级的教材知识体系与名校思维拔高专题：小学（五、六年级）同步南外集团科华学校<strong>语文、数学（含奥数思维）、英语、道德与法治、科学（含 STEM 探究）</strong>五大主科并汇集<strong>全国前 30 名著名小学精华资料</strong>；初中（初一至初三）同步南外集团<strong>语数外物化生</strong>及中考压轴进阶；高中（高一至高三）全面对接深圳中学<strong>语数外物化生</strong>及强基压轴专题。
        </p>
      </div>
    </section>
  );
};
