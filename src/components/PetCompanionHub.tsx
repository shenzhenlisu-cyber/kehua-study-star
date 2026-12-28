import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Compass,
  Edit3,
  Heart,
  Moon,
  Music,
  Package,
  Shield,
  Sparkles,
  Store,
  Trophy,
  Utensils,
  X
} from 'lucide-react';
import {
  PET_DAILY_DECAY_AMOUNT,
  PET_FOOD_CATALOG,
  PET_INTERACTION_QUOTES,
  PET_STAGES,
  getPetLevelInfo,
  getPetMoodMeta,
  getPetStageInfo
} from '../data/petCatalog';
import { AnimatedCatAvatar, type CatAnimationState } from './AnimatedCatAvatar';
import type { PetFoodItem, PetStateDoc } from '../types/learning';
import type { PetActionPayload, PetActionResponse } from '../services/cloudSync';

interface PetCompanionHubProps {
  pet: PetStateDoc;
  totalXp: number;
  streakDays: number;
  busy: boolean;
  onPetAction: (
    payload: PetActionPayload,
    successMessage?: string
  ) => Promise<PetActionResponse | null>;
  onGoToStudy: () => void;
}

interface FloatingBurst {
  id: number;
  emoji: string;
  growthGain: number;
  protectionGain: number;
  gainedShields: number;
}

