import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Lightbulb,
  MapPin,
  Search,
  Sparkles
} from 'lucide-react';
import { TOP_30_PRIMARY_SCHOOLS } from '../data/topSchoolsLibrary';
import { SUBJECTS } from '../data/curriculumMeta';
import type { SubjectId, TopSchoolResource } from '../types/learning';

interface TopSchoolsHubProps {
  studiedSchoolIds: Record<string, boolean>;
  onToggleStudied: (schoolId: string) => void;
  onJumpToSubject: (subjectId: SubjectId) => void;
}

const REGION_OPTIONS = ['全部地区', '广深', '北京', '上海', '华东', '中西部'] as const;
const SPECIALTY_OPTIONS = [
  '全部特色',
  '数学奥数',
  '大语文阅读',
  '外语特色',
  '科学科创',
  '综合拔尖'
] as const;

export const TopSchoolsHub: React.FC<TopSchoolsHubProps> = ({
  studiedSchoolIds,
  onToggleStudied,
  onJumpToSubject
}) => {
  const [region, setRegion] = useState<(typeof REGION_OPTIONS)[number]>('全部地区');
  const [specialty, setSpecialty] =
    useState<(typeof SPECIALTY_OPTIONS)[number]>('全部特色');
  const [keyword, setKeyword] = useState('');
  const [expandedId, setExpandedId] = useState<string>('sz-nanwai-kehua');
  const [revealedInsightIds, setRevealedInsightIds] = useState<Record<string, boolean>>({});

  const filteredSchools = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return TOP_30_PRIMARY_SCHOOLS.filter((s) => {
      if (region !== '全部地区' && s.region !== region) return false;
      if (specialty !== '全部特色' && s.specialty !== specialty) return false;
      if (!q) return true;
      return (
        s.schoolName.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.packTitle.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.specialty.toLowerCase().includes(q)
      );
    });
  }, [region, specialty, keyword]);

  const studiedCount = Object.values(studiedSchoolIds).filter(Boolean).length;

  const handleToggle = (school: TopSchoolResource) => {
    onToggleStudied(school.id);
  };

  return (
    <section>
      <div className="student-hero" style={{ marginBottom: 18 }}>
        <div>
          <div className="hero-eyebrow">
            <Award size={15} />
            <span>全国著名小学前 30 强精华资料集锦</span>
            <span>·</span>
            <span>名校方法论 + 经典奥数/阅读/外语/科创母题</span>
          </div>
          <h2 className="hero-title">
            博采全国 Top 30 顶尖名校精华，赋能科华少年拔尖成长
          </h2>
          <p className="hero-sub">
            涵盖北京人大附小、中关村一小、史家小学、清华附小、上海明珠/上外附小、深圳南外科华/深圳实验/荔园、杭州学军、南京力学、成都泡桐树、武汉育才等 30 所顶尖名校的提分思维方法、核心母题拆解与每日高效习惯（精读打卡自动多端同步）。
          </p>
        </div>

        <div className="hero-metrics">
          <div className="metric-box">
            <div className="metric-val">30</div>
            <div className="metric-lbl">全国顶尖名校</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{filteredSchools.length}</div>
            <div className="metric-lbl">当前筛选资料</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">{studiedCount}</div>
            <div className="metric-lbl">云端已精读</div>
          </div>
        </div>
      </div>

      <div className="selector-panel">
        <div className="selector-row">
          <div className="school-search-bar">
            <Search size={17} color="var(--ink-muted)" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索名校名称、城市、奥数、文言、英语或关键词（如：人大附小、明珠、南外、裂项）…"
              aria-label="搜索全国前30名小学资料"
            />
          </div>
        </div>

        <div className="selector-row">
          <div className="selector-header">
            <span className="selector-label">
              <MapPin size={14} /> 按地区筛选
            </span>
            <div className="stage-groups">
              {REGION_OPTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`grade-chip ${region === r ? 'active' : ''}`}
                  onClick={() => setRegion(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="selector-header" style={{ marginTop: 6 }}>
            <span className="selector-label">
              <Sparkles size={14} /> 按擅长特色筛选
            </span>
            <div className="stage-groups">
              {SPECIALTY_OPTIONS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  className={`grade-chip ${specialty === sp ? 'active' : ''}`}
                  onClick={() => setSpecialty(sp)}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="schools-grid">
        {filteredSchools.map((school) => {
          const isOpen = expandedId === school.id;
          const isStudied = Boolean(studiedSchoolIds[school.id]);
          const showInsight = Boolean(revealedInsightIds[school.id]);
          const subjInfo = SUBJECTS[school.recommendedSubject];

          return (
            <article
              key={school.id}
              className={`school-card ${isOpen ? 'expanded' : ''} ${
                school.id === 'sz-nanwai-kehua' ? 'featured-home' : ''
              }`}
            >
              <div
                className="school-card-head"
                onClick={() => setExpandedId(isOpen ? '' : school.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setExpandedId(isOpen ? '' : school.id);
                  }
                }}
              >
                <div className="school-rank-badge">TOP {school.rank}</div>
                <div className="school-head-main">
                  <div className="school-title-row">
                    <h3>{school.schoolName}</h3>
                    {isStudied && (
                      <span className="status-badge green">
                        <CheckCircle2 size={12} /> 已精读
                      </span>
                    )}
                  </div>
                  <div className="school-meta-tags">
                    <span className="school-city">
                      <MapPin size={12} /> {school.city}
                    </span>
                    <span className="unit-tag">{school.specialty}</span>
                    <span className="adv-badge">{school.highlightBadge}</span>
                  </div>
                  <div className="school-pack-title">{school.packTitle}</div>
                </div>
                <div className="school-expand-icon">
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>

              {isOpen && (
                <div className="school-card-body">
                  <p className="school-summary">{school.summary}</p>

                  <div className="school-section-label">
                    <BookOpen size={15} /> 名校核心学习方法论
                  </div>
                  <ul className="lesson-highlights" style={{ marginBottom: 14 }}>
                    {school.coreMethods.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>

                  <div className="school-challenge-box">
                    <div className="school-challenge-title">
                      <Lightbulb size={16} />
                      <span>{school.sampleChallenge.title}</span>
                    </div>
                    <p className="school-challenge-q">
                      {school.sampleChallenge.question}
                    </p>
                    {!showInsight ? (
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '7px 14px', fontSize: 13 }}
                        onClick={() =>
                          setRevealedInsightIds((prev) => ({
                            ...prev,
                            [school.id]: true
                          }))
                        }
                      >
                        点击展开名师思路拆解
                      </button>
                    ) : (
                      <div className="school-challenge-insight">
                        <strong>名校思路点拨：</strong>
                        {school.sampleChallenge.insight}
                      </div>
                    )}
                  </div>

                  <div className="school-habit-bar">
                    <strong>每日高效习惯：</strong>
                    {school.dailyHabit}
                  </div>

                  <div className="btn-row" style={{ marginTop: 14 }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '9px 15px', fontSize: 13.5 }}
                      onClick={() => handleToggle(school)}
                    >
                      <CheckCircle2 size={15} />
                      {isStudied ? '取消已读标记' : '标记已精读（多端同步）'}
                    </button>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '9px 15px', fontSize: 13.5 }}
                      onClick={() => onJumpToSubject(school.recommendedSubject)}
                    >
                      <Compass size={15} />
                      去「{subjInfo.name}」实战闯关
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
