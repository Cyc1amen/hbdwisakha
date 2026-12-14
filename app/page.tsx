"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Cake,
  Camera,
  ChevronDown,
  Delete,
  Flame,
  Lock,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  BirthdayDeck,
  DEFAULT_MEMORIES,
  type BirthdayMemory,
} from "@/components/ui/scroll-stacking-cards";

// ==========================================
// ตั้งค่าข้อมูลเจ้าของวันเกิดตรงนี้
// ==========================================
const ENABLE_LOCK_SCREEN = true; // เปลี่ยนเป็น false หากไม่ต้องการหน้าใส่รหัส
const PASSCODE = "1412"; // รหัส 4 หลัก (เช่น วันเกิด DDMM)
const PASSCODE_HINT = "คำใบ้: วันเกิดของเธอ (DDMM)";

const BIRTHDAY_PERSON = "Wisakha";
const BIRTHDAY_DATE_LABEL = "14 DECEMBER 2026";
// วันเกิดจริงรูปแบบ YYYY-MM-DDTHH:mm:ss สำหรับคำนวณอายุเรียลไทม์ในการ์ด IG Story
const BIRTH_DATE_ISO = "2006-12-14T00:00:00";
const GROUND_COLOR = "#FAF6F1";

const MEMORIES: BirthdayMemory[] = [
  ...DEFAULT_MEMORIES,
  // ใส่รูปจริงใน public/images/ แล้วเปลี่ยน image เป็น "/images/pic1.jpg"
];
// ==========================================

export default function HappyBirthdayPage() {
  const [unlocked, setUnlocked] = useState(!ENABLE_LOCK_SCREEN);

  return (
    <main
      className="min-h-dvh w-full font-sans text-[#1C1917] selection:bg-rose-200"
      style={{ background: GROUND_COLOR }}
    >
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <PasscodeLockScreen
            key="lock-screen"
            passcode={PASSCODE}
            hint={PASSCODE_HINT}
            personName={BIRTHDAY_PERSON}
            onUnlock={() => setUnlocked(true)}
          />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* 1. หน้าเปิดต้อนรับ */}
            <section className="relative flex min-h-[100svh] flex-col items-center justify-between px-6 py-12 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-stone-600 shadow-xs">
                <Sparkles className="size-3.5 text-rose-500" />
                {BIRTHDAY_DATE_LABEL}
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
                  เลื่อนขึ้นเพื่อเปิดดูการ์ดทีละใบ และแตะที่รูปเพื่ออ่านข้อความที่ซ่อนอยู่นะ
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

            {/* 2. การ์ดความทรงจำซ้อน 3D */}
            <BirthdayDeck memories={MEMORIES} ground={GROUND_COLOR} />

            {/* 3. โซนเป่าเทียน + การ์ดสรุป IG Story */}
            <CandleAndStorySection
              personName={BIRTHDAY_PERSON}
              dateLabel={BIRTHDAY_DATE_LABEL}
              birthDateIso={BIRTH_DATE_ISO}
              coverImage={MEMORIES[0]?.image ?? ""}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

// ------------------------------------------------------------------
// 1. หน้า Lock Screen ใส่รหัส 4 หลักก่อนเปิดกล่องของขวัญ
// ------------------------------------------------------------------
function PasscodeLockScreen({
  passcode,
  hint,
  personName,
  onUnlock,
}: {
  passcode: string;
  hint: string;
  personName: string;
  onUnlock: () => void;
}) {
  const [input, setInput] = useState("");
  const [errorShake, setErrorShake] = useState(false);

  const handleDigit = (digit: string) => {
    if (input.length >= 4) return;
    navigator.vibrate?.(12);
    const next = input + digit;
    setInput(next);

    if (next.length === 4) {
      if (next === passcode) {
        navigator.vibrate?.([30, 40, 80]);
        setTimeout(onUnlock, 260);
      } else {
        navigator.vibrate?.([80, 50, 80]);
        setErrorShake(true);
        setTimeout(() => {
          setErrorShake(false);
          setInput("");
        }, 480);
      }
    }
  };

  const handleDelete = () => {
    navigator.vibrate?.(10);
    setInput((prev) => prev.slice(0, -1));
  };

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <motion.section
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-10 text-center"
    >
      <div className="mb-5 grid size-14 place-items-center rounded-2xl bg-rose-100 text-rose-600 shadow-xs">
        <Lock className="size-6" />
      </div>

      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-600">
        For {personName}
      </p>
      <h1 className="mt-1.5 text-2xl font-bold text-stone-900">
        ใส่รหัสเพื่อเปิดการ์ดวันเกิด
      </h1>
      <p className="mt-1.5 text-xs text-stone-500">{hint}</p>

      {/* จุดแสดงสถานะรหัส 4 หลัก */}
      <motion.div
        animate={errorShake ? { x: [-10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="my-7 flex gap-4"
      >
        {[0, 1, 2, 3].map((idx) => {
          const filled = idx < input.length;
          return (
            <span
              key={idx}
              className={`size-3.5 rounded-full border transition-all duration-200 ${
                errorShake
                  ? "border-red-500 bg-red-500"
                  : filled
                  ? "scale-110 border-rose-600 bg-rose-600"
                  : "border-stone-300 bg-white"
              }`}
            />
          );
        })}
      </motion.div>

      {/* แป้นกดตัวเลขสำหรับมือถือ */}
      <div className="grid w-full max-w-[260px] grid-cols-3 gap-3.5">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => handleDigit(k)}
            className="grid aspect-square place-items-center rounded-full border border-stone-200/80 bg-white text-xl font-semibold text-stone-800 shadow-xs transition-transform active:scale-90 active:bg-stone-100"
          >
            {k}
          </button>
        ))}
        <div />
        <button
          type="button"
          onClick={() => handleDigit("0")}
          className="grid aspect-square place-items-center rounded-full border border-stone-200/80 bg-white text-xl font-semibold text-stone-800 shadow-xs transition-transform active:scale-90 active:bg-stone-100"
        >
          0
        </button>
        <button
          type="button"
          onClick={handleDelete}
          aria-label="ลบตัวเลข"
          className="grid aspect-square place-items-center rounded-full text-stone-500 transition-transform active:scale-90"
        >
          <Delete className="size-5" />
        </button>
      </div>
    </motion.section>
  );
}

