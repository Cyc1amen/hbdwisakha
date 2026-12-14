"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Cake,
  Camera,
  ChevronDown,
  Delete,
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
import {
  AdventCalendarHero,
  type AdventItem,
  type AdventOrnament,
} from "@/components/ui/advent-calendar-hero";
import { BirthdayCake } from "@/components/ui/birthday-cake";

// ==========================================
// ตั้งค่าข้อมูลเจ้าของวันเกิดตรงนี้
// ==========================================
const ENABLE_LOCK_SCREEN = true; // เปลี่ยนเป็น false หากไม่ต้องการหน้าใส่รหัส
const PASSCODE = "1412"; // รหัส 4 หลัก (เช่น วันเกิด DDMM)
const PASSCODE_HINT = "คำใบ้: วันเกิดของเธอ (DDMM)";

const BIRTHDAY_PERSON = "Wisakha";
const BIRTHDAY_DATE_LABEL = "14 DECEMBER 2026";
const BIRTH_DATE_ISO = "2006-12-14T00:00:00";
const GROUND_COLOR = "#FAF6F1";

// จำนวนกล่องที่เปิดได้ในต้นคริสต์มาส (ตั้ง 24 = เปิดได้ทุกกล่องทันทีในวันเกิด)
const UNLOCKED_BOX_COUNT = 24;

const MEMORIES: BirthdayMemory[] = [
  ...DEFAULT_MEMORIES,
  // ใส่รูปจริงใน public/images/ แล้วเปลี่ยน image เป็น "/images/pic1.jpg"
];
// ==========================================

const DOOR_PAPERS = [
  {
    door: "https://cdn.21st.dev/assets/mirror/c8/c8b761c821d91e1a8f04882fe99872a166e76e525a1c3ba15830383701803ef3.webp",
    paper: "rgb(183 137 94)",
    ink: "dark" as const,
  },
  {
    door: "https://cdn.21st.dev/assets/mirror/1c/1c52255d5bc7fafb6fd5b7b8d13b81a10b3fd75d10c604849661cbd0e0132ea6.webp",
    paper: "rgb(31 30 31)",
    ink: "gold" as const,
  },
  {
    door: "https://cdn.21st.dev/assets/mirror/80/805682ba27cbf105f42295bdfb009f2b908e43ed1187990b10f1c48aff9f438e.webp",
    paper: "rgb(230 216 200)",
    ink: "dark" as const,
  },
  {
    door: "https://cdn.21st.dev/assets/mirror/a3/a3105c56fa5daebf356ddd9a2780d84a26f7289f870c1fab07f734cda13353ad.webp",
    paper: "rgb(18 46 31)",
    ink: "gold" as const,
  },
  {
    door: "https://cdn.21st.dev/assets/mirror/a6/a6a65082368cc518b4b684c7c38723ef4fc018f6f0587137dad31ea7bb2858f4.webp",
    paper: "rgb(121 8 23)",
    ink: "cream" as const,
  },
  {
    door: "https://cdn.21st.dev/assets/mirror/23/23e5042cc62741101caf033ec92e34f2bf76bbc864bde81cdad9542c6df6f824.webp",
    paper: "rgb(85 18 32)",
    ink: "gold" as const,
  },
];

const INSIDE_PHOTOS = [
  "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1518554372478-7ab26b40390d?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1527481138388-31827a7c94d5?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1520716963369-9b24de965de4?auto=format&fit=crop&w=600&q=75",
];

