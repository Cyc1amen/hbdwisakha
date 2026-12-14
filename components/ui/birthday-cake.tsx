"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type BirthdayCakeProps = {
  /** ค่าความแรงในการเป่า 0 - 100 */
  progress?: number;
  /** สถานะว่าเทียนดับแล้วหรือยัง */
  blown?: boolean;
};

export function BirthdayCake({
  progress = 0,
  blown = false,
}: BirthdayCakeProps) {
  const [bounceKey, setBounceKey] = useState(0);

  const flameScale = Math.max(0.15, 1 - progress / 115);
  const flameTilt = (progress / 100) * 42;
  const glowOpacity = blown ? 0 : Math.max(0.15, 0.65 - progress / 160);

  const handleTapCake = () => {
    navigator.vibrate?.(15);
    setBounceKey((k) => k + 1);
  };

  return (
    <motion.div
      key={bounceKey}
      onClick={handleTapCake}
      animate={
        bounceKey > 0
          ? { scale: [1, 1.05, 0.96, 1.02, 1] }
          : { scale: 1 }
      }
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative mx-auto flex w-[240px] cursor-pointer select-none items-center justify-center"
      aria-label="เค้กวันเกิด"
    >
      {/* แสงอุ่นๆ รอบเปลวเทียน */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-2 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full transition-opacity duration-200"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(circle, rgba(251,191,36,0.55) 0%, rgba(244,63,94,0.12) 55%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 260 250"
        className="h-auto w-full overflow-visible drop-shadow-[0_18px_28px_rgba(28,25,23,0.12)]"
      >
        <defs>
          <linearGradient id="cakeBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE4E6" />
            <stop offset="100%" stopColor="#FECDD3" />
          </linearGradient>
          <linearGradient id="cakeTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#FDE8E8" />
          </linearGradient>
          <linearGradient id="dripRose" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
          <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        {/* เงาใต้ฐานเค้ก */}
        <ellipse cx="130" cy="232" rx="76" ry="7" fill="rgba(28,25,23,0.08)" />

        {/* ขาตั้งและจานรองเค้ก */}
        <path d="M104 208 H156 L166 228 H94 Z" fill="#E7E5E4" />
        <rect x="84" y="226" width="92" height="5" rx="2.5" fill="#D6D3D1" />
        <ellipse cx="130" cy="206" rx="108" ry="11" fill="#FFFFFF" />
        <ellipse
          cx="130"
          cy="206"
          rx="108"
          ry="11"
          fill="none"
          stroke="#E7E5E4"
          strokeWidth="1.5"
        />

        {/* เค้กชั้นล่าง */}
        <rect
          x="44"
          y="144"
          width="172"
          height="60"
          rx="16"
          fill="url(#cakeBottom)"
        />
        {/* ไส้ครีมตรงกลางชั้นล่าง */}
        <rect x="44" y="171" width="172" height="7" fill="#FFFDF9" opacity="0.85" />

        {/* ซอสสตรอว์เบอร์รีหยดชั้นล่าง */}
        <path
          d="M44 156 C44 146 52 144 60 144 H200 C208 144 216 146 216 156 V163 C216 168 208 168 208 162 C208 157 199 157 199 165 C199 173 190 173 190 164 C190 157 180 157 180 162 C180 167 171 167 171 160 C171 155 161 155 161 166 C161 175 151 175 151 165 C151 157 141 157 141 162 C141 167 131 167 131 161 C131 156 121 156 121 167 C121 176 111 176 111 166 C111 157 101 157 101 162 C101 167 91 167 91 160 C91 155 81 155 81 165 C81 173 71 173 71 164 C71 157 62 157 62 162 C62 167 53 167 53 161 C53 157 44 157 44 162 Z"
          fill="url(#dripRose)"
        />

        {/* เค้กชั้นบน */}
        <rect
          x="68"
          y="96"
          width="124"
          height="50"
          rx="14"
          fill="url(#cakeTop)"
        />
        {/* ครีมหยดชั้นบน */}
        <path
          d="M68 106 C68 98 75 96 82 96 H178 C185 96 192 98 192 106 V112 C192 117 184 117 184 111 C184 106 175 106 175 115 C175 122 166 122 166 113 C166 106 156 106 156 111 C156 116 147 116 147 110 C147 105 137 105 137 116 C137 123 127 123 127 114 C127 106 117 106 117 111 C117 116 107 116 107 110 C107 105 97 105 97 115 C97 122 88 122 88 113 C88 106 79 106 79 111 C79 116 68 116 68 111 Z"
          fill="#FDA4AF"
        />

        {/* เม็ดน้ำตาลตกแต่ง (Sprinkles) */}
        <rect x="84" y="131" width="7" height="3" rx="1.5" transform="rotate(-20 84 131)" fill="#F59E0B" />
        <rect x="112" y="134" width="7" height="3" rx="1.5" transform="rotate(15 112 134)" fill="#10B981" />
        <rect x="145" y="132" width="7" height="3" rx="1.5" transform="rotate(-12 145 132)" fill="#6366F1" />
        <rect x="170" y="135" width="7" height="3" rx="1.5" transform="rotate(25 170 135)" fill="#E11D48" />

        <rect x="64" y="188" width="8" height="3.5" rx="1.75" transform="rotate(18 64 188)" fill="#F59E0B" />
        <rect x="98" y="191" width="8" height="3.5" rx="1.75" transform="rotate(-15 98 191)" fill="#EC4899" />
        <rect x="134" y="189" width="8" height="3.5" rx="1.75" transform="rotate(12 134 189)" fill="#10B981" />
        <rect x="168" y="191" width="8" height="3.5" rx="1.75" transform="rotate(-22 168 191)" fill="#6366F1" />
        <rect x="194" y="187" width="8" height="3.5" rx="1.75" transform="rotate(20 194 187)" fill="#F59E0B" />

        {/* เชอร์รีประดับซ้าย-ขวา */}
        <circle cx="92" cy="91" r="7.5" fill="#E11D48" />
        <circle cx="89.5" cy="88.5" r="2" fill="#FFE4E6" />
        <circle cx="168" cy="91" r="7.5" fill="#E11D48" />
        <circle cx="165.5" cy="88.5" r="2" fill="#FFE4E6" />

        {/* แท่งเทียนตรงกลาง */}
        <rect x="123" y="54" width="14" height="42" rx="4" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="1.2" />
        <path d="M123 66 L137 60 V65 L123 71 Z" fill="#FB7185" />
        <path d="M123 78 L137 72 V77 L123 83 Z" fill="#FB7185" />
        <path d="M123 90 L137 84 V89 L123 95 Z" fill="#FB7185" />

        {/* ไส้เทียน */}
        <line
          x1="130"
          y1="54"
          x2="130"
          y2="46"
          stroke="#44403C"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* เปลวไฟ (ขยับเอียงและเล็กลงตามแรงเป่า) */}
        <AnimatePresence>
          {!blown && (
            <motion.g
              key="candle-flame"
              style={{ originX: "130px", originY: "46px" }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [
                  flameScale,
                  flameScale * 1.08,
                  flameScale * 0.94,
                  flameScale,
                ],
                rotate: [flameTilt - 2, flameTilt + 4, flameTilt - 1],
                opacity: 1,
              }}
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.18 } }}
              transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M130 16 C138 27 140 36 130 45 C120 36 122 27 130 16 Z"
                fill="url(#flameGrad)"
              />
              <path
                d="M130 25 C134 31 135 37 130 42 C125 37 126 31 130 25 Z"
                fill="#FEF9C3"
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* ควันลอยขึ้นเมื่อเป่าเทียนดับ */}
        {blown && (
          <g>
            <motion.path
              d="M130 44 C124 34 136 24 128 12"
              fill="none"
              stroke="#A8A29E"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.85, y: 0 }}
              animate={{ pathLength: 1, opacity: 0, y: -18 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
            <motion.path
              d="M132 42 C139 33 128 22 135 10"
              fill="none"
              stroke="#D6D3D1"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.75, y: 0 }}
              animate={{ pathLength: 1, opacity: 0, y: -22 }}
              transition={{ duration: 1.6, delay: 0.12, ease: "easeOut" }}
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
}