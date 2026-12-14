"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Heart, MessageCircleHeart, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type BirthdayMemory = {
  id: string;
  title: string;
  subtitle: string;
  message: string;
  image: string;
  accent: string;
};

export const DEFAULT_MEMORIES: BirthdayMemory[] = [
  {
    id: "chapter-1",
    title: "Happy Birthday!",
    subtitle: "แตะที่รูปเพื่ออ่านข้อความ",
    message:
      "สุขสันต์วันเกิดนะ ขอให้ปีนี้เป็นปีที่ใจดีกับเธอ มีแต่รอยยิ้ม เรื่องดีๆ และสุขภาพที่แข็งแรงในทุกวัน",
    image:
      "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=800&q=75",
    accent: "#E11D48",
  },
  {
    id: "chapter-2",
    title: "Another Great Year",
    subtitle: "เติบโตขึ้นอีกปีแล้ว",
    message:
      "ขอบคุณที่ผ่านเรื่องราวต่างๆ มาด้วยกัน ปีที่ผ่านมาเธอเก่งมากแล้ว ปีนี้ขอให้สมหวังในทุกอย่างที่ตั้งใจไว้เลยนะ",
    image:
      "https://images.unsplash.com/photo-1518554372478-7ab26b40390d?auto=format&fit=crop&w=800&q=75",
    accent: "#D97706",
  },
  {
    id: "chapter-3",
    title: "Sweet Moments",
    subtitle: "ช่วงเวลาดีๆ ที่อยากเก็บไว้",
    message:
      "ไม่ว่าจะเจอเรื่องเหนื่อยแค่ไหน ขอให้รู้ไว้ว่ายังมีคนที่คอยซัพพอร์ตและยินดีกับทุกความสำเร็จของเธอเสมอ",
    image:
      "https://images.unsplash.com/photo-1527481138388-31827a7c94d5?auto=format&fit=crop&w=800&q=75",
    accent: "#7C3AED",
  },
  {
    id: "chapter-4",
    title: "Make a Wish",
    subtitle: "อธิษฐานแล้วเป่าเทียนเลย",
    message:
      "ขอให้คำอธิษฐานในปีนี้เป็นจริงทุกข้อ และขอให้มีความสุขกับทุกก้าวใหม่ที่กำลังจะมาถึงนะ!",
    image:
      "https://images.unsplash.com/photo-1520716963369-9b24de965de4?auto=format&fit=crop&w=800&q=75",
    accent: "#059669",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72;

function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

export type BirthdayDeckProps = {
  memories?: BirthdayMemory[];
  ground?: string;
  className?: string;
  children?: ReactNode;
};

export function BirthdayDeck({
  memories = DEFAULT_MEMORIES,
  ground = "#FAF6F1",
  className,
  children,
}: BirthdayDeckProps) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = memories.length;
  const [activeIndex, setActiveIndex] = useState(0);

  // สั่งโหลดรูปทั้งหมดเข้า Cache ล่วงหน้าทันทีที่เข้าหน้าเว็บ
  useEffect(() => {
    memories.forEach((m) => {
      const img = new window.Image();
      img.src = m.image;
    });
  }, [memories]);

  const { scrollYProgress } = useScroll({
    target: deck,
    offset: ["start start", "end end"],
  });

  // ปรับค่า Spring ให้ตอบสนองนิ้วไถบนมือถือทันที ไม่หน่วง
  const progress = useSpring(scrollYProgress, {
    stiffness: 440,
    damping: 42,
    mass: 0.25,
  });

  useMotionValueEvent(progress, "change", (v) => {
    let current = 0;
    for (let j = 1; j < count; j++) {
      if (arrived(j, v, count) >= 0.55) {
        current = j;
      }
    }
    if (current !== activeIndex) {
      setActiveIndex(current);
    }
  });

  const jumpToCard = (targetIdx: number) => {
    if (!deck.current || count <= 1) return;
    const rect = deck.current.getBoundingClientRect();
    const deckTop = window.scrollY + rect.top;
    const scrollableDistance = deck.current.offsetHeight - window.innerHeight;
    const span = count - 1;
    const targetV =
      targetIdx === 0 ? 0 : Math.min(1, (targetIdx - 1 + ENTER) / span);

    window.scrollTo({
      top: deckTop + targetV * scrollableDistance,
      behavior: "smooth",
    });
  };

  const activeColor = memories[activeIndex]?.accent ?? "#E11D48";

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn("relative w-full touch-pan-y", className)}
        style={{ height: `${Math.max(1, count) * 100}svh` }}
        aria-label="Birthday Memory Deck"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4 [perspective:1200px] sm:px-8">
          {/* ใช้ radial-gradient แทน CSS blur เพื่อไม่ให้กิน GPU มือถือ */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, ${activeColor}2E 0%, transparent 70%)`,
            }}
          />

          {/* จุดบอกตำแหน่งการ์ดด้านขวา */}
          {count > 1 && (
            <div
              aria-label="ลำดับการ์ด"
              className="fixed right-2.5 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-2 rounded-full bg-white/85 px-1.5 py-2 shadow-xs sm:right-5"
            >
              {memories.map((m, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => jumpToCard(idx)}
                    aria-label={`ไปยังการ์ดใบที่ ${idx + 1}`}
                    className="relative flex size-3 items-center justify-center"
                  >
                    <span
                      className={cn(
                        "block rounded-full transition-all duration-300",
                        isActive ? "h-4 w-1.5" : "size-1.5 bg-stone-400/70"
                      )}
                      style={isActive ? { backgroundColor: m.accent } : undefined}
                    />
                  </button>
                );
              })}
            </div>
          )}

          {memories.map((memory, i) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              i={i}
              count={count}
              progress={progress}
              still={reduce}
              ground={ground}
            />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

function MemoryCard({
  memory,
  i,
  count,
  progress,
  still,
  ground,
}: {
  memory: BirthdayMemory;
  i: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  ground: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };

  // ใช้เฉพาะ transform (y, rotateX, scale) และ opacity เพื่อล็อก 60fps บนมือถือ
  const y = useTransform(
    progress,
    (v) => `${(1 - arrived(i, v, count)) * 106 - above(v) * 4.5}svh`
  );
  const rotateX = useTransform(
    progress,
    (v) => -(1 - arrived(i, v, count)) * 24 + above(v) * 4.5
  );
  const scale = useTransform(
    progress,
    (v) => 0.92 + 0.08 * arrived(i, v, count) - above(v) * 0.045
  );
  const dim = useTransform(progress, (v) => above(v) * 0.18);
  const stillY = useTransform(progress, (v) =>
    arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"
  );

  const handleToggle = () => {
    navigator.vibrate?.(15);
    setIsOpen((prev) => !prev);
  };

  return (
    <motion.article
      aria-label={`${memory.title}: ${memory.subtitle}`}
      className="col-start-1 row-start-1 mt-[2svh] w-full max-w-[400px] origin-[50%_25%] transform-gpu will-change-transform sm:max-w-[440px]"
      style={{
        zIndex: i + 1,
        ...(still ? { y: stillY } : { y, rotateX, scale }),
      }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
        className="relative cursor-pointer select-none overflow-hidden rounded-[26px] shadow-[0_24px_50px_-20px_rgba(20,14,10,0.38)] outline-none"
        style={{ background: ground }}
      >
        {/* หมายเลขการ์ดมุมซ้ายบน (ใช้สีทึบโปร่งแสงแทน backdrop-blur) */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-black/55 px-3 py-1 text-xs font-medium tracking-wider text-white">
          {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </div>

        {/* โหลดรูปทั้งหมดทันทีด้วย loading="eager" เพื่อไม่ให้ค้างตอนไถการ์ด */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={memory.image}
          alt={memory.title}
          loading="eager"
          fetchPriority={i < 2 ? "high" : "auto"}
          decoding="async"
          className="block aspect-[3/4] w-full object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/40 to-transparent" />

        {/* หน้าต่างข้อความคำอวยพร */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0 z-20 flex flex-col justify-between bg-black/85 p-6 text-white"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-white/75">
                  <Heart
                    className="size-3.5 fill-current"
                    style={{ color: memory.accent }}
                  />
                  Birthday Note
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  aria-label="ปิดข้อความ"
                  className="grid size-9 place-items-center rounded-full bg-white/15 text-white active:scale-90"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="my-auto py-4">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {memory.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/90">
                  {memory.message}
                </p>
              </div>

              <p className="text-xs text-white/60">แตะที่การ์ดอีกครั้งเพื่อกลับไปดูรูป</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ปุ่มมุมล่างขวาแบบเว้าโค้ง */}
        <CornerAction memory={memory} ground={ground} isFirst={i === 0} />

        {/* เงาหรี่แสงเมื่อมีการ์ดใบใหม่ทับด้านบน */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 bg-[#140F0A]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}

function CornerAction({
  memory,
  ground,
  isFirst,
}: {
  memory: BirthdayMemory;
  ground: string;
  isFirst: boolean;
}) {
  const R = 18;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );

  return (
    <div className="pointer-events-none absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <div
        className="flex items-center gap-3 rounded-tl-[20px] py-2.5 pr-1.5 pl-4 text-left text-[#1C1917]"
        style={{ background: ground }}
      >
        <span className="flex max-w-[165px] flex-col leading-tight">
          <span className="truncate text-[15px] font-semibold tracking-[-0.015em]">
            {memory.title}
          </span>
          <span className="truncate text-[12px] text-[#57534E]">
            {memory.subtitle}
          </span>
        </span>
        <span className="relative grid size-11 shrink-0 place-items-center">
          {isFirst && (
            <span
              className="absolute inset-0 animate-ping rounded-full opacity-40"
              style={{ backgroundColor: memory.accent }}
            />
          )}
          <span
            className="relative grid size-11 place-items-center rounded-full text-white"
            style={{ background: memory.accent }}
          >
            <MessageCircleHeart className="size-5" strokeWidth={2.2} />
          </span>
        </span>
      </div>
    </div>
  );
}