const RAW_SURPRISES: Array<{
  tag: string;
  name: string;
  highlight: string;
  description: string;
}> = [
  { tag: "Birthday Wish #01", name: "รอยยิ้มที่สดใส", highlight: "ขอให้ยิ้มได้กว้างแบบนี้ทุกวัน", description: "ไม่ว่าปีนี้จะเจอเรื่องอะไร ขอให้มีเหตุผลให้ยิ้มได้ในทุกวันนะ" },
  { tag: "Special Voucher", name: "คูปองชาบู / ปิ้งย่าง", highlight: "ใช้สิทธิ์ได้ 1 ครั้ง (เจ้ามือจ่ายเอง)", description: "เลือกวันและร้านที่อยากกินได้เลย พร้อมพาไปจัดเต็ม!" },
  { tag: "Birthday Wish #02", name: "สุขภาพแข็งแรง", highlight: "ไม่เจ็บ ไม่ป่วย ไม่ปวดหลัง", description: "ขอให้พักผ่อนเพียงพอ มีแรงทำทุกอย่างที่อยากทำตลอดทั้งปี" },
  { tag: "Special Voucher", name: "คูปองชานม / ของหวาน", highlight: "ฟรี 1 แก้ว ทันทีที่ทวง", description: "วันไหนเหนื่อยๆ แค่ทักมา คูปองนี้แลกของหวานส่งตรงถึงที่" },
  { tag: "Birthday Wish #03", name: "สมหวังทุกเป้าหมาย", highlight: "ตั้งใจอะไรไว้ขอให้สำเร็จ", description: "ขอให้ทุกความพยายามของเธอออกดอกออกผลอย่างสวยงามในปีนี้" },
  { tag: "Memory Note", name: "ขอบคุณที่อยู่ด้วยกัน", highlight: "ดีใจที่ได้รู้จักและเติบโตมาด้วยกัน", description: "ทุกช่วงเวลาที่ได้คุยและหัวเราะด้วยกันเป็นความทรงจำที่ดีมากเสมอ" },
  { tag: "Special Voucher", name: "คูปองตามใจ 1 วันเต็ม", highlight: "ห้ามบ่น ห้ามขัดใจ 24 ชั่วโมง", description: "อยากไปไหน อยากกินอะไร หรืออยากทำอะไร วันนั้นเธอเป็นคนตัดสินใจทั้งหมด" },
  { tag: "Birthday Wish #04", name: "เจอแต่คนใจดี", highlight: "รายล้อมด้วยพลังงานบวก", description: "ขอให้คนรอบตัวใจดีกับเธอ เหมือนที่เธอคอยใส่ใจคนอื่นเสมอ" },
  { tag: "Birthday Wish #05", name: "การเงินคล่องตัว", highlight: "เฮงๆ ปังๆ ตลอดปี", description: "ขอให้มีเงินเก็บเยอะๆ อยากได้อะไรก็ซื้อได้แบบไม่ต้องคิดนาน" },
  { tag: "Special Voucher", name: "คูปองดูหนัง 1 เรื่อง", highlight: "พร้อมป๊อปคอร์นชุดใหญ่", description: "เลือกเรื่องที่อยากดูและรอบที่สะดวกได้เลย" },
  { tag: "Birthday Wish #06", name: "หลับฝันดีทุกคืน", highlight: "ทิ้งความกังวลไว้ข้างเตียง", description: "ขอให้ทุกคืนเป็นการพักผ่อนที่สบายใจ ตื่นมาพร้อมความสดชื่น" },
  { tag: "Birthday Wish #07", name: "ความกล้าในก้าวใหม่", highlight: "ลุยในสิ่งที่ชอบได้อย่างมั่นใจ", description: "ไม่ว่าจะตัดสินใจทำอะไร ขอให้รู้ว่ามีคนคอยเชียร์อยู่ตรงนี้เสมอ" },
  { tag: "Special Voucher", name: "คูปองมื้อเย็นสุดพิเศษ", highlight: "ดินเนอร์ร้านโปรด 1 มื้อ", description: "เลือกร้านบรรยากาศดีๆ แล้วไปฉลองด้วยกันนะ" },
  { tag: "Birthday Wish #08", name: "โชคดีแบบไม่ทันตั้งตัว", highlight: "เรื่องดีๆ วิ่งเข้ามาหา", description: "ขอให้เจอเรื่องเซอร์ไพรส์ที่ทำให้ใจฟูบ่อยๆ ตลอดทั้งปี" },
  { tag: "Memory Note", name: "ความภูมิใจเล็กๆ", highlight: "เธอเก่งขึ้นทุกปีจริงๆ", description: "ย้อนกลับไปดูเมื่อปีก่อน เธอผ่านอะไรมาได้เยอะมาก เก่งที่สุดแล้ว" },
  { tag: "Special Voucher", name: "คูปองนวดไหล่ / พักผ่อน", highlight: "บริการนวดแก้เมื่อย 15 นาที", description: "ใช้ได้ทุกเวลาที่รู้สึกเมื่อยล้าจากการเรียนหรือทำงาน" },
  { tag: "Birthday Wish #09", name: "เดินทางปลอดภัย", highlight: "ไปที่ไหนก็ราบรื่น", description: "ขอให้ทุกการเดินทางเต็มไปด้วยความสนุกและปลอดภัยเสมอ" },
  { tag: "Birthday Wish #10", name: "เป็นตัวของตัวเอง", highlight: "น่ารักในแบบที่เป็นอยู่แล้ว", description: "ไม่ต้องพยายามเหมือนใคร แค่เป็น Wisakha แบบนี้ก็ดีที่สุดแล้ว" },
  { tag: "Special Voucher", name: "คูปองถ่ายรูปให้ 100 รูป", highlight: "ถ่ายจนกว่าจะได้รูปที่ถูกใจ", description: "รับหน้าที่ตากล้องส่วนตัวให้ 1 วันเต็ม เอาไว้ลงไอจีได้ทั้งเดือน" },
  { tag: "Birthday Wish #11", name: "ใจเบาในวันที่เหนื่อย", highlight: "พักได้เสมอเมื่อไม่ไหว", description: "วันไหนที่โลกใจร้าย อย่าลืมแวะมาพักและเล่าให้ฟังได้ตลอดนะ" },
  { tag: "Birthday Wish #12", name: "ความรักที่อบอุ่น", highlight: "ถูกรักและโอบกอดอย่างดี", description: "ขอให้ได้รับความรักและความอบอุ่นกลับไปมากกว่าที่เธอมอบให้คนอื่น" },
  { tag: "Special Voucher", name: "คูปองอาหารเช้าถึงที่", highlight: "เสิร์ฟเมนูโปรดตอนเช้า", description: "วันไหนขี้เกียจตื่นมาหาอะไรกิน ใช้คูปองนี้เรียกใช้ได้เลย" },
  { tag: "Birthday Wish #13", name: "ปีที่ดีที่สุด", highlight: "บทใหม่ที่สวยงามกว่าเดิม", description: "ขอให้อายุใหม่นี้เป็นจุดเริ่มต้นของเรื่องราวที่เธอจะจดจำไปอีกนาน" },
  { tag: "Grand Birthday Box", name: "สุขสันต์วันเกิดนะ Wisakha!", highlight: "กล่องสุดท้ายบนยอดต้นไม้ ✨", description: "ขอให้ทุกคำอวยพรในทั้ง 24 กล่องนี้เป็นจริงทั้งหมด มีความสุขมากๆ ในวันเกิดปีนี้นะ!" },
];