// ------------------------------------------------------------------
// 2. โซนเป่าเทียน (กดค้าง 2 วิ หรือ เป่าไมค์) + พลุกระดาษ + การ์ด IG Story
// ------------------------------------------------------------------
function CandleAndStorySection({
  personName,
  dateLabel,
  birthDateIso,
  coverImage,
}: {
  personName: string;
  dateLabel: string;
  birthDateIso: string;
  coverImage: string;
}) {
  const [candleBlown, setCandleBlown] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0 ถึง 100
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [storyCleanMode, setStoryCleanMode] = useState(false);

  const holdIntervalRef = useRef<number | null>(null);
  const audioCleanupRef = useRef<(() => void) | null>(null);

  const triggerBlowOut = () => {
    setCandleBlown(true);
    setHoldProgress(100);
    navigator.vibrate?.([40, 30, 100]);
    if (holdIntervalRef.current) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    if (audioCleanupRef.current) {
      audioCleanupRef.current();
      audioCleanupRef.current = null;
      setMicActive(false);
    }
  };

  // กดค้าง 2 วินาทีเพื่อเป่าเทียน
  const startHold = () => {
    if (candleBlown) return;
    const startTime = Date.now();
    const duration = 1800; // 1.8 วินาที

    holdIntervalRef.current = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - startTime) / duration) * 100);
      setHoldProgress(pct);
      if (pct >= 100) {
        triggerBlowOut();
      }
    }, 30);
  };

  const cancelHold = () => {
    if (candleBlown) return;
    if (holdIntervalRef.current) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setHoldProgress(0);
  };

  // เปิดไมโครโฟนตรวจจับเสียงลมเป่า
  const toggleMicBlow = async () => {
    if (micActive) {
      audioCleanupRef.current?.();
      audioCleanupRef.current = null;
      setMicActive(false);
      return;
    }

    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      let rafId = 0;
      let blowFrames = 0;

      const checkVolume = () => {
        analyser.getByteFrequencyData(dataArray);
        // วัดความดังช่วงความถี่ต่ำ (เสียงลมเป่าไมค์)
        let lowFreqSum = 0;
        for (let i = 0; i < 12; i++) lowFreqSum += dataArray[i];
        const avg = lowFreqSum / 12;

        if (avg > 145) {
          blowFrames += 1;
          setHoldProgress(Math.min(100, blowFrames * 8));
          if (blowFrames >= 13) {
            triggerBlowOut();
            return;
          }
        } else {
          blowFrames = Math.max(0, blowFrames - 1);
          setHoldProgress(blowFrames * 8);
        }
        rafId = requestAnimationFrame(checkVolume);
      };

      setMicActive(true);
      rafId = requestAnimationFrame(checkVolume);

      audioCleanupRef.current = () => {
        cancelAnimationFrame(rafId);
        stream.getTracks().forEach((track) => track.stop());
        audioCtx.close().catch(() => {});
      };
    } catch {
      setMicError("ไม่สามารถเข้าถึงไมค์ได้ ใช้การกดปุ่มค้างด้านบนแทนได้เลย");
    }
  };

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) window.clearInterval(holdIntervalRef.current);
      audioCleanupRef.current?.();
    };
  }, []);

  const resetCandle = () => {
    setCandleBlown(false);
    setHoldProgress(0);
    setStoryCleanMode(false);
  };

  // ขนาดและมุมเอียงของเปลวไฟตามแรงเป่า
  const flameScale = Math.max(0.2, 1 - holdProgress / 120);
  const flameTilt = (holdProgress / 100) * 38;

  return (
    <footer className="relative mx-auto flex min-h-[100svh] max-w-md flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {/* พลุกระดาษเมื่อเป่าเทียนสำเร็จ */}
      {candleBlown && <ConfettiBurst />}

      {!candleBlown ? (
        <>
          <div className="relative mb-6 grid size-24 place-items-center rounded-full bg-rose-100 text-rose-600 shadow-inner">
            <motion.div
              animate={{
                scale: [flameScale, flameScale * 1.1, flameScale * 0.95, flameScale],
                rotate: [flameTilt - 2, flameTilt + 3, flameTilt - 1],
              }}
              transition={{ duration: 0.7, repeat: Infinity }}
            >
              <Flame className="size-12 fill-amber-400 text-rose-500" />
            </motion.div>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-stone-900">
            หลับตาแล้วอธิษฐาน
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-stone-600">
            คิดคำอธิษฐานเสร็จแล้ว กดปุ่มด้านล่างค้างไว้จนไฟดับได้เลย
          </p>

          {/* ปุ่มกดค้างพร้อมแถบสีเติมเต็ม */}
          <button
            type="button"
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            className="relative mt-8 w-full max-w-[240px] select-none touch-none overflow-hidden rounded-full bg-stone-900 px-7 py-4 text-sm font-semibold text-white shadow-lg active:scale-95"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 bg-rose-600 transition-all duration-75"
              style={{ width: `${holdProgress}%` }}
            />
            <span className="relative z-10">
              {holdProgress > 0 ? "กำลังเป่า... กดค้างไว้!" : "กดค้างเพื่อเป่าเทียน"}
            </span>
          </button>

          {/* ตัวเลือกเสริม: เป่าใส่ไมค์จริง */}
          <button
            type="button"
            onClick={toggleMicBlow}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/80 px-4 py-2 text-xs font-medium text-stone-600 shadow-2xs active:scale-95"
          >
            {micActive ? (
              <>
                <Mic className="size-3.5 animate-pulse text-rose-600" />
                กำลังฟังเสียงลม... เป่าใส่ไมค์ได้เลย!
              </>
            ) : (
              <>
                <MicOff className="size-3.5 text-stone-400" />
                หรือลองเป่าใส่ไมค์มือถือ
              </>
            )}
          </button>

          {micError && <p className="mt-2 text-xs text-rose-600">{micError}</p>}
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex w-full flex-col items-center"
        >
          {/* การ์ดสรุปสัดส่วน 9:16 สำหรับแคปลง IG Story */}
          <StorySummaryCard
            personName={personName}
            dateLabel={dateLabel}
            birthDateIso={birthDateIso}
            coverImage={coverImage}
          />

          {/* ปุ่มควบคุมด้านล่าง (ซ่อนได้ตอนจะแคปหน้าจอ) */}
          {!storyCleanMode ? (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setStoryCleanMode(true)}
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white shadow-md active:scale-95"
              >
                <Camera className="size-4" />
                ซ่อนปุ่มเพื่อแคปลง Story
              </button>
              <button
                type="button"
                onClick={resetCandle}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-2.5 text-xs font-medium text-stone-600 active:scale-95"
              >
                <RotateCcw className="size-3.5" />
                จุดเทียนใหม่
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setStoryCleanMode(false)}
              className="mt-5 text-[11px] text-stone-400 underline"
            >
              แสดงปุ่มควบคุมอีกครั้ง
            </button>
          )}
        </motion.div>
      )}
    </footer>
  );
}

