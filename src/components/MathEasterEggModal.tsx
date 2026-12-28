import React, { useEffect, useMemo, useState } from 'react';
import { Award, PartyPopper, Sparkles, Trophy } from 'lucide-react';
import { AnimatedCatAvatar } from './AnimatedCatAvatar';
import type { MasteryStatus } from '../types/learning';

interface MathEasterEggModalProps {
  studentName: string;
  nodeTitle: string;
  score: number;
  status: MasteryStatus;
  xpEarned: number;
  petName: string;
  petStage: 1 | 2 | 3 | 4;
  onClose: () => void;
}

interface EasterEggTheme {
  badge: string;
  title: string;
  praise: (student: string, pet: string, xp: number) => string;
  catCheer: (student: string) => string;
  mathTriviaTitle: string;
  mathTriviaText: string;
}

const MATH_EASTER_EGG_THEMES: EasterEggTheme[] = [
  {
    badge: '🏆 隐藏彩蛋 · 小小高斯觉醒',
    title: '科华小小高斯诞生啦！',
    praise: (student, pet, xp) =>
      `${student}太耀眼啦！刚才你抽丝剥茧、步步推导的样子简直像一颗发光的超新星！这一关 3 倍数学狂欢狂揽 +${xp} XP，${pet}激动得尾巴都要摇成螺旋桨啦！`,
    catCheer: (student) =>
      `喵呜呜～${student}是数学魔法师吧！有这么聪明又努力的小主人，本喵走路都带风！`,
    mathTriviaTitle: '✨ 数学彩蛋小秘密：10 岁高斯的神奇巧算',
    mathTriviaText:
      '数学王子高斯 10 岁时，老师让算 1+2+3+…+100，他几秒钟就发现首尾相加都是 101，共 50 对，瞬间算出 5050！多思考规律，数学就会变魔术！'
  },
  {
    badge: '🚀 隐藏彩蛋 · 阿基米德灵感',
    title: 'Eureka！超级灵感火花点亮！',
    praise: (student, pet, xp) =>
      `太牛啦 ${student}！别人遇到数学题可能会犯怵，可你却像解谜大侦探一样把难题全部拿下！收获 +${xp} XP 超级大奖，${pet}已经准备好为你跳星光庆祝舞！`,
    catCheer: (student) =>
      `哇塞！！${student}这一关的思维转弯超丝滑，本喵给你颁一颗宇宙最大星星！`,
    mathTriviaTitle: '✨ 数学彩蛋小秘密：藏在向日葵里的斐波那契数列',
    mathTriviaText:
      '1, 1, 2, 3, 5, 8, 13, 21… 每项等于前两项之和！向日葵花盘的种子螺旋、松果鳞片和贝壳花纹，竟然都严格藏着这组浪漫的数学密码！'
  },
  {
    badge: '🌟 隐藏彩蛋 · 奥数星河探索家',
    title: '宇宙级数理思维勋章解锁！',
    praise: (student, pet, xp) =>
      `叮咚！恭喜 ${student} 成功触发隐藏数学彩蛋！每一次耐心画图、每一次认真验算，都在让你的大脑变得更强大！本次 3 倍奖励 +${xp} XP，${pet}为你骄傲到蹦高高！`,
    catCheer: (student) =>
      `啦啦啦～${student}离深中数理拔尖大神又近了一大步，今天必须加餐庆祝！`,
    mathTriviaTitle: '✨ 数学彩蛋小秘密：永不重复的圆周率 π',
    mathTriviaText:
      'π = 3.1415926535… 是无限不循环小数！数学家们猜想，你的生日、学号甚至密码“6005”，全都藏在 π 无穷无尽的数字长河里哦！'
  },
  {
    badge: '💎 隐藏彩蛋 · 逻辑魔法师降临',
    title: '满分心态 · 逻辑通关王！',
    praise: (student, pet, xp) =>
      `全场起立鼓掌！🎉 ${student}用专注和智慧征服了这道数学关卡！你主动动脑、不怕挑战的这份勇气，比分数本身还珍贵一万倍！收下这波 3 倍暴击 +${xp} XP 吧，${pet}超崇拜你！`,
    catCheer: (student) =>
      `呼噜呼噜～${student}不仅算得准，而且超级有耐心，是本喵心中永远的 MVP！`,
    mathTriviaTitle: '✨ 数学彩蛋小秘密：只有一面的神奇莫比乌斯环',
    mathTriviaText:
      '拿一张纸条扭转 180° 后首尾粘在一起，蚂蚁沿着纸面一直爬，不用翻越边缘就能走遍纸条的“两面”——它其实只有一个面和一条边！'
  },
  {
    badge: '👑 隐藏彩蛋 · 南山数理小状元',
    title: '星耀数理小状元就是你！',
    praise: (student, pet, xp) =>
      `太赞了 ${student}！你已经解锁了“越刷数学越上瘾”的高手境界！刚刚这波 +${xp} XP（3 倍暴击）已经实时入账，快去猫粮商店给 ${pet} 挑一顿豪华海鲜大餐犒劳你们俩吧！`,
    catCheer: (student) =>
      `耶耶耶！${student}太棒啦！再刷一关数学，咱们就能承包整间海鲜盛宴啦！`,
    mathTriviaTitle: '✨ 数学彩蛋小秘密：大自然最爱的黄金比例 0.618',
    mathTriviaText:
      '从古希腊帕特农神庙到名画《蒙娜丽莎》，再到鹦鹉螺的螺旋比例，0.618 被称为“黄金分割”，它是数学写给艺术和自然的情书！'
  }
];