function getChinaTodayStr(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export const PetCompanionHub: React.FC<PetCompanionHubProps> = ({
  pet,
  totalXp,
  streakDays,
  busy,
  onPetAction,
  onGoToStudy
}) => {
  const availableXp = Math.max(0, totalXp - (pet.spentXp || 0));
  const stageInfo = useMemo(() => getPetStageInfo(pet.growthValue), [pet.growthValue]);
  const levelInfo = useMemo(() => getPetLevelInfo(pet.growthValue), [pet.growthValue]);
  const moodInfo = useMemo(
    () => getPetMoodMeta(pet.protectionValue, pet.shieldCount),
    [pet.protectionValue, pet.shieldCount]
  );
  const moodKey: 'radiant' | 'happy' | 'hungry' =
    moodInfo.badgeClass === 'mood-radiant'
      ? 'radiant'
      : moodInfo.badgeClass === 'mood-happy'
        ? 'happy'
        : 'hungry';
  const todayDecaySummary = useMemo(() => {
    const summary = pet.lastDecaySummary;
    if (!summary) return null;
    if (summary.date !== getChinaTodayStr()) return null;
    if (summary.growthLost <= 0 && summary.protectionLost <= 0) return null;
    return summary;
  }, [pet.lastDecaySummary]);

  const [speech, setSpeech] = useState<string>(moodInfo.quote);
  const [catAnim, setCatAnim] = useState<CatAnimationState>('idle');
  const [eatingEmoji, setEatingEmoji] = useState<string | null>(null);
  const [burst, setBurst] = useState<FloatingBurst | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(pet.name);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  const playTimedAnim = (next: CatAnimationState, durationMs: number) => {
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    setCatAnim(next);
    if (next !== 'eat') setEatingEmoji(null);
    animTimerRef.current = window.setTimeout(() => {
      setCatAnim('idle');
      setEatingEmoji(null);
      animTimerRef.current = null;
    }, durationMs);
  };

  const inventoryItems = useMemo(() => {
    return PET_FOOD_CATALOG.filter((f) => (pet.inventory?.[f.id] || 0) > 0).map(
      (f) => ({
        food: f,
        count: pet.inventory[f.id] || 0
      })
    );
  }, [pet.inventory]);

  const triggerFeedVisuals = (
    food: PetFoodItem,
    gainedShields: number,
    prevStage: number,
    nextGrowth: number
  ) => {
    const nextStage = getPetStageInfo(nextGrowth);
    setEatingEmoji(food.emoji);
    playTimedAnim('eat', 1650);
    setBurst({
      id: Date.now(),
      emoji: food.emoji,
      growthGain: food.growthGain,
      protectionGain: food.protectionGain,
      gainedShields
    });
    if (nextStage.stage > prevStage) {
      setSpeech(`哇！！进化成【${nextStage.title}】啦！谢谢嘉英的精心喂养，我们继续冲呀！`);
    } else if (gainedShields > 0) {
      setSpeech(`叮咚！保护值爆满，成功凝结 +${gainedShields} 枚金色连胜守护盾！`);
    } else {
      setSpeech(food.catReaction);
    }
    window.setTimeout(() => {
      setBurst((cur) => (cur && Date.now() - cur.id >= 1500 ? null : cur));
    }, 1600);
  };

  const handleBuyAndFeed = async (food: PetFoodItem) => {
    if (busy || availableXp < food.xpCost) return;
    const prevStage = stageInfo.stage;
    const res = await onPetAction(
      { action: 'buy_and_feed', foodId: food.id },
      `已用 ${food.xpCost} XP 喂食「${food.name}」：养成 +${food.growthGain}，保护 +${food.protectionGain}`
    );
    if (res) {
      triggerFeedVisuals(
        food,
        res.petEventResult?.gainedShields || 0,
        prevStage,
        res.pet.growthValue
      );
    }
  };

  const handleBuyToInventory = async (food: PetFoodItem) => {
    if (busy || availableXp < food.xpCost) return;
    const res = await onPetAction(
      { action: 'buy', foodId: food.id },
      `已兑换 1 份「${food.name}」放入猫粮柜（-${food.xpCost} XP）`
    );
    if (res) {
      playTimedAnim('cheer', 1300);
      setSpeech(`耶！猫粮柜里多了一份「${food.name}」，随时都可以喂给我吃哦～`);
    }
  };

  const handleFeedFromInventory = async (food: PetFoodItem) => {
    if (busy || (pet.inventory?.[food.id] || 0) < 1) return;
    const prevStage = stageInfo.stage;
    const res = await onPetAction(
      { action: 'feed', foodId: food.id },
      `投喂「${food.name}」成功：养成 +${food.growthGain}，保护 +${food.protectionGain}`
    );
    if (res) {
      triggerFeedVisuals(
        food,
        res.petEventResult?.gainedShields || 0,
        prevStage,
        res.pet.growthValue
      );
    }
  };

  const handlePetCat = async () => {
    playTimedAnim('pet', 1400);
    const nextQuote = PET_INTERACTION_QUOTES[quoteIdx % PET_INTERACTION_QUOTES.length];
    setQuoteIdx((i) => i + 1);
    setSpeech(nextQuote);
    if (!busy) {
      await onPetAction({ action: 'pet' });
    }
  };

  const handlePlayToy = () => {
    playTimedAnim('play', 2200);
    setSpeech('喵哈哈！抓到毛线球啦～学累了就和我玩一会儿，马上恢复专注力！');
  };

  const handleCheerDance = () => {
    playTimedAnim('cheer', 2200);
    setSpeech('啦啦啦～嘉英最棒！再拿下一关绿灯精通，本喵为你跳星光加油舞！');
  };

  const handleNapRest = () => {
    if (catAnim === 'nap') {
      playTimedAnim('play', 1100);
      setSpeech('呼～伸个大懒腰睡醒啦！立刻陪嘉英开始今天的高效学习！');
      return;
    }
    playTimedAnim('nap', 4200);
    setSpeech('呼噜呼噜… Zzz… 小眯一会儿养足精神（点我一下就能叫醒我哦～）');
  };

  const handleSaveName = async () => {
    const trimmed = draftName.trim();
    if (!trimmed) return;
    const res = await onPetAction(
      { action: 'rename', name: trimmed },
      `已为猫咪改名为「${trimmed}」`
    );
    if (res) {
      setEditingName(false);
      playTimedAnim('cheer', 1400);
      setSpeech(`喵呜～以后我就叫「${trimmed}」啦，请嘉英多多关照！`);
    }
  };

  const stageProgressPct = stageInfo.nextStageGrowth
    ? Math.min(
        100,
        Math.round(
          ((pet.growthValue - stageInfo.minGrowth) /
            (stageInfo.nextStageGrowth - stageInfo.minGrowth)) *
            100
        )
      )
    : 100;

  const hasShieldGlow = pet.shieldCount > 0 || pet.protectionValue >= 60;

  return (
    <div className="pet-hub-wrapper">
      {todayDecaySummary && (
        <div className="pet-decay-alert-banner" role="status">
          <Clock size={18} style={{ flexShrink: 0 }} />
          <span>
            新的一天打卡提醒：经过{' '}
            <strong>{todayDecaySummary.daysElapsed}</strong> 天日常消耗，{pet.name}
            消耗了{' '}
            <strong>养成值 -{todayDecaySummary.growthLost}</strong>、
            <strong>保护值 -{todayDecaySummary.protectionLost}</strong>
            {todayDecaySummary.shieldsConsumed > 0
              ? `（消耗 ${todayDecaySummary.shieldsConsumed} 枚守护盾）`
              : ''}
            。快通过学习闯关赚 XP 给它投喂美食、保持元气成长吧！
          </span>
        </div>
      )}

      {/* ==================== 顶部猫咪互动舞台 ==================== */}
      <section className="pet-stage-card">
        <div className="pet-stage-visual">
          <div className="pet-speech-bubble" role="status" aria-live="polite">
            <Sparkles size={14} className="pet-speech-icon" />
            <span>{speech}</span>
          </div>

          <button
            type="button"
            className={`pet-avatar-stage ${catAnim} ${
              hasShieldGlow ? 'shield-active' : ''
            } ${stageInfo.hasCrownAura ? 'crown-aura' : ''}`}
            onClick={() => void handlePetCat()}
            title="点一点摸摸猫咪头～"
          >
            {stageInfo.hasCrownAura && (
              <span className="pet-crown-tag">👑 星冠宗师</span>
            )}
            <AnimatedCatAvatar
              stage={stageInfo.stage}
              action={catAnim}
              mood={moodKey}
              hasShield={hasShieldGlow}
              eatingEmoji={eatingEmoji}
              size="hero"
            />

            {burst && (
              <div key={burst.id} className="pet-feed-burst" aria-hidden="true">
                <span className="burst-food">{burst.emoji}</span>
                <span className="burst-stat growth">+{burst.growthGain} 养成</span>
                <span className="burst-stat prot">+{burst.protectionGain} 保护</span>
                {burst.gainedShields > 0 && (
                  <span className="burst-stat shield">
                    🛡️ +{burst.gainedShields} 守护盾
                  </span>
                )}
              </div>
            )}

            {catAnim === 'pet' && (
              <div className="pet-heart-float" aria-hidden="true">
                <Heart size={20} fill="#e65555" color="#e65555" />
                <Heart size={14} fill="#f48b8b" color="#f48b8b" style={{ marginLeft: 4 }} />
              </div>
            )}
          </button>

          {/* 趣味互动快捷按钮栏 */}
          <div className="pet-play-bar" aria-label="猫咪趣味互动">
            <button
              type="button"
              className={`pet-play-btn ${catAnim === 'pet' ? 'active' : ''}`}
              onClick={() => void handlePetCat()}
            >
              <Heart size={13} />
              摸摸头
            </button>
            <button
              type="button"
              className={`pet-play-btn ${catAnim === 'play' ? 'active' : ''}`}
              onClick={handlePlayToy}
            >
              🧶 玩毛线球
            </button>
            <button
              type="button"
              className={`pet-play-btn ${catAnim === 'cheer' ? 'active' : ''}`}
              onClick={handleCheerDance}
            >
              <Music size={13} />
              唱歌加油
            </button>
            <button
              type="button"
              className={`pet-play-btn ${catAnim === 'nap' ? 'active' : ''}`}
              onClick={handleNapRest}
            >
              <Moon size={13} />
              {catAnim === 'nap' ? '叫醒它' : '打个盹'}
            </button>
          </div>

          <p className="pet-tap-hint">点击猫咪或按钮随时互动 · 累计抚摸 {pet.pettingCount} 次</p>
        </div>

        <div className="pet-stage-dashboard">
          <div className="pet-identity-row">
            <div className="pet-name-group">
              {editingName ? (
                <div className="pet-rename-form">
                  <input
                    type="text"
                    value={draftName}
                    maxLength={12}
                    onChange={(e) => setDraftName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') void handleSaveName();
                      if (e.key === 'Escape') setEditingName(false);
                    }}
                    className="pet-rename-input"
                    aria-label="输入猫咪新名字"
                  />
                  <button
                    type="button"
                    className="pet-icon-btn ok"
                    onClick={() => void handleSaveName()}
                    disabled={busy}
                    aria-label="确认改名"
                  >
                    <Check size={14} />
                  </button>
                  <button
                    type="button"
                    className="pet-icon-btn"
                    onClick={() => {
                      setDraftName(pet.name);
                      setEditingName(false);
                    }}
                    aria-label="取消改名"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="pet-name-title">{pet.name}</h2>
                  <button
                    type="button"
                    className="pet-icon-btn"
                    onClick={() => {
                      setDraftName(pet.name);
                      setEditingName(true);
                    }}
                    title="给猫咪改个专属昵称"
                    aria-label="修改猫咪昵称"
                  >
                    <Edit3 size={14} />
                  </button>
                </>
              )}
              <span className="pet-level-pill">
                Lv.{levelInfo.level} · {stageInfo.title}
              </span>
            </div>

            <span className={`pet-mood-pill ${moodInfo.badgeClass}`}>
              {moodInfo.label}
            </span>
          </div>

          <p className="pet-stage-desc">{stageInfo.subtitle}</p>

          <div className="pet-decay-rule-bar">
            <Clock size={14} style={{ flexShrink: 0 }} />
            <span>
              每日 0:00 自动消耗：养成值 -{PET_DAILY_DECAY_AMOUNT} · 保护值 -
              {PET_DAILY_DECAY_AMOUNT}（最低归 0），每天学习打卡赚 XP 喂养即可稳步进化！
            </span>
          </div>

          {/* XP 钱包栏 */}
          <div className="pet-wallet-grid">
            <div className="pet-wallet-box highlight">
              <div className="wallet-label">
                <Trophy size={14} />
                可用兑换 XP
              </div>
              <div className="wallet-value">{availableXp} XP</div>
              <div className="wallet-sub">闯关赚 XP 即可直接喂猫</div>
            </div>
            <div className="pet-wallet-box">
              <div className="wallet-label">
                <Sparkles size={14} />
                累计学习总 XP
              </div>
              <div className="wallet-value">{totalXp} XP</div>
              <div className="wallet-sub">已兑换消耗 {pet.spentXp} XP（总成就永不减少）</div>
            </div>
            <div className="pet-wallet-box">
              <div className="wallet-label">
                <Shield size={14} />
                连胜守护盾
              </div>
              <div className="wallet-value">{pet.shieldCount} 枚</div>
              <div className="wallet-sub">守护当前 {streakDays} 天学习连胜</div>
            </div>
          </div>

          {/* 双核心数值条：养成值 & 保护值 */}
          <div className="pet-meters-stack">
            <div className="pet-meter-block">
              <div className="pet-meter-head">
                <span className="pet-meter-label growth">
                  <Sparkles size={14} />
                  养成值（成长进化）
                </span>
                <span className="pet-meter-val">
                  <strong>{pet.growthValue}</strong> 点 · 距 Lv.{levelInfo.level + 1} 还差{' '}
                  {levelInfo.toNextLevel} 点
                </span>
              </div>
              <div className="pet-progress-track">
                <div
                  className="pet-progress-fill growth"
                  style={{ width: `${levelInfo.currentLevelProgress}%` }}
                />
              </div>
              <div className="pet-meter-foot">
                {stageInfo.nextStageGrowth ? (
                  <span>
                    下一形态进化进度：{pet.growthValue} / {stageInfo.nextStageGrowth}（
                    {stageProgressPct}%）
                  </span>
                ) : (
                  <span>🎉 已进化至最高形态「传奇星冠宗师猫」！继续喂养无限升级</span>
                )}
              </div>
            </div>

            <div className="pet-meter-block">
              <div className="pet-meter-head">
                <span className="pet-meter-label protection">
                  <Shield size={14} />
                  保护值（守护能量）
                </span>
                <span className="pet-meter-val">
                  <strong>{pet.protectionValue} / 100</strong>（累计{' '}
                  {pet.shieldCount * 100 + pet.protectionValue} 点）
                </span>
              </div>
              <div className="pet-progress-track">
                <div
                  className="pet-progress-fill protection"
                  style={{ width: `${pet.protectionValue}%` }}
                />
              </div>
              <div className="pet-meter-foot">
                每攒满 100 点保护值自动凝结 1 枚金色「连胜守护盾」，溢出能量自动延续累计！
              </div>
            </div>
          </div>

          {/* 4 阶段进化路线图 */}
          <div className="pet-evolution-rail" aria-label="猫咪进化路线">
            {PET_STAGES.map((st) => {
              const unlocked = pet.growthValue >= st.minGrowth;
              const isCurrent = st.stage === stageInfo.stage;
              return (
                <div
                  key={st.stage}
                  className={`evo-step ${unlocked ? 'unlocked' : 'locked'} ${
                    isCurrent ? 'current' : ''
                  }`}
                >
                  <div className="evo-thumb-wrap">
                    <AnimatedCatAvatar
                      stage={st.stage}
                      action="idle"
                      mood="happy"
                      size="thumb"
                    />
                  </div>
                  <div className="evo-meta">
                    <span className="evo-title">{st.title}</span>
                    <span className="evo-req">
                      {st.minGrowth === 0 ? '初始解锁' : `${st.minGrowth} 养成值`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 猫粮柜（已囤食物快捷投喂） ==================== */}
      <section className="pet-panel-card">
        <div className="pet-panel-head">
          <div>
            <h3>
              <Package size={17} />
              我的猫粮柜（点击直接投喂）
            </h3>
            <p>先用 XP 囤进粮柜，或直接在下方商店一键“兑换并喂食”</p>
          </div>
          <button
            type="button"
            className="pet-earn-btn"
            onClick={onGoToStudy}
          >
            <Compass size={15} />
            去闯关赚更多 XP
          </button>
        </div>

        {inventoryItems.length === 0 ? (
          <div className="pet-empty-bag">
            猫粮柜目前空空的～ 在下方商店点击任意食物的「囤进粮柜」或「兑换并喂食」吧！
          </div>
        ) : (
          <div className="pet-bag-grid">
            {inventoryItems.map(({ food, count }) => (
              <button
                key={food.id}
                type="button"
                className="pet-bag-slot"
                disabled={busy}
                onClick={() => void handleFeedFromInventory(food)}
              >
                <span className="bag-emoji">{food.emoji}</span>
                <div className="bag-info">
                  <strong>
                    {food.name} ×{count}
                  </strong>
                  <span>
                    养成 +{food.growthGain} · 保护 +{food.protectionGain}
                  </span>
                </div>
                <span className="bag-feed-cta">
                  <Utensils size={13} />
                  投喂
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* ==================== XP 美食兑换商店 ==================== */}
      <section className="pet-panel-card">
        <div className="pet-panel-head">
          <div>
            <h3>
              <Store size={17} />
              XP 猫咪美食商店（消耗 XP 越多，养成值与保护值加成越丰厚）
            </h3>
            <p>
              当前可用余额：<strong>{availableXp} XP</strong> · 提示：数学闯关享 <strong>3× 超高 XP + 专属惊喜彩蛋</strong>，语文进阶 2× XP，五上道法必背 1.5× XP！
            </p>
          </div>
        </div>

        <div className="pet-shop-grid">
          {PET_FOOD_CATALOG.map((food) => {
            const canAfford = availableXp >= food.xpCost;
            const lackXp = Math.max(0, food.xpCost - availableXp);
            const bagCount = pet.inventory?.[food.id] || 0;

            return (
              <article
                key={food.id}
                className={`pet-food-card accent-${food.accent} ${
                  !canAfford ? 'cannot-afford' : ''
                }`}
              >
                <div className="food-card-top">
                  <div className="food-emoji-badge">{food.emoji}</div>
                  <div className="food-title-area">
                    <div className="food-title-row">
                      <h4>{food.name}</h4>
                      <span className="food-focus-tag">{food.tag}</span>
                    </div>
                    <p className="food-desc">{food.description}</p>
                  </div>
                </div>

                <div className="food-stats-row">
                  <span className="food-stat-pill growth">
                    🌱 养成值 +{food.growthGain}
                  </span>
                  <span className="food-stat-pill protection">
                    🛡️ 保护值 +{food.protectionGain}
                  </span>
                  <span className="food-cost-pill">
                    <Trophy size={12} />
                    {food.xpCost} XP
                  </span>
                </div>

                <div className="food-actions-row">
                  <button
                    type="button"
                    id={`pet-buy-feed-${food.id}`}
                    className="food-btn-primary"
                    disabled={busy || !canAfford}
                    onClick={() => void handleBuyAndFeed(food)}
                  >
                    <Utensils size={14} />
                    {canAfford
                      ? `兑换并喂食（${food.xpCost} XP）`
                      : `还差 ${lackXp} XP`}
                  </button>
                  <button
                    type="button"
                    className="food-btn-secondary"
                    disabled={busy || !canAfford}
                    onClick={() => void handleBuyToInventory(food)}
                    title="兑换后先存入猫粮柜"
                  >
                    囤进粮柜{bagCount > 0 ? `(${bagCount})` : ''}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================== 喂养与成长日记 ==================== */}
      <section className="pet-panel-card">
        <div className="pet-panel-head">
          <div>
            <h3>
              <Heart size={17} />
              {pet.name}的成长日记（累计投喂 {pet.totalFeeds} 次）
            </h3>
            <p>所有喂食、养成值与保护盾记录均已自动多端云同步</p>
          </div>
        </div>

        {pet.feedLogs.length === 0 ? (
          <div className="pet-empty-bag">
            还没有喂食记录哦～ 快用闯关赚到的 XP 给「{pet.name}」兑换第一份美食吧！
          </div>
        ) : (
          <ul className="pet-log-list">
            {pet.feedLogs.map((log) => {
              const isDecay = log.type === 'daily_decay';
              const foodMeta = PET_FOOD_CATALOG.find((f) => f.id === log.foodId);
              const timeStr = new Date(log.createdAt).toLocaleString('zh-CN', {
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              });
              const actionText = isDecay
                ? log.foodName
                : log.type === 'buy_and_feed'
                  ? `兑换并喂食「${log.foodName}」`
                  : log.type === 'buy'
                    ? `兑换存入粮柜「${log.foodName}」`
                    : `从粮柜投喂「${log.foodName}」`;
              return (
                <li
                  key={log.id}
                  className={`pet-log-item ${isDecay ? 'decay' : ''}`}
                >
                  <span className="pet-log-emoji">
                    {isDecay ? '⏰' : foodMeta?.emoji || '🐾'}
                  </span>
                  <div className="pet-log-main">
                    <strong>{actionText}</strong>
                    <span className="pet-log-meta">
                      {isDecay
                        ? `每日自动消耗：养成 ${log.growthGain} · 保护 ${log.protectionGain}`
                        : `${
                            log.xpSpent > 0 ? `消耗 ${log.xpSpent} XP` : '消耗猫粮柜库存'
                          }${log.growthGain > 0 ? ` · 养成 +${log.growthGain}` : ''}${
                            log.protectionGain > 0 ? ` · 保护 +${log.protectionGain}` : ''
                          }`}
                    </span>
                  </div>
                  <span className="pet-log-time">{timeStr}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};
