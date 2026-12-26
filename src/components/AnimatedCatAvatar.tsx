import React, { useEffect, useState } from 'react';

export type CatAnimationState =
  | 'idle'
  | 'pet'
  | 'eat'
  | 'play'
  | 'cheer'
  | 'nap';

interface AnimatedCatAvatarProps {
  stage: 1 | 2 | 3 | 4;
  action: CatAnimationState;
  mood: 'radiant' | 'happy' | 'hungry';
  hasShield?: boolean;
  eatingEmoji?: string | null;
  size?: 'hero' | 'mini' | 'thumb';
}

export const AnimatedCatAvatar: React.FC<AnimatedCatAvatarProps> = ({
  stage,
  action,
  mood,
  hasShield = false,
  eatingEmoji = null,
  size = 'hero'
}) => {
  const [blinking, setBlinking] = useState(false);
  const [earTwitch, setEarTwitch] = useState<'none' | 'left' | 'right'>('none');
  const [idlePose, setIdlePose] = useState<'normal' | 'wave' | 'hop'>('normal');

  // Natural autonomous blinking + ear twitching + occasional cute idle wave/hop
  useEffect(() => {
    if (size === 'thumb') return;

    const blinkTimer = window.setInterval(() => {
      if (action === 'idle') {
        setBlinking(true);
        window.setTimeout(() => setBlinking(false), 170);
      }
    }, 3400);

    const twitchTimer = window.setInterval(() => {
      if (action === 'idle') {
        const side = Math.random() > 0.5 ? 'left' : 'right';
        setEarTwitch(side);
        window.setTimeout(() => setEarTwitch('none'), 420);
      }
    }, 4700);

    const idleBehaviorTimer = window.setInterval(() => {
      if (action === 'idle' && size === 'hero') {
        const pick = Math.random();
        if (pick < 0.45) {
          setIdlePose('wave');
          window.setTimeout(() => setIdlePose('normal'), 1400);
        } else if (pick < 0.72) {
          setIdlePose('hop');
          window.setTimeout(() => setIdlePose('normal'), 850);
        }
      }
    }, 6200);

    return () => {
      window.clearInterval(blinkTimer);
      window.clearInterval(twitchTimer);
      window.clearInterval(idleBehaviorTimer);
    };
  }, [action, size]);

  const isHappyEyes = action === 'pet' || action === 'eat' || action === 'cheer';
  const isSleeping = action === 'nap';
  const isPlaying = action === 'play';
  const isEating = action === 'eat';
  const isCheering = action === 'cheer';
  const isWaving = isCheering || isPlaying || idlePose === 'wave';
  const isStarEyes = isPlaying || (mood === 'radiant' && action === 'cheer');

  const rootClass = [
    'live-cat-svg',
    `size-${size}`,
    `act-${action}`,
    idlePose !== 'normal' && action === 'idle' ? `idle-${idlePose}` : '',
    mood === 'hungry' && action === 'idle' ? 'mood-hungry' : '',
    hasShield ? 'has-shield' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClass} aria-hidden="true">
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="cat-svg-canvas"
      >
        <defs>
          <radialGradient id="catRoomGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="68%" stopColor="#FFF5E4" />
            <stop offset="100%" stopColor="#FCECD4" />
          </radialGradient>
          <linearGradient id="catFurGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F9B567" />
            <stop offset="60%" stopColor="#F29E4C" />
            <stop offset="100%" stopColor="#E68A38" />
          </linearGradient>
          <linearGradient id="catBellyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF9EF" />
            <stop offset="100%" stopColor="#FDECD2" />
          </linearGradient>
          <linearGradient id="catCapeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2E5DA8" />
            <stop offset="100%" stopColor="#1B3B73" />
          </linearGradient>
          <linearGradient id="catCrownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE169" />
            <stop offset="100%" stopColor="#E59A14" />
          </linearGradient>
          <radialGradient id="starWandGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF3A1" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFD15C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Sunny Backdrop Circle */}
        <circle cx="120" cy="120" r="114" fill="url(#catRoomGlow)" />

        {/* Subtle decorative background sparkles (hero only) */}
        {size === 'hero' && (
          <g className="cat-bg-sparkles">
            <path
              d="M42 54 L44 48 L46 54 L52 56 L46 58 L44 64 L42 58 L36 56 Z"
              fill="#F6C358"
              opacity="0.7"
            />
            <path
              d="M196 64 L197.5 59 L199 64 L204 65.5 L199 67 L197.5 72 L196 67 L191 65.5 Z"
              fill="#F3A648"
              opacity="0.65"
            />
            <circle cx="52" cy="176" r="4" fill="#F6C358" opacity="0.45" />
            <circle cx="192" cy="168" r="3.5" fill="#7AC8B0" opacity="0.5" />
          </g>
        )}

        {/* Active Shield Halo */}
        {hasShield && size !== 'thumb' && (
          <circle
            cx="120"
            cy="120"
            r="108"
            stroke="#F2B93B"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            className="cat-shield-orbit"
            opacity="0.75"
          />
        )}

        {/* Ground Shadow */}
        <ellipse
          cx="120"
          cy="206"
          rx="52"
          ry="10"
          fill="#DFC4A0"
          opacity="0.48"
          className="cat-ground-shadow"
        />

        {/* Animated Whole Cat Group (breathing / hopping / bouncing) */}
        <g className="cat-body-rig">
          {/* Wagging Striped Tail */}
          <g className="cat-tail-group">
            <path
              d="M153 173 C182 170 198 148 190 124 C186 113 175 114 174 123 C173 136 168 153 148 159"
              fill="url(#catFurGrad)"
              stroke="#8A4F24"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M174 148 L184 152" stroke="#C96D24" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M180 135 L190 136" stroke="#C96D24" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="182" cy="120" r="6" fill="#FFF8EB" />
          </g>

          {/* Stage 3 & 4 Royal Starry Cape (behind body) */}
          {stage >= 3 && (
            <g className="cat-cape-group">
              <path
                d="M74 134 C54 148 44 176 46 196 C68 190 88 196 120 196 C152 196 172 190 194 196 C196 176 186 148 166 134 Z"
                fill="url(#catCapeGrad)"
                stroke="#18325E"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M47 192 C69 187 90 192 120 192 C150 192 171 187 193 192"
                stroke="#F5C542"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="64" cy="176" r="2.2" fill="#FFE07D" />
              <circle cx="176" cy="174" r="2.2" fill="#FFE07D" />
              <path
                d="M171 158 L172.5 154 L174 158 L178 159.5 L174 161 L172.5 165 L171 161 L167 159.5 Z"
                fill="#FFE07D"
              />
            </g>
          )}

          {/* Feet */}
          <g className="cat-feet-group">
            <ellipse
              cx="98"
              cy="198"
              rx="15"
              ry="10"
              fill="#FFF8EC"
              stroke="#8A4F24"
              strokeWidth="3"
            />
            <ellipse
              cx="142"
              cy="198"
              rx="15"
              ry="10"
              fill="#FFF8EC"
              stroke="#8A4F24"
              strokeWidth="3"
            />
            <path d="M93 200 L93 205 M101 200 L101 205" stroke="#B77A4A" strokeWidth="2" strokeLinecap="round" />
            <path d="M139 200 L139 205 M147 200 L147 205" stroke="#B77A4A" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Torso */}
          <path
            d="M78 140 C74 168 78 194 98 196 L142 196 C162 194 166 168 162 140 C158 124 82 124 78 140 Z"
            fill="url(#catFurGrad)"
            stroke="#8A4F24"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Soft Cream Belly */}
          <ellipse cx="120" cy="166" rx="28" ry="27" fill="url(#catBellyGrad)" />
          {/* Side Tabby Stripes */}
          <path d="M81 158 L91 160 M80 170 L90 171" stroke="#C96D24" strokeWidth="3" strokeLinecap="round" />
          <path d="M159 158 L149 160 M160 170 L150 171" stroke="#C96D24" strokeWidth="3" strokeLinecap="round" />

          {/* Stage 2 Teal School Satchel Strap + Bag */}
          {stage === 2 && (
            <g>
              <path
                d="M92 132 L147 174"
                stroke="#378D86"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <rect
                x="134"
                y="164"
                width="32"
                height="26"
                rx="7"
                fill="#4DA8A0"
                stroke="#255E59"
                strokeWidth="2.8"
              />
              <path
                d="M134 172 C145 178 156 178 166 172"
                stroke="#255E59"
                strokeWidth="2.4"
                fill="none"
              />
              <path
                d="M150 174 L151.6 178 L156 178.4 L152.6 181.2 L153.7 185.4 L150 183.1 L146.3 185.4 L147.4 181.2 L144 178.4 L148.4 178 Z"
                fill="#FFD95B"
              />
            </g>
          )}

          {/* Stage 1 Sky-Blue Scarf + Golden Star Pin */}
          {stage === 1 && (
            <g>
              <path
                d="M84 131 C100 144 140 144 156 131 C159 138 156 146 146 149 C128 154 112 154 94 149 C84 146 81 138 84 131 Z"
                fill="#6AB6DF"
                stroke="#2D698D"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path
                d="M144 142 C156 142 167 146 171 153 C162 156 151 154 143 148 Z"
                fill="#7EC5EA"
                stroke="#2D698D"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M135 142 L137 146.5 L142 147 L138.2 150.3 L139.4 155 L135 152.4 L130.6 155 L131.8 150.3 L128 147 L133 146.5 Z"
                fill="#FFD54F"
                stroke="#B37209"
                strokeWidth="1.4"
              />
            </g>
          )}

          {/* Stage 3 & 4 Cape Collar & Star Clasp */}
          {stage >= 3 && (
            <g>
              <path
                d="M84 132 C102 145 138 145 156 132 C152 143 138 149 120 149 C102 149 88 143 84 132 Z"
                fill="#295296"
                stroke="#18325E"
                strokeWidth="2.6"
              />
              <path
                d="M120 137 L122.7 142.8 L129 143.5 L124.2 147.8 L125.6 154 L120 150.8 L114.4 154 L115.8 147.8 L111 143.5 L117.3 142.8 Z"
                fill="#FFD95B"
                stroke="#A86B07"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Left Arm (waves / holds star wand in stage 3+) */}
          <g className={`cat-left-arm ${isWaving ? 'waving' : ''}`}>
            <path
              d="M83 146 C64 138 56 123 64 114 C70 107 80 112 83 121 C86 128 90 136 93 143"
              fill="url(#catFurGrad)"
              stroke="#8A4F24"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Pink Paw Pads */}
            <circle cx="69" cy="121" r="3.4" fill="#F7A7A7" />
            <circle cx="64" cy="115" r="1.7" fill="#F7A7A7" />
            <circle cx="70" cy="113" r="1.7" fill="#F7A7A7" />
            <circle cx="75" cy="116" r="1.7" fill="#F7A7A7" />

            {/* Stage 3 & 4 Glowing Golden Star Wand */}
            {stage >= 3 && (
              <g className="cat-star-wand">
                <circle cx="52" cy="88" r="24" fill="url(#starWandGlow)" />
                <line
                  x1="66"
                  y1="118"
                  x2="54"
                  y2="94"
                  stroke="#A86B25"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M52 72 L56.5 82.5 L68 83.6 L59.2 91.2 L61.8 102.5 L52 96.4 L42.2 102.5 L44.8 91.2 L36 83.6 L47.5 82.5 Z"
                  fill="#FFE066"
                  stroke="#B8760A"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>

          {/* Right Arm (holds notebook in Stage 1, glowing star in Stage 2, cheers/eats) */}
          <g className={`cat-right-arm ${isEating ? 'eating' : isWaving ? 'cheering' : ''}`}>
            <path
              d="M156 146 C173 142 183 130 176 120 C170 112 160 117 156 126 C153 132 149 138 147 143"
              fill="url(#catFurGrad)"
              stroke="#8A4F24"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="171" cy="125" r="3.2" fill="#F7A7A7" />

            {/* Stage 1 Notebook & Pencil */}
            {stage === 1 && !isEating && (
              <g transform="translate(106, 152) rotate(-8)">
                <rect
                  x="0"
                  y="0"
                  width="32"
                  height="36"
                  rx="4"
                  fill="#FFF2B8"
                  stroke="#8A5E2B"
                  strokeWidth="2.4"
                />
                <line x1="6" y1="11" x2="26" y2="11" stroke="#D2A96B" strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="18" x2="24" y2="18" stroke="#D2A96B" strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="25" x2="20" y2="25" stroke="#D2A96B" strokeWidth="2" strokeLinecap="round" />
                <line x1="25" y1="30" x2="38" y2="12" stroke="#E09422" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="39" cy="10" r="2.2" fill="#F29E9E" />
              </g>
            )}

            {/* Stage 2 Glowing Star in Right Paw */}
            {stage === 2 && !isEating && (
              <g className="cat-held-star">
                <circle cx="182" cy="104" r="18" fill="url(#starWandGlow)" />
                <path
                  d="M182 91 L185.6 99 L194.5 99.8 L187.8 105.6 L189.8 114.2 L182 109.6 L174.2 114.2 L176.2 105.6 L169.5 99.8 L178.4 99 Z"
                  fill="#FFE066"
                  stroke="#C47F0E"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>

          {/* Head Group (subtle tilt & nod) */}
          <g className="cat-head-group">
            {/* Left Ear */}
            <g className={`cat-ear-left ${earTwitch === 'left' || action === 'pet' ? 'twitch' : ''}`}>
              <path
                d="M73 74 L68 38 C67 32 74 29 79 33 L103 54 Z"
                fill="url(#catFurGrad)"
                stroke="#8A4F24"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M76 66 L73 43 L94 56 Z" fill="#F8B9B9" />
            </g>

            {/* Right Ear */}
            <g className={`cat-ear-right ${earTwitch === 'right' || action === 'pet' ? 'twitch' : ''}`}>
              <path
                d="M167 74 L172 38 C173 32 166 29 161 33 L137 54 Z"
                fill="url(#catFurGrad)"
                stroke="#8A4F24"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M164 66 L167 43 L146 56 Z" fill="#F8B9B9" />
            </g>

            {/* Round Fluffy Cat Head */}
            <ellipse
              cx="120"
              cy="92"
              rx="54"
              ry="46"
              fill="url(#catFurGrad)"
              stroke="#8A4F24"
              strokeWidth="3.2"
            />

            {/* Cream Muzzle & Bridge Mask */}
            <path
              d="M120 68 C113 84 103 94 94 102 C92 122 105 135 120 135 C135 135 148 122 146 102 C137 94 127 84 120 68 Z"
              fill="#FFF9EE"
            />

            {/* Forehead Tabby Stripes */}
            <path
              d="M120 49 L120 63 M108 52 L111 64 M132 52 L129 64"
              stroke="#C96D24"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Side Cheek Stripes */}
            <path d="M70 86 L80 88 M69 96 L79 96" stroke="#C96D24" strokeWidth="3" strokeLinecap="round" />
            <path d="M170 86 L160 88 M171 96 L161 96" stroke="#C96D24" strokeWidth="3" strokeLinecap="round" />

            {/* Whiskers */}
            <g stroke="#7A4824" strokeWidth="2" strokeLinecap="round" opacity="0.8">
              <line x1="54" y1="95" x2="74" y2="98" />
              <line x1="52" y1="104" x2="73" y2="104" />
              <line x1="186" y1="95" x2="166" y2="98" />
              <line x1="188" y1="104" x2="167" y2="104" />
            </g>

            {/* Rosy Cheeks */}
            <ellipse
              cx="84"
              cy="106"
              rx="10"
              ry="6"
              fill="#F78F8F"
              opacity={action === 'pet' || action === 'eat' ? 0.65 : 0.38}
            />
            <ellipse
              cx="156"
              cy="106"
              rx="10"
              ry="6"
              fill="#F78F8F"
              opacity={action === 'pet' || action === 'eat' ? 0.65 : 0.38}
            />

            {/* Eyes (Expressive: Blinking / Happy Arcs / Sleeping / Starry / Big Glossy) */}
            <g className="cat-eyes">
              {isSleeping ? (
                <>
                  <path
                    d="M87 92 Q97 99 107 92"
                    stroke="#5C3216"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M133 92 Q143 99 153 92"
                    stroke="#5C3216"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : isHappyEyes ? (
                <>
                  <path
                    d="M87 94 Q97 82 107 94"
                    stroke="#5C3216"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M133 94 Q143 82 153 94"
                    stroke="#5C3216"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : blinking ? (
                <>
                  <line x1="87" y1="92" x2="107" y2="92" stroke="#5C3216" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="133" y1="92" x2="153" y2="92" stroke="#5C3216" strokeWidth="3.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  {/* Left Eye */}
                  <circle cx="97" cy="91" r="11.5" fill="#462511" />
                  <circle cx="97" cy="93" r="8.5" fill="#6E3B18" />
                  <circle cx="97" cy="91" r="6" fill="#2A1408" />
                  <circle cx="93" cy="87" r="3.5" fill="#FFFFFF" />
                  <circle cx="101" cy="95" r="1.8" fill="#FFFFFF" opacity="0.85" />
                  {isStarEyes && (
                    <path
                      d="M97 84 L98.5 89 L103 90.5 L98.5 92 L97 97 L95.5 92 L91 90.5 L95.5 89 Z"
                      fill="#FFF3A1"
                    />
                  )}
                  {/* Right Eye */}
                  <circle cx="143" cy="91" r="11.5" fill="#462511" />
                  <circle cx="143" cy="93" r="8.5" fill="#6E3B18" />
                  <circle cx="143" cy="91" r="6" fill="#2A1408" />
                  <circle cx="139" cy="87" r="3.5" fill="#FFFFFF" />
                  <circle cx="147" cy="95" r="1.8" fill="#FFFFFF" opacity="0.85" />
                  {isStarEyes && (
                    <path
                      d="M143 84 L144.5 89 L149 90.5 L144.5 92 L143 97 L141.5 92 L137 90.5 L141.5 89 Z"
                      fill="#FFF3A1"
                    />
                  )}
                </>
              )}
            </g>

            {/* Stage 2 Cute Round Glasses */}
            {stage === 2 && (
              <g stroke="#5D3A1A" strokeWidth="2.8" fill="rgba(255,255,255,0.14)">
                <circle cx="97" cy="91" r="15.5" />
                <circle cx="143" cy="91" r="15.5" />
                <path d="M112.5 91 Q120 88 127.5 91" fill="none" />
              </g>
            )}

            {/* Cute Pink Nose */}
            <path
              d="M115.5 103 C115.5 101 124.5 101 124.5 103 C124.5 105.5 121.5 107.5 120 107.5 C118.5 107.5 115.5 105.5 115.5 103 Z"
              fill="#EE8686"
              stroke="#8A4F24"
              strokeWidth="1.5"
            />

            {/* Animated Mouth (Chewing / Big Happy Smile / Sleepy / Standard Cute Cat ω) */}
            {isEating ? (
              <g className="cat-mouth-chew">
                <ellipse cx="120" cy="115" rx="7.5" ry="6.5" fill="#C94F4F" stroke="#7A3E1E" strokeWidth="2.2" />
                <ellipse cx="120" cy="118.5" rx="4.5" ry="2.6" fill="#F59B9B" />
              </g>
            ) : isSleeping ? (
              <circle cx="120" cy="115" r="3.2" fill="#D97C7C" />
            ) : isHappyEyes || isPlaying ? (
              <g>
                <path
                  d="M110 111 Q115 116 120 110 Q125 116 130 111"
                  stroke="#7A3E1E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M113 113 C114 121 126 121 127 113 Z"
                  fill="#D65B5B"
                  stroke="#7A3E1E"
                  strokeWidth="2"
                />
              </g>
            ) : (
              <path
                d="M111 112 Q115.5 117 120 111 Q124.5 117 129 112"
                stroke="#7A3E1E"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            )}

            {/* Stage 3 Scholar Beret */}
            {stage === 3 && (
              <g transform="translate(120, 46)">
                <ellipse cx="0" cy="0" rx="28" ry="11" fill="#2E5DA8" stroke="#18325E" strokeWidth="2.8" />
                <path d="M-21 5 C-12 10 12 10 21 5" stroke="#F5C542" strokeWidth="3.2" fill="none" />
                <path d="M0 -11 L2 -16" stroke="#18325E" strokeWidth="2.8" strokeLinecap="round" />
                <path
                  d="M14 -1 L15.7 3 L20 3.4 L16.7 6.2 L17.7 10.3 L14 8.1 L10.3 10.3 L11.3 6.2 L8 3.4 L12.3 3 Z"
                  fill="#FFD95B"
                />
              </g>
            )}

            {/* Stage 4 Floating Golden Crown */}
            {stage === 4 && (
              <g className="cat-floating-crown" transform="translate(120, 38)">
                <path
                  d="M-22 10 L-26 -8 L-10 1 L0 -14 L10 1 L26 -8 L22 10 Z"
                  fill="url(#catCrownGrad)"
                  stroke="#9C6106"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <circle cx="0" cy="2" r="3.2" fill="#E84A4A" />
                <circle cx="-13" cy="4" r="2.2" fill="#4BA3E3" />
                <circle cx="13" cy="4" r="2.2" fill="#4BA3E3" />
              </g>
            )}
          </g>
        </g>

        {/* Interactive Overlay Props (Yarn Ball when Playing / Musical Notes when Cheering / Zzz when Napping) */}
        {isPlaying && size === 'hero' && (
          <g className="cat-toy-ball">
            <circle cx="192" cy="176" r="14" fill="#F26D6D" stroke="#9C2C2C" strokeWidth="2.6" />
            <path d="M182 170 Q192 178 202 170 M181 180 Q192 174 203 181" stroke="#FFD6D6" strokeWidth="2" fill="none" />
          </g>
        )}

        {isCheering && size === 'hero' && (
          <g className="cat-music-notes" fill="#E0841F" fontWeight="800" fontSize="20">
            <text x="34" y="76">♪</text>
            <text x="194" y="64">♫</text>
            <text x="184" y="96" fontSize="16" fill="#2E8B6E">★</text>
          </g>
        )}

        {isSleeping && size === 'hero' && (
          <g className="cat-sleep-zzz" fill="#6F86A8" fontWeight="800">
            <text x="164" y="68" fontSize="15">z</text>
            <text x="176" y="54" fontSize="20">Z</text>
            <text x="192" y="40" fontSize="14">z</text>
          </g>
        )}
      </svg>

      {/* Eating Flying Snack Icon */}
      {isEating && eatingEmoji && size === 'hero' && (
        <span className="cat-eating-snack" aria-hidden="true">
          {eatingEmoji}
        </span>
      )}
    </div>
  );
};