const CONFETTI_PIECES = [
  { sym: '🎉', left: '6%', delay: '0s', dur: '2.6s' },
  { sym: 'π', left: '14%', delay: '0.25s', dur: '2.9s' },
  { sym: '★', left: '22%', delay: '0.1s', dur: '2.4s' },
  { sym: '✨', left: '31%', delay: '0.4s', dur: '2.7s' },
  { sym: '∞', left: '40%', delay: '0.15s', dur: '3.0s' },
  { sym: '🏆', left: '50%', delay: '0.3s', dur: '2.5s' },
  { sym: '∑', left: '60%', delay: '0.05s', dur: '2.8s' },
  { sym: '🌟', left: '69%', delay: '0.35s', dur: '2.4s' },
  { sym: '💎', left: '78%', delay: '0.2s', dur: '2.9s' },
  { sym: '✨', left: '86%', delay: '0.45s', dur: '2.5s' },
  { sym: '🎊', left: '93%', delay: '0.12s', dur: '2.7s' }
];

function playCheerfulChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.11);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + idx * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.11 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.11);
      osc.stop(ctx.currentTime + idx * 0.11 + 0.36);
    });
  } catch {
    // Ignore if audio playback is restricted
  }
}

export const MathEasterEggModal: React.FC<MathEasterEggModalProps> = ({
  studentName,
  nodeTitle,
  score,
  status,
  xpEarned,
  petName,
  petStage,
  onClose
}) => {
  const [burstKey, setBurstKey] = useState(1);
  const [themeIdx, setThemeIdx] = useState(() =>
    Math.floor(Math.random() * MATH_EASTER_EGG_THEMES.length)
  );

  const theme = useMemo(
    () => MATH_EASTER_EGG_THEMES[themeIdx % MATH_EASTER_EGG_THEMES.length],
    [themeIdx]
  );

  useEffect(() => {
    playCheerfulChime();
  }, [burstKey]);

  const fishCansEquivalent = Math.max(1, Math.floor(xpEarned / 60));

  const handleReplayFireworks = () => {
    setThemeIdx((i) => (i + 1) % MATH_EASTER_EGG_THEMES.length);
    setBurstKey((k) => k + 1);
  };

  return (
    <div
      className="math-egg-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="math-egg-heading"
    >
      <div className="math-egg-confetti-layer" key={burstKey} aria-hidden="true">
        {CONFETTI_PIECES.map((p, idx) => (
          <span
            key={idx}
            className="math-egg-confetti"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.dur
            }}
          >
            {p.sym}
          </span>
        ))}
      </div>

      <div className="math-egg-card">
        <div className="math-egg-ribbon">
          <Sparkles size={14} />
          <span>{theme.badge}</span>
          <Sparkles size={14} />
        </div>

        <div className="math-egg-cat-wrap">
          <AnimatedCatAvatar
            stage={petStage}
            action="cheer"
            mood="radiant"
            hasShield={true}
            size="hero"
          />
        </div>

        <div className="math-egg-cat-quote">
          “{theme.catCheer(studentName)}”
        </div>

        <h2 id="math-egg-heading" className="math-egg-title">
          {status === 'green' ? theme.title : `勇敢挑战数学的${studentName}超棒！`}
        </h2>

        <p className="math-egg-node-tag">
          已完成关卡：{nodeTitle} · 本次再测 {score}%
        </p>

        <div className="math-egg-xp-banner">
          <Trophy size={18} />
          <span>
            数学 3× 超倍暴击：<strong>+{xpEarned} XP</strong>（可给 {petName} 换约{' '}
            {fishCansEquivalent} 份酥脆小鱼干！）
          </span>
        </div>

        <p className="math-egg-praise">
          {status === 'green'
            ? theme.praise(studentName, petName, xpEarned)
            : `${studentName}敢于直面数学难题、完整走完六步闭环，本身就超级值得点赞！你已经稳稳赚到了 3 倍数学经验 +${xpEarned} XP，稍后用错题本巩固一下，下一把必定轻松绿灯精通！${petName}永远给你撑腰！`}
        </p>

        <div className="math-egg-trivia">
          <div className="math-egg-trivia-title">{theme.mathTriviaTitle}</div>
          <p className="math-egg-trivia-text">{theme.mathTriviaText}</p>
        </div>

        <div className="math-egg-actions">
          <button
            type="button"
            className="math-egg-btn-secondary"
            onClick={handleReplayFireworks}
          >
            <PartyPopper size={16} />
            再放一次礼花换彩蛋
          </button>
          <button
            type="button"
            id="math-egg-close-btn"
            className="math-egg-btn-primary"
            onClick={onClose}
          >
            <Award size={16} />
            开心收下荣誉，查看成绩单
          </button>
        </div>
      </div>
    </div>
  );
};
