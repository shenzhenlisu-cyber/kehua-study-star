import React, { useEffect, useState } from 'react';
import { Delete, GraduationCap, Lock, ShieldCheck } from 'lucide-react';
import { STUDENT_INFO } from '../data/curriculumMeta';

interface PasscodeGateProps {
  onUnlocked: (passcode: string) => void;
}

export const PasscodeGate: React.FC<PasscodeGateProps> = ({ onUnlocked }) => {
  const [digits, setDigits] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [shaking, setShaking] = useState<boolean>(false);
  const [verifying, setVerifying] = useState<boolean>(false);

  const triggerShake = (msg: string) => {
    setError(msg);
    setShaking(true);
    setTimeout(() => {
      setShaking(false);
      setDigits('');
    }, 450);
  };

  const verifyCode = async (code: string) => {
    if (code.length < 4 || verifying) return;
    setVerifying(true);
    setError('');
    try {
      const res = await fetch('/api/verify-passcode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: code })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        onUnlocked(code);
      } else {
        triggerShake(data.message || '口令不正确，请重新输入');
      }
    } catch {
      triggerShake('网络验证暂不可用，请重试');
    } finally {
      setVerifying(false);
    }
  };

  const appendDigit = (d: string) => {
    if (verifying || digits.length >= 4) return;
    const next = digits + d;
    setDigits(next);
    setError('');
    if (next.length === 4) {
      void verifyCode(next);
    }
  };

  const handleBackspace = () => {
    if (verifying) return;
    setDigits((prev) => prev.slice(0, -1));
    setError('');
  };

  const handleClear = () => {
    if (verifying) return;
    setDigits('');
    setError('');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        appendDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape') {
        handleClear();
      } else if (e.key === 'Enter' && digits.length === 4) {
        void verifyCode(digits);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <main className="gate-shell">
      <section className="gate-card" aria-label="专属学习口令验证">
        <div className="gate-mascot-wrap">
          <img src="/mascot.jpg" alt="科华智学星学习伙伴" />
        </div>

        <div className="gate-school-tag">
          <GraduationCap size={15} />
          <span>{STUDENT_INFO.school}</span>
        </div>

        <h1 className="gate-title">{STUDENT_INFO.systemName}</h1>
        <p className="gate-subtitle">
          {STUDENT_INFO.name}同学专属学习与反馈系统（五年级 — 高三）
        </p>

        <div
          className={`pin-dots ${shaking ? 'shake' : ''}`}
          role="group"
          aria-label="4位访问口令输入区"
        >
          {[0, 1, 2, 3].map((idx) => {
            const filled = idx < digits.length;
            return (
              <div
                key={idx}
                className={`pin-slot ${filled ? 'filled' : ''} ${
                  error ? 'error' : ''
                }`}
              >
                {filled ? '●' : ''}
              </div>
            );
          })}
        </div>

        <div className="gate-error" role="alert">
          {error}
        </div>

        <div className="keypad-grid">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              id={`pin-key-${num}`}
              type="button"
              className="key-btn"
              onClick={() => appendDigit(num)}
              disabled={verifying}
            >
              {num}
            </button>
          ))}
          <button
            id="pin-key-clear"
            type="button"
            className="key-btn action"
            onClick={handleClear}
            disabled={verifying}
          >
            清空
          </button>
          <button
            id="pin-key-0"
            type="button"
            className="key-btn"
            onClick={() => appendDigit('0')}
            disabled={verifying}
          >
            0
          </button>
          <button
            id="pin-key-back"
            type="button"
            className="key-btn action"
            onClick={handleBackspace}
            disabled={verifying}
            aria-label="退格"
          >
            <Delete size={20} />
          </button>
        </div>

        <button
          id="pin-submit-btn"
          type="button"
          className="gate-submit-btn"
          disabled={digits.length < 4 || verifying}
          onClick={() => void verifyCode(digits)}
        >
          {verifying ? (
            <>正在验证口令并同步云端数据…</>
          ) : (
            <>
              <Lock size={16} />
              进入专属学习空间
            </>
          )}
        </button>

        <p className="gate-hint">
          <ShieldCheck
            size={14}
            style={{ verticalAlign: '-2px', marginRight: 4 }}
          />
          无需第三方账号 · 手机、平板、电脑输密码即可自动云端合并进度
        </p>
      </section>
    </main>
  );
};
