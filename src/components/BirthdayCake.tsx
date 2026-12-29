import { AnimatePresence, m } from 'framer-motion';

interface BirthdayCakeProps {
  wishMade: boolean;
}

const CANDLES = [
  { x: 64, topY: 38, height: 22, flameRy: 7.5, delay: '0s', color: '#E8D9BA' },
  { x: 87, topY: 31, height: 29, flameRy: 8.5, delay: '0.35s', color: '#C7A66A' },
  { x: 110, topY: 25, height: 35, flameRy: 9.5, delay: '0.15s', color: '#E8D9BA' },
  { x: 133, topY: 31, height: 29, flameRy: 8.5, delay: '0.5s', color: '#C7A66A' },
  { x: 156, topY: 38, height: 22, flameRy: 7.5, delay: '0.25s', color: '#E8D9BA' },
];

const WISH_SPARKS = [
  { cx: 56, cy: 28, dx: -38, dy: -82, r: 2.2, delay: 0, fill: '#C7A66A' },
  { cx: 68, cy: 24, dx: -22, dy: -94, r: 2.8, delay: 0.06, fill: '#E8D9BA' },
  { cx: 82, cy: 20, dx: -14, dy: -102, r: 2.0, delay: 0.14, fill: '#C7A66A' },
  { cx: 95, cy: 18, dx: -6, dy: -112, r: 3.1, delay: 0.04, fill: '#E8D9BA' },
  { cx: 110, cy: 14, dx: 0, dy: -120, r: 3.4, delay: 0.02, fill: '#C7A66A' },
  { cx: 112, cy: 16, dx: 9, dy: -98, r: 2.2, delay: 0.18, fill: '#E8D9BA' },
  { cx: 126, cy: 19, dx: 16, dy: -108, r: 2.7, delay: 0.09, fill: '#C7A66A' },
  { cx: 138, cy: 22, dx: 24, dy: -90, r: 2.3, delay: 0.15, fill: '#E8D9BA' },
  { cx: 152, cy: 25, dx: 34, dy: -86, r: 2.8, delay: 0.07, fill: '#C7A66A' },
  { cx: 164, cy: 28, dx: 42, dy: -74, r: 2.0, delay: 0.2, fill: '#E8D9BA' },
  { cx: 76, cy: 30, dx: -28, dy: -68, r: 1.8, delay: 0.25, fill: '#C7A66A' },
  { cx: 144, cy: 30, dx: 28, dy: -70, r: 1.9, delay: 0.28, fill: '#E8D9BA' },
];