// ------------------------------------------------------------------
// 3. การ์ดสรุปสไตล์ตั๋ว/โพลาลอยด์ คำนวณอายุเรียลไทม์ (สัดส่วน IG Story)
// ------------------------------------------------------------------
function StorySummaryCard({
  personName,
  dateLabel,
  birthDateIso,
  coverImage,
}: {
  personName: string;
  dateLabel: string;
  birthDateIso: string;
  coverImage: string;
}) {
  const [stats, setStats] = useState<{
    years: number;
    days: number;
    hours: number;
  } | null>(null);

  useEffect(() => {
    const updateStats = () => {
      const birth = new Date(birthDateIso).getTime();
      const now = Date.now();
      const diffMs = Math.max(0, now - birth);
      const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
      const totalDays = Math.floor(totalHours / 24);
      const years = Math.floor(totalDays / 365.25);
      setStats({ years, days: totalDays, hours: totalHours });
    };

    updateStats();
    const timer = window.setInterval(updateStats, 60_000);
    return () => window.clearInterval(timer);
  }, [birthDateIso]);

  return (
    <div className="w-full max-w-[320px] rounded-[28px] border border-stone-200/80 bg-white p-4 text-left shadow-[0_24px_60px_-20px_rgba(28,25,23,0.22)]">
      {/* รูปปก */}
      <div className="relative overflow-hidden rounded-[20px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt={personName}
          className="aspect-[4/3] w-full object-cover"
        />
        <div className="absolute top-3 right-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-rose-600 backdrop-blur-sm">
          {stats ? `Level ${stats.years}` : "HBD"}
        </div>
      </div>

      {/* ข้อความหัวการ์ด */}
      <div className="mt-4 px-1">
        <div className="flex items-center justify-between text-[11px] font-medium tracking-widest uppercase text-stone-400">
          <span>Birthday Pass</span>
          <span>{dateLabel}</span>
        </div>
        <h3 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
          Happy Birthday, {personName}!
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
          ขอให้ทุกคำอธิษฐานในปีนี้เป็นจริง และเต็มไปด้วยเรื่องราวดีๆ ตลอดทั้งปี
        </p>
      </div>

      {/* เส้นปะสไตล์ตั๋ว */}
      <div className="my-4 border-t border-dashed border-stone-200" />

      {/* สถิติเวลาที่เติบโตมาแบบเรียลไทม์ */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF6F1] p-3 text-center">
        <div>
          <p className="text-[10px] font-medium uppercase text-stone-400">
            Days on Earth
          </p>
          <p className="mt-0.5 text-base font-bold text-stone-900">
            {stats ? stats.days.toLocaleString() : "—"} วัน
          </p>
        </div>
        <div className="border-l border-stone-200/80">
          <p className="text-[10px] font-medium uppercase text-stone-400">
            Hours of Smiles
          </p>
          <p className="mt-0.5 text-base font-bold text-rose-600">
            {stats ? stats.hours.toLocaleString() : "—"} ชม.
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-stone-400">
        <Cake className="size-3.5 text-rose-500" />
        <span>Wished with love</span>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// 4. พลุกระดาษ (Confetti) แบบ Pure Motion ไม่ต้องลง Library เพิ่ม
// ------------------------------------------------------------------
function ConfettiBurst() {
  const colors = ["#E11D48", "#F59E0B", "#10B981", "#6366F1", "#EC4899"];
  const pieces = Array.from({ length: 36 }, (_, idx) => {
    const angle = (idx / 36) * Math.PI * 2;
    const distance = 90 + (idx % 5) * 35;
    return {
      id: idx,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 60,
      rotate: (idx * 47) % 360,
      color: colors[idx % colors.length],
    };
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/3 left-1/2 z-30"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y + 140,
            opacity: [1, 1, 0],
            scale: [0.6, 1.1, 0.9],
            rotate: p.rotate + 240,
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute block h-2.5 w-1.5 rounded-xs"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  );
  export default function HappyBirthdayPage() {
  const [unlocked, setUnlocked] = useState(!ENABLE_LOCK_SCREEN);

  // โหลดรูปรอไว้ตั้งแต่ตอนอยู่หน้าใส่รหัส
  useEffect(() => {
    MEMORIES.forEach((m) => {
      const img = new window.Image();
      img.src = m.image;
    });
  }, []);

  return (
    // ... โค้ดส่วน return เดิมทั้งหมด ...
}