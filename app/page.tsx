"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Cake, ChevronDown, Flame, Sparkles } from "lucide-react";
import {
  BirthdayDeck,
  DEFAULT_MEMORIES,
  type BirthdayMemory,
} from "@/components/ui/scroll-stacking-cards";

const GROUND_COLOR = "#FAF6F1";

// แก้ไขชื่อ อายุ รูปภาพ และข้อความอวยพรตรงนี้
const BIRTHDAY_PERSON = "ชื่อเจ้าของวันเกิด";
const BIRTHDAY_DATE = "14 DECEMBER 2026";

const MEMORIES: BirthdayMemory[] = [
  ...DEFAULT_MEMORIES,
  // เพิ่มการ์ดใบที่ 5 ได้ที่นี่ หรือนำรูปใส่ใน /public/images/ แล้วเปลี่ยนเป็น "/images/pic1.jpg"
];

export default function HappyBirthdayPage() {
  const [candleBlown, setCandleBlown] = useState(false);

  return (
    <main
      className="min-h-dvh w-full font-sans text-[#1C1917] selection:bg-rose-200"
      style={{ background: GROUND_COLOR }}
    >
      {/* 1. หน้าเปิดสำหรับมือถือ */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-between px-6 py-12 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-stone-600 shadow-xs">
          <Sparkles className="size-3.5 text-rose-500" />
          {BIRTHDAY_DATE}
        </div>

        <div className="my-auto max-w-sm">
          <p className="text-sm font-medium tracking-widest uppercase text-rose-600">
            Happy Birthday
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight text-stone-900 sm:text-6xl">
            {BIRTHDAY_PERSON}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
            รวมความทรงจำและคำอวยพรเล็กๆ ไว้ให้ในนี้แล้ว
            เลื่อนขึ้นเพื่อเปิดดูการ์ดทีละใบ และแตะที่มุมขวาล่างของแต่ละรูปเพื่ออ่านข้อความนะ
          </p>
        </div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-stone-500"
        >
          <span>เลื่อนขึ้นเพื่อเริ่มต้น</span>
          <ChevronDown className="size-4" />
        </motion.div>
      </section>

      {/* 2. การ์ดซ้อน 3D */}
      <BirthdayDeck memories={MEMORIES} ground={GROUND_COLOR} />

      {/* 3. ส่วนปิดท้าย: เป่าเทียนอธิษฐาน */}
      <footer className="mx-auto flex min-h-[85svh] max-w-md flex-col items-center justify-center px-6 py-16 text-center">
        <div className="relative mb-6 grid size-20 place-items-center rounded-full bg-rose-100 text-rose-600">
          {!candleBlown ? (
            <motion.div
              animate={{ scale: [1, 1.15, 0.95, 1.1, 1], rotate: [-2, 2, -1, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              <Flame className="size-10 fill-amber-400 text-rose-500" />
            </motion.div>
          ) : (
            <Cake className="size-10 text-rose-600" />
          )}
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-stone-900">
          {candleBlown ? "สุขสันต์วันเกิดนะ!" : "หลับตาแล้วอธิษฐาน"}
        </h2>

        <p className="mt-3 text-[15px] leading-relaxed text-stone-600">
          {candleBlown
            ? "ขอให้ทุกอย่างที่อธิษฐานไว้เป็นจริง และขอให้ปีนี้เต็มไปด้วยความสุขมากกว่าทุกปีที่ผ่านมา"
            : "เมื่อคิดคำอธิษฐานเสร็จแล้ว กดปุ่มด้านล่างเพื่อเป่าเทียนได้เลย"}
        </p>

        <button
          type="button"
          onClick={() => setCandleBlown((prev) => !prev)}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform active:scale-95"
        >
          {candleBlown ? "จุดเทียนใหม่อีกครั้ง" : "เป่าเทียน"}
        </button>
      </footer>
    </main>
  );
}