export function BirthdayCake({ wishMade }: BirthdayCakeProps) {
  return (
    <div className="relative flex flex-col items-center my-2">
      {/* Candlelight radial glow */}
      <div
        className={`pointer-events-none absolute -inset-8 rounded-full transition-opacity duration-700 ${
          wishMade
            ? 'bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.2)_0%,rgba(184,195,212,0.1)_45%,transparent_72%)] opacity-85'
            : 'bg-[radial-gradient(circle_at_center,rgba(199,166,106,0.28)_0%,transparent_70%)] opacity-100'
        }`}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 220 185"
        role="img"
        aria-label={
          wishMade
            ? 'Three-tier golden birthday cake with five candles gently extinguished and golden sparks rising toward the stars'
            : 'Three-tier golden birthday cake with five glowing flickering candles'
        }
        className="w-56 sm:w-64 h-auto relative z-10 overflow-visible"
      >
        {/* Golden particle burst & silver wick wisps rising toward the stars */}
        <AnimatePresence>
          {wishMade &&
            WISH_SPARKS.map((spark, idx) => (
              <m.g key={idx}>
                <m.circle
                  cx={spark.cx}
                  cy={spark.cy}
                  r={spark.r}
                  fill={spark.fill}
                  initial={{ opacity: 0.95, y: 0, x: 0, scale: 0.7 }}
                  animate={{
                    opacity: [0.95, 1, 0.7, 0],
                    y: spark.dy,
                    x: spark.dx,
                    scale: [0.8, 1.45, 0.9, 0.25],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: spark.delay,
                    ease: 'easeOut',
                  }}
                />
                {idx % 2 === 0 && (
                  <m.path
                    d={`M ${spark.cx} ${spark.cy} Q ${spark.cx - 6} ${spark.cy - 18} ${spark.cx + 4} ${spark.cy - 34}`}
                    fill="none"
                    stroke="#B8C3D4"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.55 }}
                    animate={{ pathLength: 1, opacity: 0, y: -22 }}
                    transition={{ duration: 1.6, delay: spark.delay }}
                  />
                )}
              </m.g>
            ))}
        </AnimatePresence>

        {/* Five Candles with Individual Flames & Halos */}
        {CANDLES.map((candle, idx) => (
          <g key={idx}>
            {/* Flame Halo */}
            <m.circle
              cx={candle.x}
              cy={candle.topY - 10}
              r="11"
              fill="rgba(199,166,106,0.26)"
              animate={{
                opacity: wishMade ? 0 : 1,
                scale: wishMade ? 0.2 : 1,
              }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              style={{ transformOrigin: `${candle.x}px ${candle.topY - 10}px` }}
            />

            {/* Flame */}
            <m.ellipse
              cx={candle.x}
              cy={candle.topY - 10}
              rx="4"
              ry={candle.flameRy}
              fill={candle.color}
              className={wishMade ? '' : 'animate-flicker'}
              animate={
                wishMade
                  ? { opacity: [1, 0.4, 0], scaleY: [1, 1.35, 0.1], scaleX: [1, 0.7, 0.1] }
                  : { opacity: 0.96, scaleY: 1, scaleX: 1 }
              }
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              style={{
                transformOrigin: `${candle.x}px ${candle.topY - 2}px`,
                animationDelay: candle.delay,
              }}
            />

            {/* Wick */}
            <line
              x1={candle.x}
              y1={candle.topY - 3}
              x2={candle.x}
              y2={candle.topY}
              stroke={wishMade ? '#C7A66A' : '#E8D9BA'}
              strokeWidth="1.2"
            />

            {/* Candle Body */}
            <rect
              x={candle.x - 3}
              y={candle.topY}
              width="6"
              height={candle.height}
              rx="1.5"
              fill="#E8D9BA"
              stroke="#8C7242"
              strokeWidth="0.6"
            />
          </g>
        ))}

        {/* Top Tier */}
        <rect
          x="52"
          y="60"
          width="116"
          height="30"
          rx="4"
          fill="#101B35"
          stroke="#C7A66A"
          strokeWidth="1.5"
        />
        <path
          d="M52 71 Q68 80 84 71 Q100 80 116 71 Q132 80 148 71 Q158 77 168 71"
          fill="none"
          stroke="#C7A66A"
          strokeWidth="1.2"
        />

        {/* Middle Tier */}
        <rect
          x="36"
          y="90"
          width="148"
          height="32"
          rx="4"
          fill="#080F20"
          stroke="#C7A66A"
          strokeWidth="1.5"
        />
        <path
          d="M36 102 Q58 112 80 102 Q102 112 124 102 Q146 112 168 102 Q176 106 184 102"
          fill="none"
          stroke="#C7A66A"
          strokeWidth="1.2"
        />

        {/* Base Tier */}
        <rect
          x="22"
          y="122"
          width="176"
          height="30"
          rx="4"
          fill="#101B35"
          stroke="#C7A66A"
          strokeWidth="1.5"
        />
        <circle cx="110" cy="137" r="3.2" fill="#C7A66A" />
        <circle cx="64" cy="137" r="2" fill="#E8D9BA" />
        <circle cx="156" cy="137" r="2" fill="#E8D9BA" />

        {/* Pedestal */}
        <line x1="12" y1="154" x2="208" y2="154" stroke="#C7A66A" strokeWidth="2" />
        <path
          d="M90 154 L80 174 H140 L130 154 Z"
          fill="#080F20"
          stroke="#C7A66A"
          strokeWidth="1.3"
        />
        <line x1="70" y1="174" x2="150" y2="174" stroke="#C7A66A" strokeWidth="1.8" />
      </svg>
    </div>
  );
}