const BIRTHDAY_BOXES: AdventItem[] = RAW_SURPRISES.map((item, idx) => {
  const style = DOOR_PAPERS[idx % DOOR_PAPERS.length];
  return {
    door: style.door,
    inside: INSIDE_PHOTOS[idx % INSIDE_PHOTOS.length],
    paper: style.paper,
    ink: style.ink,
    brand: item.tag,
    name: item.name,
    offer: item.highlight,
    description: item.description,
    actionLabel: "เก็บคำอวยพรนี้ไว้ ❤️",
  };
});

const ORNAMENTS: AdventOrnament[] = [
  { src: "https://cdn.21st.dev/assets/mirror/80/80aaf44d567246dd35f026cf0dc1c2c8c7741b874d1f8785ad15b48a814de173.webp", x: 50, y: 300, width: 430, rotate: -59 },
  { src: "https://cdn.21st.dev/assets/mirror/80/80aaf44d567246dd35f026cf0dc1c2c8c7741b874d1f8785ad15b48a814de173.webp", x: 628, y: 322, width: 470, rotate: 56 },
  { src: "https://cdn.21st.dev/assets/mirror/be/be426248ebd2d18cb36b3250ded3c565dab95de5e70fd5d2410b94e05559671d.webp", x: 52, y: 724, width: 230, rotate: -8 },
  { src: "https://cdn.21st.dev/assets/mirror/74/74291ae2bd4cd56ea84798a945a0ec08d719cb9250dfb403c5cf79aefd846bcd.webp", x: 606, y: 716, width: 214, rotate: 172 },
  { src: "https://cdn.21st.dev/assets/mirror/ec/ecdce10d1649992c9d5c3d459e7589dfb804bdca03d131ede11b2a8c13e1f702.webp", x: 112, y: 734, width: 64, rotate: -30, front: true },
  { src: "https://cdn.21st.dev/assets/mirror/5b/5bf45fb6e2f69abdc873a4785a3ccb739c1e3acdf98b8f9315361879d9a0f3ab.webp", x: 548, y: 724, width: 88, rotate: 14, front: true },
  { src: "https://cdn.21st.dev/assets/mirror/68/68d110952e4397da5f515f4e719da3741e0c856efa83b0423fa94c585d3267ec.webp", x: 624, y: 742, width: 54, rotate: 20, front: true },
];

const BACKDROP = "https://cdn.21st.dev/assets/mirror/54/54e6e68eb335ff94eb23c89d4a0b340d0072c5b6fef6cc63d4d9a640a09f569b.webp";
const STAR = "https://cdn.21st.dev/assets/mirror/6e/6e95a141d3d2d80e1c049b7008cc8727cd1e7a3a7a1949359cd0be1c8ca1bfeb.webp";

