"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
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
  /** ข้อความคำอวยพรหรือเรื่องราวที่จะแสดงเมื่อกดปุ่มมุมล่างขวา */
  message: string;
  /** แนะนำให้ใช้รูปแนวตั้ง (3:4 หรือ 4:5) เพื่อความสวยงามบนมือถือ */
  image: string;
  /** สีปุ่มประจำการ์ด */
  accent: string;
};

export const DEFAULT_MEMORIES: BirthdayMemory[] = [
  {
    id: "chapter-1",
    title: "Happy Birthday!",
    subtitle: "เลื่อนขึ้นเพื่อเปิดดูทีละใบ",
    message:
      "สุขสันต์วันเกิดนะ ขอให้ปีนี้เป็นปีที่ใจดีกับเธอ มีแต่รอยยิ้ม เรื่องดีๆ และสุขภาพที่แข็งแรงในทุกวัน",
    image:
      "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=900&q=80",
    accent: "#E11D48",
  },
  {
    id: "chapter-2",
    title: "Another Great Year",
    subtitle: "เติบโตขึ้นอีกปีแล้ว",
    message:
      "ขอบคุณที่ผ่านเรื่องราวต่างๆ มาด้วยกัน ปีที่ผ่านมาเธอเก่งมากแล้ว ปีนี้ขอให้สมหวังในทุกอย่างที่ตั้งใจไว้เลยนะ",
    image:
      "https://images.unsplash.com/photo-1518554372478-7ab26b40390d?auto=format&fit=crop&w=900&q=80",
    accent: "#D97706",
  },
  {
    id: "chapter-3",
    title: "Sweet Moments",
    subtitle: "ช่วงเวลาดีๆ ที่อยากเก็บไว้",
    message:
      "ไม่ว่าจะเจอเรื่องเหนื่อยแค่ไหน ขอให้รู้ไว้ว่ายังมีคนที่คอยซัพพอร์ตและยินดีกับทุกความสำเร็จของเธอเสมอ",
    image:
      "https://images.unsplash.com/photo-1527481138388-31827a7c94d5?auto=format&fit=crop&w=900&q=80",
    accent: "#7C3AED",
  },
  {
    id: "chapter-4",
    title: "Make a Wish",
    subtitle: "อธิษฐานแล้วเป่าเทียนเลย",
    message:
      "ขอให้คำอธิษฐานในปีนี้เป็นจริงทุกข้อ และขอให้มีความสุขกับทุกก้าวใหม่ที่กำลังจะมาถึงนะ!",
    image:
      "https://images.unsplash.com/photo-1520716963369-9b24de965de4?auto=format&fit=crop&w=900&q=80",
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
  /** สีพื้นหลังของหน้าเว็บ (ใช้เติมมุมเว้าโค้งของปุ่มให้เนียนไปกับพื้นหลัง) */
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

  const { scrollYProgress } = useScroll({
    target: deck,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 360,
    damping: 46,
    mass: 0.35,
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn("relative w-full touch-pan-y", className)}
        style={{ height: `${Math.max(1, count) * 100}svh` }}
        aria-label="Birthday Memory Deck"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4 [perspective:1400px] sm:px-8">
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

  const y = useTransform(
    progress,
    (v) => `${(1 - arrived(i, v, count)) * 106 - above(v) * 4.5}svh`
  );
  const rotateX = useTransform(
    progress,
    (v) => -(1 - arrived(i, v, count)) * 26 + above(v) * 4.5
  );
  const scale = useTransform(
    progress,
    (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.045
  );
  const filter = useTransform(
    progress,
    (v) =>
      `blur(${((1 - arrived(i, v, count)) ** 2 * 8 + above(v) * 0.9).toFixed(2)}px)`
  );
  const dim = useTransform(progress, (v) => above(v) * 0.16);
  const stillY = useTransform(progress, (v) =>
    arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"
  );

  return (
    <motion.article
      aria-label={`${memory.title}: ${memory.subtitle}`}
      className="col-start-1 row-start-1 mt-[3svh] w-full max-w-[420px] origin-[50%_25%] will-change-[transform,filter] sm:max-w-[460px]"
      style={{
        zIndex: i + 1,
        ...(still ? { y: stillY } : { y, rotateX, scale, filter }),
      }}
    >
      <div
        className="relative overflow-hidden rounded-[26px] shadow-[0_32px_70px_-24px_rgba(20,14,10,0.42)]"
        style={{ background: ground }}
      >
        {/* หมายเลขการ์ดมุมซ้ายบน */}
        <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-black/35 px-3 py-1 text-xs font-medium tracking-wider text-white backdrop-blur-md">
          {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </div>

        {/* รูปภาพหลัก เน้นแนวตั้ง 3:4 สำหรับมือถือ */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={memory.image}
          alt={memory.title}
          loading={i < 2 ? "eager" : "lazy"}
          decoding="async"
          className="block aspect-[3/4] w-full object-cover object-center"
        />

        {/* ไล่เงาบางๆ ด้านล่างเพื่อให้การ์ดดูมีมิติ */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent" />

        {/* แถบข้อความคำอวยพรเมื่อผู้ใช้กดเปิดอ่าน */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 z-20 flex flex-col justify-between bg-black/75 p-6 text-white backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest uppercase text-white/75">
                  <Heart className="size-3.5 fill-current" style={{ color: memory.accent }} />
                  Birthday Note
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="ปิดข้อความ"
                  className="grid size-9 place-items-center rounded-full bg-white/15 text-white active:scale-90"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="my-auto py-4">
                <h3 className="text-2xl font-semibold tracking-tight">{memory.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/90">
                  {memory.message}
                </p>
              </div>

              <p className="text-xs text-white/60">แตะปุ่ม X เพื่อกลับไปดูรูป</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ปุ่มมุมล่างขวาแบบเว้าโค้ง (Corner Cutout) */}
        <CornerAction
          memory={memory}
          ground={ground}
          onOpen={() => setIsOpen(true)}
        />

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
  onOpen,
}: {
  memory: BirthdayMemory;
  ground: string;
  onOpen: () => void;
}) {
  const R = 18;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );

  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="pointer-events-none absolute right-0 bottom-full">{corner}</div>
      <div className="pointer-events-none absolute right-full bottom-0">{corner}</div>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`เปิดอ่านคำอวยพร: ${memory.title}`}
        className="group flex items-center gap-3 rounded-tl-[20px] py-2.5 pr-1.5 pl-4 text-left text-[#1C1917] outline-none active:scale-[0.98]"
        style={{ background: ground }}
      >
        <span className="flex max-w-[170px] flex-col leading-tight">
          <span className="truncate text-[15px] font-semibold tracking-[-0.015em]">
            {memory.title}
          </span>
          <span className="truncate text-[12px] text-[#57534E]">
            {memory.subtitle}
          </span>
        </span>
        <span
          className="grid size-11 shrink-0 place-items-center rounded-full text-white transition-transform duration-200 ease-out group-active:scale-90"
          style={{ background: memory.accent }}
        >
          <MessageCircleHeart className="size-5" strokeWidth={2.2} />
        </span>
      </button>
    </div>
  );
}