export default function HappyBirthdayPage() {
  const [unlocked, setUnlocked] = useState(!ENABLE_LOCK_SCREEN);

  // โหลดรูปทั้งหมดเข้า Cache ล่วงหน้าตั้งแต่หน้าใส่รหัส
  useEffect(() => {
    const urls = [
      ...MEMORIES.map((m) => m.image),
      ...INSIDE_PHOTOS,
      ...DOOR_PAPERS.map((d) => d.door),
      BACKDROP,
      STAR,
    ];
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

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
            transition={{ duration: 0.45 }}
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
                  รวมกล่องสุ่มคำอวยพร คูปองพิเศษ และความทรงจำเล็กๆ ไว้ให้ในนี้แล้ว
                  เลื่อนขึ้นเพื่อเปิดดูทีละส่วนได้เลยนะ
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

            {/* 2. ต้นคริสต์มาสกล่องสุ่มคำอวยพร & คูปอง 24 กล่อง */}
            <AdventCalendarHero
              items={BIRTHDAY_BOXES}
              ornaments={ORNAMENTS}
              backdrop={BACKDROP}
              star={STAR}
              unlockedCount={UNLOCKED_BOX_COUNT}
              italicFont=""
            />

            {/* 3. การ์ดความทรงจำซ้อน 3D */}
            <BirthdayDeck memories={MEMORIES} ground={GROUND_COLOR} />

            {/* 4. โซนเค้กเป่าเทียน + การ์ดสรุป IG Story */}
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
// 2. โซนเค้กเป่าเทียน (กดค้าง 1.8 วิ หรือ เป่าไมค์) + พลุกระดาษ + การ์ด IG Story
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
  const [showStoryCard, setShowStoryCard] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [storyCleanMode, setStoryCleanMode] = useState(false);

  const holdIntervalRef = useRef<number | null>(null);
  const audioCleanupRef = useRef<(() => void) | null>(null);
  const revealTimeoutRef = useRef<number | null>(null);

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

    // โชว์ควันเทียนและพลุเหนือเค้ก 1.3 วินาที แล้วค่อยเปิดการ์ด IG Story
    revealTimeoutRef.current = window.setTimeout(() => {
      setShowStoryCard(true);
    }, 1300);
  };

  const startHold = () => {
    if (candleBlown) return;
    const startTime = Date.now();
    const duration = 1800;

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
      if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
      audioCleanupRef.current?.();
    };
  }, []);

  const resetCandle = () => {
    if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
    setCandleBlown(false);
    setShowStoryCard(false);
    setHoldProgress(0);
    setStoryCleanMode(false);
  };

  return (
    <footer className="relative mx-auto flex min-h-[100svh] max-w-md flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {candleBlown && <ConfettiBurst />}

      {!showStoryCard ? (
        <>
          {/* เค้กวันเกิด 2 ชั้นพร้อมเทียน */}
          <div className="mb-4">
            <BirthdayCake progress={holdProgress} blown={candleBlown} />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-stone-900">
            {candleBlown ? "เย้! สุขสันต์วันเกิดนะ" : "หลับตาแล้วอธิษฐาน"}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
            {candleBlown
              ? "ขอให้คำอธิษฐานในปีนี้เป็นจริงทุกข้อเลย..."
              : "คิดคำอธิษฐานเสร็จแล้ว กดปุ่มด้านล่างค้างไว้จนเทียนดับได้เลย"}
          </p>

          {!candleBlown && (
            <>
              <button
                type="button"
                onPointerDown={startHold}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onPointerCancel={cancelHold}
                className="relative mt-7 w-full max-w-[240px] select-none touch-none overflow-hidden rounded-full bg-stone-900 px-7 py-4 text-sm font-semibold text-white shadow-lg active:scale-95"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 bg-rose-600 transition-all duration-75"
                  style={{ width: `${holdProgress}%` }}
                />
                <span className="relative z-10">
                  {holdProgress > 0
                    ? "กำลังเป่า... กดค้างไว้!"
                    : "กดค้างเพื่อเป่าเทียน"}
                </span>
              </button>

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

              {micError && (
                <p className="mt-2 text-xs text-rose-600">{micError}</p>
              )}
            </>
          )}
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex w-full flex-col items-center"
        >
          <StorySummaryCard
            personName={personName}
            dateLabel={dateLabel}
            birthDateIso={birthDateIso}
            coverImage={coverImage}
          />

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

      <div className="my-4 border-t border-dashed border-stone-200" />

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
// 4. พลุกระดาษ (Confetti)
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
}