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
import {
  AdventCalendarHero,
  type AdventItem,
  type AdventOrnament,
} from "@/components/ui/advent-calendar-hero";

// ==========================================
// ตั้งค่าข้อมูลเจ้าของวันเกิดตรงนี้
// ==========================================
const ENABLE_LOCK_SCREEN = true;
const PASSCODE = "1412";
const PASSCODE_HINT = "คำใบ้: วันเกิดของเธอ (DDMM)";

const BIRTHDAY_PERSON = "Wisakha";
const BIRTHDAY_DATE_LABEL = "14 DECEMBER 2026";
const BIRTH_DATE_ISO = "2006-12-14T00:00:00";
const GROUND_COLOR = "#FAF6F1";

// จำนวนกล่องที่เปิดได้ในต้นคริสต์มาส (ตั้ง 24 = เปิดได้ทุกกล่องทันทีในวันเกิด)
const UNLOCKED_BOX_COUNT = 24;

const MEMORIES: BirthdayMemory[] = [
  ...DEFAULT_MEMORIES,
];
// ==========================================

// รูปภาพและพื้นผิวสำหรับต้นคริสต์มาสกล่องสุ่ม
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

// เนื้อหาทั้ง 24 กล่อง (แก้ไขคำอวยพรหรือคูปองได้ตรงนี้)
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

const ITALIC_FONT = "data:font/woff2;base64,d09GMgABAAAAADWsABAAAAAAZowAADVMAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGjQbnQAchlwGYD9TVEFUQACBKBEICoGWdPZaC4F+AAE2AiQDg3gEIAWGDgcgDAcbYFQzUvV6SEQxHzLVmRjjhv749effHyHD3PAPz5/2v87JDVwik3JApxlImb5BmSfjUyy55/9zs2fOYdu9mEoZHAxGMRPDntWUarb3MUOCibuHbPX1MvN75xdxpO8KDFWwAAMDYgdLv3BfGZ6fW2+IoiCwse3/vyiWTWzEtr9oNjYYkZKj8hQVEPVOxOYSO88zKrgQPC84r+TKuEg9/3nY5p/7YGADJlFGNiZmflwqqyh/dS3LWGRw/89m2s5oDWezTiaSw1AztECVX7p0p7+zq6cZrdanPXgnMEhnkox7kJxkEBgkmQC6hCUZpaAcQCgagjJcFVjec1GlK9NSFa7SARZVk6JKn/uh8z0SSbuxK/2DxoWIQM4rIcjj0XGVV9sHc8zglUppDBDiql+LB4MfioJUd9paarWTWLTPxSzGsoIVoL75AJXMwq5Zl9hJJHWsoR6sOEcQM4nqwqkr9fj+8M+pHfz4sMFFBDBYkKy+n6t/PgRm+BcQZwLCpUHpVWjYd0H6MAznNfOnog/Uc9z11xH96ebocRahQVf1q6sL2CHwkRlGfvCykYjsadX/LBL8JTSsYfVbNvVye5faOB20Bt7kacgjkASY3N0IwYZjQP+2L1gEL8xDVhQNgaNTA96FpEDRt9XoaPji6h8a0z80rjH9uGnzG/1HIyk0pj716OPq04h+JwM63tbsH9WfEEj39NILz+wVCd/mvEN3bJafU4zVoindhp8NhkKIMRILRMrTEAGB6pL6GL1RNMxgMI1MMo1bEEMYPLQMxE4YISbgNgEUfRboT6PK0Nl/qa8y9OkuekfvYOnxjr6tz7OYv4WAEG9ThKI3mP4h/VlP4IYR/3cIpft69FKxPq5f5kResjwX0YMpcvXUdfRAmkaGzDqH9K2u8LfEeKUTfBaIGAxSoX69wfl7fZObvsk9/1avujcFCQh7rv7PI3qbzvqt/gzsn1Fe5c2O+iF5KgQDzcGGsOqVBSxZMFnVfhxjVmKfZQeJBGWGdmhQT+oPIjbYLRZDQpRx57j+TKGcjz6un6cVFNp8dTaj5aeMLzJyBxzMF4IesdBULtHDkoFZ5gBzVVLX3UcYN1GyCJJLCVHKKCef+O0+C6mkliImXbdypjKDGLOYQyXzWEINyxZbmsZKNjCdqzQwn9YFW2javxU3FhcWSO+EYtluyRmyMl+SZ+IhQIBywhRWdsysdusQIYhvl0VAkCzsLzKUdBX9hMjHSzbsNUaUApzIzH8EKl1rygUCzjxKMQOtLIwXqqFkbtwUUEAhOZI3E0s5eCPk4sXljREgb8iir7iYefztGCSYQiZPQ5i+hAz8gJlNwM+KsQXgYx6ayGulE6woFATk0lo523D6DjHNZe2gHbQ/tYP26/br9ov2i/bT9tP2o/aLjyA9F96yL9i77BWbsLNsrQ1Yxwyb/5tfmo+bd8xL5gnzkLnBtJgrJmVOm6Nmv0mYdfydb2KYhgcffgLh/mIppIpqaqhlMktYyjKWs4b1bGQTm0lQR5ItbGUb29nFHvZzkEMc4RjHOcFJTnGaM1wgRT3NtOJlo8ap0z9J6t9sUSd79APS+j/XaZQCrDpx1IlbnXjUiU+d+NVJSJ2EGY7gKM7COfrJ+gZT9JvUwebHLqG/UKc2kupiq7rZqb+yS/3s1/c4qH4MF/RHXJxVDyl1k9Y4hpT6NnrHMBwdaI/qf7pj+kv6/+NwWL0cVTvH1UvaSK+jGsTes84/+n6OaSzeVY3ToHF87Fhs3R79jH3q5ap+TIN+TLO6abFbsRc3OzXArqbkfnXQqv9v2LKLZvXTon5a1Y8lwfpt1W8wJHhJL3X6NUlj+Of457gN9IgiHtSO4qn4H5JqY6vGGe7CXbe0Bz+b1EZCfyCpP7NV/2S72mjWX2jRX9iWfkta/8NNQt0k1bGQej1hf9mA/4//jfu4XrDI+gmHP+m6adWfMKT1BwyNZKYuIxcXTTik9Vuu01CWuRf0D0rVTrnaiamdCWpnutqZqXZmq4NF6shhbvUyj2xnWu3fPRv+2qSqfvZe+DDelfvXxnhm9cqdMe5avX1njKbNK/fHOJlMrImxfeemJit2bt/MptXYkOyQWMwV6SEGh+yjgUwRDLG9u2N74JDd2BG/J0e6Dd/W0Mn6ay7ywOkrx05wR+rcmWPclKpvvEg6dc2JFA2vXD13ljvOHUy+u77x4hW2XkmdO8MmcywKnI8zEnYAOC/ncC4ujCNmi5LP/s4M8/tVvGdM2uw3vzerzJxuQA+D/JetxPWZL7RQcljApL0G+8sB4GS22Cxp8VOliO/BN913Yeo5zWF2k2QdK1jEHKZRS5wSlmOZzAYsk1hvrN9lWKpY17HKXyO0cVYmK2MpLuJMZm2vm8QaXS1LdFWs1lWyipUBW2EAvHLmEacHgB32X5ScMfWHLQckV1GUsqg0hbjXcIZLhPUxHOL0rx2gN2UOORLzkNPLsJHthYRskrJ6KMV2S3Oohh/eVX2KPNkfZshl1Qq9LGEmh5QogQQlMWjIhaM9XpFqQFWFY1eYfOSLvcfuVRub+wthjzlMjplT5A70ElYriKXrr9u5Ye83E+NTziK52zh3MhLTPNnUWvt1FqMOrEH8sZxXVOlqPnO2wQ3PuYZjKXPlyMCJ10gTtQ4TMTU6aDCXLnNt7JWDw2MF+7a5CDGBSmqYxkKWs5EE+zlHijSf+k59Q2NUUs0UZrCclWyijmOc5+IOtgf8C5mvL+sr+uo3QPuX9eWAg/HoskbKa9KnaeQ6WmmghavUMolwp5FqDXYDw6Pob1kFX6xRfj2+T3oIDaxIBgA85JlaAvhf0uAfM7tkcydWfeIQFA2svQSCOuhFuirDSGMB+h4OHtwcchH8gxXzguS2IJs+iAkAzfAkwusF6IN3Ym2M7Jea41Q7tUULKrOcnCXO9OyNTjwe9+3KdhLxYm/l9GWF5bGsrNmXPWy//t4QfeeyaaCvp8d8Tf9JP91/ZpBxvKTvu3b29DnAGhyvGww9gHEwZjNrGjx3rv88sPSbekb0pgH61eu3+2nzuYE39GZ9n57W0waznmb0Rj1tMDN6Iwvpfn1X/xm9Wd/Vf0Zv1rOgS2/WGw1nBvYzjKMFDvxr7swZw1uvP//MFefdV53nzhne5p5/5pVXbr5y5oxhaPj5ZwbZl+4MDg13Gc91vdGlP63Xv/fGu4a/dz1rGOl6xsAvRys36dImQItGZirTcE5IEnwcSpnoRAcg7GDKWt8ji6uLNkxIbZ2A8Vvttk7AGAPUAWh90ciUy3m7OxBJA2ayuAEl4mKgRAglrgKk2lxyMAUJ57fBn4OYAzOd7lmjm8EY64Q2lMirGXIdgq8NBCjR50i2ICUlEkIIlLYq1smM/feCohegzU1gjVO0YuJWRQkqzSaU2t930KGOEssu7y03A+kHkpbPM7AQpeVg0AYCkXAaeGY6VQDQYtbmCobi0LP0PPQGaRnbNjsAIYxvMHgqRsKJW0yx3ZaW6tvBAi0Hjea68aSzr1tYvElRmP0xHoP+6vT50d52c9IOq2QYPhIu3WLiGxtwRU2WjsWyNg4EwjBVzKHiz20PthSetzUGIpQYNl973UwXzdujcRKdLL2IKNijmIYPMd37jxy/84J/F2XKIAaoB6A4Ta613V6ixLXr0263odTcYTMN02T2vRrGnCtQV5zuFhtQSlmnk47JSfAcENLPj+ct8mqs1VoHqNPpANTSCfW2A7qCAokZ/542MDza3N4EKGudrt8UZaq0vXrh53govVXZghIZsWVoq3Gc/5AEzadDiO7DssdS3n4dcoVDgFb7+cjP6UuW4kb9p15Onn60XqKmym+7kwWMl3dvWZonhBCnUoZSnfYGkwClGTHPIh/wxn49iUIFh8TcCP45YDdp/HvwZCwYqtykfaUSQOsOpqyZQRtJyuzjr5+IXq+XmkIZThahdPuxKAeDQZmaiKk0/o+rm4hbM5Q5gFJdJywDlKbEPOvz/UXRmDz5Pz8IfvhychegJSpMWp2QjZxITDKjLE/jUNLNQ3vHzWzpSInHsy0EtS0CYhoIhxQDD+pMaEMrHAW6PvuU2NiJIbfGeGNOsobD5ERJOsfH+wCpOmEryuSdec67aJ3bWpazT/nNsnqYZiUjd3GjaCpuVEI2Tg6xSt5ugcbQ+hzb+Zn5DgDuVzkZrtrK4Xwm3ib+s4w5MBWgxPl9gMhxHB0djSMjgDarZl8CoCQNAguEh3LQOhoD69Y5Pj4ete/gZBxK1/8u5c5zfgzPAdu6Y/JDHIBmKTF/W2mWGRBhY42+QemvxHixGKemguge0or/HAlXbxI1LfSimrW5MFczN58rS4Sfci2iuL1nXZvRuTHFIpTKFtqr1i5/jxB4Eq6aVQeILQZ7Hhp//3QNuTxdpMXkxYdGt2fhwNwXv+fmtIIBctdVKOcJzUGpMZtu1X7nwqPwPEA12zDgF06gtNfu8aCYMYkxl54+Iw0o5Wi5lkQokJnP9wdFsWiE8FwB4zs1gGaZwNTkaOa55FJfuRI/p56vj/DfeU2puHCn01kNgZoTEcXPHJxH1yghX86B4BNA5lRxYoCKb02y9ABt728D1LqT3DX78h/+Wf08TZtc0Qm5hyayHYBpr0U7moPUf9AIlDYqG1DKUOISL504TCasmLv9VnqNkXmADuP0VqTcSpN1eeVpKDWu2yEXrKkAXfHP2L+LY/5MBCaYqtrNTKfgERMTSpx1xXYvm6cClvEya2+Skf1foE6oQ4m8OZA9LBcOnZBNg7UdsL6ERw6dqmufP8LoR/7F24Lt+WXvupUOpwvM88vxO8SpEUr0AbRrjTMVbq+qE4fpDUJvmBvFjN4Cto3F1h3jhIxkCJT23NEyYiMtz6otVSfEB0bjWzmdsExWwiVKzGs7t01qVidMUp+DBiUmLj1IzOfExI1qhWhUJ6Sg1DgX+eEr6cgj7nFCRi9FrlEKcnH5sN20WIMAoTTm3jSwzUV66SVid09F/KOycuMTLHWdlncBmuUWAKoN2wAfuTDNpxKK0of5jFqahHcH0kqeLMbDBUfmuu4O+FmqXNTmknNQ0oYWCLm+4AL6iUZzrhv/TVy7WvIQoLTnn5k7qmgCDqiVw+hOwJhiPPYm4Wo/P7P6gCq3t+ZsD9pPGSsUllvvGC3lg7WFBVZRXD+gVE3D5+P/2rEannGJOSFwT4mANFUqFKT5gJrkQx+lKY3MAb4LiB+E1/DSCbN/xo5OWvjnCHE/15QCzSJ9FztyLhLClKPw4YO3q1cGeqA02bFgBSbQ1yNl7O4GIbwJY3z/62BmTSpp9nHlwGnyysanbUSogN6xYqX96XnmIHBrCkULUI0XUnyFaFQFMhaf790SUPqEEudfmu30UCU26jpBTn670YglAVBNJ4Rygzn/hrigsGL0J0/QBuahnNIU72/9LXXs40qT/U7aaS117JyAahnuhsZLeLNAPtrQd4ljeyADpXZvtCT7zjMzhPAxVWUIcinYDB/QVOPRPzOwjDHujeb6gzE82eSxxk8tMVVV/3CQBgED2Heco39iF1IqyvRK5ULWkL34hKI/gNL0dIKPuhuEEv0ALdd5a92TDeU887b9vkdG6BjL2iRNe5FPYkyLCSqQX1hz5ndCCtWupvq0QYbEOCVjfD/Z6hI2UPFwj/x+gLLDsiWuXxzTCE8In6jOMupgOT/K9H7yEN+JLQJUpUQNSpUhRdMUKJVASPuZX7JsHOmEQgugUrUE0OJl8F1MVWMANW5QPlQDxtIxJSK3Fitl0+qEWZJ+nx2bzRBno4mV9m8vPMa9o/kz8L+akaz2INr3LBpVzO1vgE9XAWo5VMzt01d/McWWlUtx41kay4UzpDRZrIBnuN9kDO0ssNDfEOyGFo3Jg6wRbaag0c0IKcmDA6PYQ0z6dUoZp2Ars4CPz2B8rn85KU32LyJCCFFPuquRUdszhYxIJiPqM0TgwzJ+aBUiRBhlK8a0G3z2hkcx86YUYBQ8LIwFNEAVxbES0oFD4LXxvtJzF24MuK09dtHkenwrRGoa4B0CLoN1YB4zGs/QXGWywxbCw9I69FvGRnAYa2HwZBW9OxxUIokOXpcm3EOsWmO+jwZ13SlxdWIMXDH8FjOWFX+n4MtOnUijxHuWeE4nFHZnXdS3SusOJkMu/ChxCaDWbqEPs2lOUx41lXbthJD/l17exTeK7RVEjreYJhl6a0xX1meZKg+UT/5eq5a1sqaUSo5STVifDnX1GpjvxsA4P2GqbEtUqw5OcfQObzESfc/6HbNbSb7F2p+t640qWwkA/pt1O+TMCyc7UPoEZFxqt2/Gm05YmUtgTpZl43iA+ktdGkKGxCkqqaqLAG2Whpu29qhxyEoX5CL9re2OOYN+UIB2l3VCu320R/pg54hJ5QJ2LJ1xn1G1jre6mxpkq70D7JSXTviBwmGLP+PPjAzHfn807poYA+NWq7IjaNp6v3yMGq6lW5ZKLeIzF283sueZrwKEeaap8jsNUxKbDZr3iI3JPesl32yBWSueTsfkljjsHTOWoURFMWmKHhx8PtYPWSmODc6kdFuS697pwQNO3jl39OBN3uiW4M/fu3PXsOu//2T04Ae306ILxZnjVv3SG+1T3jl+jIE68jbt6moIC1N+HISyolF3tN7gWUfG6PkdZe3aHfP6HR6k01OL5zsN+j6xICdGE0Sd1YHlxBFo0jgcMt9qIUMYUByRlfpoLHXw9vkfWe9dYjRdfV50aOt1DeXa2D1+/dIT4x+LoJVwQ/w33+1XNnM1aftWDmXHvXsfXcL07954rwugPWM/Tbn3+HXOkU9A3/2PP9Zgjo2NfefgDQ8bpQP32L2tzEfO3aonlcGx1JmUmrzowlA9ce3p6MGbnODcFbtDMuDPUN8VKBRPtXb0kMFW3uEtqBwS6EALAjKKsaS6ot12jE/aYdS8Y3sP3vChTUzcGkKk9XHt4iJH55e0PUtv9Dx9nUPeEz4q0LfvzJl9IqwvevDqWUz/R2PJpOMUfW4dwPTvP3t2/wfO+qWjY0uFfEztMODKO7jxNzY58Z3EyO4mj0qsRge9/yMvBSccINT3cRA6NcaYrQLnoPuKspv99shIcaFrPS0q+POB6wc/OE54c9u7hGkqestR6YUoLXbf/vi0E7kpb+2mtMM20Hd6lpSfdLiwscxzHx3G9F8sQpW8MDY4s7Tv4HlJ9Ib+DY1qgl09r0X3xLwW3ROcm9JdGP2E3t5V3TzJ230RM8RE+1xr9xJ2ZZI5L2H6L257b5zgbrswT4j2D7jhALz7QfPwzuPk1aEdY2Nj/B02cd2NHiToNG/nB2JTviexGzKo7Vs//vhjztYBPLrhOrUHLqgj9G6UuEDfOtKPfEHf1ujBk9AH99MZ2TVARx18ImT5XVvo5EW785E85e3o0sHxf3SnXIo8GXkyve16G7CPMN+b04diDlIQ8Bz9+muLd3coKjaK38H+YULtRwGDbwFG9fP5CaTH/32bzGmXgW0Xq0utOk16dnXynVnRwby0JJU3V9NITuP4IlIQ7MEJNa4wMDDwtJFwkY9ObAQwH8W8U6hw64MpkiJN0jUtP3rP4ld1xFZmVrlKWpQh2HVAAT689B2jCZsFtUfYHnJQjkBdqvNXZvQmDpkrXWVGQRGXvZtnnw0hBeSmKogTC/0evanBiBN3z5vdaREN+XqbKt7QecXZ7onPF/0D7k/YhUuzZ3cUDWvz4zE+Mgw2TrCfuwIDC56u4H5pYD+7oIF9LT78ipVt32c4OjT5Jfoe2nJXQWFhLe2les2CX+dBfeBefuAI6sUz37mmb4MJn4YN7QcqYUgy/B0Te2ROlPkntZ7lzB5e+HQN+5/E9DQHS+NGjLD7iNkUb7WweoEKtgVAEPhQXCG6ZuHT4cSfsKgvCALABkubwIWLGaixjAzu+9Gb6rUboi1RPrVezNKZhhc+XRNY2q8+lAMkIgcoR3GF6JqFT4cTf8Kif/359DLRlFO7hJmwlPHOVXcbFPlDOP/nHbCQ8eYnDIBOZfhn6Bk5UGinrXElylSUIdxDCtS3dMqw5gqBHYyLqdPlekjS+Yu6G83CZd6BpprBNL/Ryj35y5qX0HeMJmwWhOckEAO9Zp9AY6y1ZnVoB8mDKQVZOeBRfkV5u/T/4cT/sGifA8MVOzAtKLbINDzwdAD/L05d7gBirhP0q3GFgQHpAP5fnLrVCXgiO2hFMa7AwMDT4dVPWNTnxIh4DsxKFFtkGgbHwwP4f3Hqfifgi6ygFcW4AgMDT4dVPWNTnx0j4jsxK1FskWkYKEebgBqEgBqsWcoz40fnE7KIQoYpZjCTwyuwMGUqL9FGs9A9RAVr15b/Mst/utGPXtGXiGZjPWkxcaaMtgqrjSX5kUCaxoD+isSvE5S/mMGLo/vh2oe8HViXug71BSzfPqoN9NA1OfFZxJx4jSCWQfvQHItv71jaz4ljqvudgC+yglYUow+sAa5Gdoh9Y4K9wdKbyHwWG7d1G2ADwklz1FSDLZ1dFfuqKlGRBX2d1frTiVWoL6XqBK09/TkWNbZVWWwsyaPI6Ul0eDySsCyl/MUMXjzLT60d5y7DO9Pb/QXlnpxTeahLMSPVqsFPjw9FyK+HIwgkN+9rieYXW/TsjHZxNCm4wv+KM7VpyrtvpJTUxsfllfyswu2FbBTb7l+fkczfcL3kHKqjM25GHA+OjXs8DiPLIvHvpEUwp0xEAcZo6YkaU7w1hzUfqGB7AASBD8UVerLXiRHz7KTFGLiKjFQXO8WPmMFv53V8G1f3+cDTAfa/GPUqK+CLnKBczXIFBlaS1y+BbAvemNoag7aiGw1lOLICg7Iqelr7vpLr+wmznIE8B8la8G/k02ZgzjWDDpOkDH32FVmecAUBKbZiayogP97Y850ULc3RER7FmVjv8UYEyyQt5SINlxdJohuY5AYcfFSEZaouETaOfH9HdymNSN8WGe9P3MneyF3CrYThaQJ+JJleyqS4cfB2EVCAT85Jc5LsZclzGcvss2xNKdKcJHtZ8lzGMvssW9Ojz028pY7ecNWA3tsxMLfDxB909IarFuo9HQvmgo8oqNQ2S6xzkcu0qXmZ5F8I/QNP50VeKFP3WwFP7ALlSfEbWC9nlIv6XBgux47h1tf4rN7yOfutHUD2Qp8jlnq1JkNTs29Q4gjMURoLDWlJc0o7Z4dfz19smM2WKbo5VOrbHFVA6NUH0iqEBlb6/LFFOTHk/0mUWjoFx2RLUKe2mKlSBxMtSae7sunk9TSaREy+88fPJ1t9FdXuTtF8Q0Gg3pdSoDbkJoaT5HtoLKlFIjTjZkTx3xmHSV8ijOOJvGMyTUpupRo8Kx8NJr4gZElfsWdUyc75mMeveOC0mbc1KTNTo5sVLhfZF40KDUX0PdQsRWp1Oj/+7qI/5hMmfOp+K+CLXKBcjSuUuMaKKb8kmTjIhAQ2DKehxmEyF1ft0DUB7813WbPivASpNJb704eqFHdqJpdtqP93Ptsi0iicblkBJBEty5ncwZsWO2MPYVEqXBBnJqC2KRFmr9tvcqamiZgm0dtihk2i5DuMCh8iVBigLTumT43jAAWaST0Ik8fmHvDFa4XZUdkxvigu8/focQIBeUgjbyJBTYw6x+jMtMaZ9TNTJCd6oF0BiPSdbQj4p+D9YFg5nFK2Un0oF8hkQdCvXjWxcwuYk3nSwzGi2EMkMu4Zimmf+46TyV6S7kitU2WkBunLp4NmKDc7dVj1Ezbgc2NEPCtmZQBbZBoOOR/EFMSbCDJXhSmzM8EBfPyIJeGVKLbvII7Eeob+mmDJXBSKio3ydqjJ91GfEcMUGTAt6LPCUU3yxFVA+jLxG6q3Q4s8U/s2MdkXmGrMAWPSw/++H8iTHU3p6kPByo04EusZ+iuWiFOEqCUdlnfOqxV+msiO8alZsRXotR/A9ZUpf7OpiVciCCQ3/7FUvYxktSq3OZ5wKIkPIggkd8pzmWou2ZpMeR3/ww9/BuryNvPr41yIwbogq076oYw/GUOWM0lNUyLfFgHF4DHmDw+hUGnxsKAizjXo6sguLfhQzvubEi1nkUvwxLf0WAWoDQ+gMTj02X0FWeQErSiuMDBgxt29yMrC0J6duvFtoDpvq6ArGJk+sy6hhpyrRnDVNSQXgAA9/5lEqkdz2ZtimjilhcMJNWMs3t/R0zNY5MaIqcMioAAb8ivK2zMHgRocTqXzk8zWNP66lHk83jZDqfKzk6dQNPVMMVvKyvo6nk7/nEIx8oAabLUzeElm66/2eETRjPvpxOm2iZlfM2h/wqsEqxAokFwg745HcQ2sEmubQ8VXKU3JKmarrtmVH0qSJHpHtjW9QUV8qqAoDLckCeJfTt7v7Jp/UuSsiE9IgsbxiH285yJRQrmyvB94JxGdMa1Zswznwob5Xa4VbqNYrbPbZUidstYeKlan0p4Otd35C2IdVuVyw4Q6mSj316N7F2z+rnFIdjDc36wMHiwiLADe/3iOdH09+3Wneh4z0S60JCs+9/JkmR6HS06p19R4AuUqndwgFxJTdQg0G8+K+27pXbAgWG3CJ0QRx/Gw/djQV8T0SoV3aBnU36sMni8irCavmQK9qS/V9GHtcfWcSnuPJ0XOoJ6Uy+mNKfW+vAqtjmxgtCtOExKNyuSgqAZuUguTQcWXrCB3m1cUVJPnT0fqtW5JGblBq6lnsrIElX8qXvp4cuH/MpmM2ZAWDuTVqHWcF2yBxOxKzhPnMYQg45eAOkCNS9i369UQ0bvv3M37OYtPnSb4VHXyxWYSVz03MUE1FYKHI6iC49MawMOJZ6azupnR+4+5id/zHlNpJY6kxkS7xplQDuPKh96ASlSnYY6CzzDhV5IRbGHwTX7nKxIk9iu606nl237KwTEHiaw9iGmGhcL8A5fu0aQpUoqq0qw6jyaVhlhLcoSL1bzHJjWP+opOPYXDXin9dfMKFSgOX3lv1Qpl8HwpYcGd13n15jWmkJUrkLswlstlnNmZeBw3+QkesT8cmYDE2imm60VIacW7RLgkNSe5U72cmAWOH878k0GL1GVMZ9B+o/4gZEJU7N94kuPJCAZmkWa3dIXlI/NwCZD1LzzJPjbyGBHzppjGwIVTmauyi4iBzu1DMyHKBdVMXAuxq2Ohh8U3Cf2lNcIDs7EQFfs3nuR4MoKBxX/JL4blS5RU6NNp/oROQlf2Er9QIq2hD3uRS+yQ0vLP30HmlCnVjMccykuEEcEh/2yDGS84lJcII4JDfgneOJW5KruIEOjaviIflyBkT+IRh94i4kvGIw39XuQSO6S0RE/mMEFx+Mp7q1Yog+dLCQuoD7Rt8TiYOI6H7deGnpN4/Yex2dcue6ZGtvmn/vvH0qTCmXCnbMES9TmwkvyiH1PTnxU7Hiv4OyZ+4gpEaojAvzkTiwVtwfpGHA7mPsEj9qtzPySx4N0VczZCq3qVlQeLCJvBonD3vlRRMI5ITpjEI44nI19BjIcFvbm74IBxEY78ZWZ72rtIPtwv6claHchQsX6Y2xGunt3Qs3ZIjqecMXQatzCq4mu4dcbVhjwzTyiKjUA/KOes68HhtMnjeMT+cGQCovy/7GLdEbA43L0vzdkaT4jiTuIRR5FByGE+rC0LpV5gl5r6Ml0mJlfhijAfKeO8V4LHcZOf4BH7wz0TEImx7P2CK0WINzCHCOlTfNpGZR/BBlL+o7Ur8riNhE6taDFCa1eGOA2EzmRJR2adBK5RVlmzy5R61OP1S+AaZZU1u0ypRz1ZYPYkojPqm7XLcC5cmN/lWOExitU6u12G1ClqbaFCdSo9fm3bnekQ831VDq8GH5bJQgf3jXa/8emr21/IgwZPhDjREgGCnH9Wz7icY3Jl1DCy5ASzvtoa6AKh0I4MRdDgjhAnWiOwQdneNWtke9s2/9GwLtNxBMpQ+yQ1Ywlhls8wyyTiqXV2u4xUp6q1h4rUKbSnQ21n/4RZH6hC3DAhLBXmgEXh7n0r8rEEEnsSjziejHwFM07kl+WubYd+UzpUzaphpBjuZ1QlL0nK3prI5FDhIA8ivkXEv3zzN5wfvGrn4ITZcsaKY+UCk1S8wcmRM+5282L2BBLwIxDxt7szqNynYvjjY5R3mBaeVGbN4qs5JsJafgKKkGophHmgN4KNorZ98+cQoKPJY3h3lk2lEF+OMp14h3i/qhosLeTUGAcN2SibI1mMQR+VcdbVJ+C4yU/wiH1yzwRRAkeYHhQhJI8ESksKaFuVS/DuaUPheDxRFDGJRxzjI1/B+F/m9avfmbVwoqoajIX/15NI3ydwKA5nPqNDE3Zml8h0ymAeTZjZWzdgSefkws/i8W9hsYIDq/BE+0whGb/6EBEaoq92lKdViatJlUrNfFjilOqd4gJSPhBkPs8SK2S9bzIUyZUFFS0lSw5qOvkYLP4tXHzKhk14ol3/Nxl/aBSCimQXHdSiKnu9qCVFdoRE2b9vQbLEpBRnwcVT88tzSAIG6UYCfjv/nnDutEZGXWp+rjaN2S3WSmkBmSkZiv89Kz4lteWe8ZOkuiTCnJh4JckjZjPeAL6s1CmxcV8lX8Yj9vGegzBbEOTPSk2InZGWe/kyHrE/KbwP88fympm3RHaaYx9QAH/8W7q6C9EkZByCAQXJQZedNLYuhLqVIzSTxD7lnhQhHyciTBIZBomyrDzPJ56jsdErOWH27771PJFd271Pf7Xcqzal2gsP4UOiptenkx6RaLuFKmZbSrelyeP4xav/dc+SWCQKgsUI+TY4XZQDJuOR5mYYeZ1Ibvu9JJrFp7ZliKnrsvfRKQeslDtj9bXKf7BwczMCbYNJrX+W/GDgU1eXSajL/PvolA1WKkj/JaANJK69n9N1dOc/mln/tObRlJrvfj842cRXm5TC/H+KyQF1gBqXsG/XqyGC98y5m/dzuk6eJvqUdZldZlItohm4MC9r8akm6lnR5R/uy5ON/GkH/17JR0b+gYTZCZY8cmDnQPjHxPs89qy02ZJKoufyufs5XecP4N3a2pVfN9PTGBN/9Csz/2DQIlMzpjNokSp0qAGXAFmf4BH7g70vYDE8xfSgbf79zmpibUgjMdMEvubrH/TMw+FgrppLXW34kMyCs2iboDLrfOGt14sD8oD+BaH32PPEXKzx8u37OYvPHMBZpCUSaQFNro8noNq5pu5H1Xlu6ywR1158YcePWuh6Jvrt4H8hUv21L5D6kaarWRNVF213sKcRh4O14zk9O6jMEjipSWzW4M5qWXz6QMJWf7qaW4+uNodsPKHEbrlezknX9cXjuMkJ+9HYcx8SqoHphyLEH9hBoKGoda5pH7Uu/MdXtd2xH1EAkcGAwMlDwI+P9INhxbC9rG9KRSWXBcAqdRefIilT64tPkhdHF8fnRYtHBIjDTdacH/9QWubgunEGrSVOAzJ/CcgDlhdKbxoc+OjVfcvii5eJdmttQ5J3PArRGfVNncap0WCSxtZO+pdDs+5Mx9VZbe/HWSvbHm4Nyko3FmxCmjbLWJCRwsHWnoVO8zVGpTAvppQckAes9OsjgQ+zcrpOSrDbsHbauDCvsdQVqXU5gJlT8cJ4aJ+xDc69WZa1sZDQ1jE7n+peOdBGIcijFrpkAUehSZKhITtPIHNhzEfKWyCzFgxwnkIUY/q0GMnKQBE+9d6qDlnmxjJC29UUZVYapERegCYOa01jCMrnqJn1j6kAFXzwOwcKfzv5Bc2QrVOFCdbVuNrBX/FuXU3/pVaajv3/ibaMQHqvMrxq+b/3O6s7tz5mh+TW6L+DTE3WqqxiEcdnfcFhHvm5U92KU++tqpTJW9Dph07zHmjb4hOiuNfxsP3aXEwDpMdlH7vs1viykwtjm8xGzz1r+rgfF2r8JJbfM2LRTMD0Ltmu1bpCqYXg7AAEgiCbkGU4hUqZHNwzEOgOne3jLs3o16nDeBTWEPDhKhwrnR7OuUwqNF3270RViw85IVmNzE1iAITBHkIjuK/5Xv4DC7DNw7G1bqnbtqRWTevRZ1D+d1g9LhAqCaLqBYU1XRlmf3FRyKzpLQ6/lo4ROtN0VYxec0BuZEscmdowvc/oOwcsce/FhefvPWMi0TimhEIxKj0CNFijR6MQqN0+W1GGP2kNxRrrjKVxahD26tt7j9KoWw4qmOu+UPglP5ln2ZQ+fZbF6OL7RIJ5XOrJ9O/pyA4GdWHFmRNvkrCiuVQW22DQBhlAkWDyquWJg69cTOSZi/QhPykjL4z2yRYgK41b+rnNZsssk6DF+MeN2OlHBNKcVd4JnoEj+lJArvzmNoLsYCSe3e9ckoAVzaVy9ZYqGViNm37oWtfF0a+Djx68vz68kt7SC/aSjnZZDHLCmtaI2k+/tOCkAZdBrUsvrLTMls2Fjcbk19g1ZkOVSfA0GZdiHF6l2TT0eSL5MEgYDcxrtlTWZi2Wrstzshn8HyXFULVYM5NC2QQZf49qmmTo7G6HXlYfCDYo07Pc+YUFpvWNCxdWLMwA56eLrZAFWj2Rqad4swq8Jdaa1G6cxVTIEeUaqUQWQ7nd2lPZU99VXvMH+B2sefliEuGW/EJPfMoSGLWm+BJzbI4xg/7QwAOrR8UmaB6XLzQaU5wSpv73ZDQxWxy0JW7LFErEZoP+ldilVog9nuQqmk6TTf5LJpV6XIYC5SH9DYuXX6aV1qjFToHMpVaK7D8/ElkVIqHZqgiRgRWb5c4vDBnfre/tK1ugzw+4G9FZVZ4FkrdznGwG/0dJMVQt1vxHoRwiGqdCpZMMnd3t0MvqA8EGJdg0assub3Tw3rS+UVzXkJ5m8VfUO3lvWl8vqmtIx/BsqKFdsZqy3m2mGkk8O5rZrlhNWe82U42gc/TiaP2O1rsmcibncYnELjsCukclNuppRVJKVUlpc2Fr4S+XQ3FBHFf0jM2Yv2LdY72Y9Z+Fl8Ixx9rjzvspL809VTvXV/ZJmrSMyBU8loW8L5WBHKOzhMfPvLKQaThRA5Uvs3i0xXSwZDTdpdSKZB53Rq6oprKYnWJO0mhzCjNaWGlKA5H2HwOPVxFh6ChMdl4rquLrSrQps1CLzsk5NhQz9fL0mNqDZRfs6aKAWiCXME2kIQEDoYLK/lltcjT17D3aSbzvBScm6vxoycbcijlA9ODoSb9JS0fxRtz7JfihMqHW73Cn6+UtwYI2jVlaHfsTC49X8SD4GIwHDzSeHLrapVMWkWplnEwbJeHVzlDC4oXl5pnOWAVLDc6Msn9/jU5UaxHoA5jSO1Y3nygKGbJa0lexN2WLrr+k8W5LHYycuGympomJGOlmH821lep15edyRBkBmzdF2hQsaNNaAsHCcqfobc/y6uYuI4j8SGmDLPBmvyEhmnm7qa9xef4WpKzFmN6NpVInRLNS23K6ZnWWNwSKN4MH4L9mjla4TpIousySeFJOG7zYbLueedcqBGtGfbn5RR7RiHt5dUunIZNlII7Q8SYuAh+FKI6xtMMkQSDD05S2mr0rX6Gaguddl1kYwfgQXzUvkfjS6qe5tlKyPPkBNt8UtDrTZM2BgnYt8D1PM6VqBWzXSz9brkdTk/hs10s/u4LdVYy3MuVGMrurGG9jyg3A9KxSb/P+Nrdm0ERHmfgsIHjOechgbDeqTKI23Pg4ltAfH5M8LZQdQx2TMppb+/+0KWPaHrUSKPAWEtk68ulcvxRInnMnqcQjn3GCExamgHuyTNiAvEhYnQNb+dsTKTtatv06ddqRqOjXmU10Or6VSO569WjiqzHQ9ZysFs/rse47E/LLPaduyrJZs4sw5vH9Ew9MGml8yGy/D/TJvgH+0/JDq/U1Hv6e+VU+ltB3AvzWGNURsh/Tf6hrbvX1/BnafaPyXTuyS5sjx2WFj/HWbfrrop+h28v7UntHZ2VYcJhHVExyXWtCyqixiRHtJVWNWU3h2HM58Fh8TfcoVUluYVJ+WPkv1TMy/bx6TbWR5bnW4tLcvNJlc29872X8zNvzC0+vDxJr5U0G4yX4nBoVPj9As+VPTbr5ZGJBcER0iN6sPfTlV32G4I7mwERjtdAHuVRGf6Z8JqsySrPObNRc0ur/e+PNLYZASYUBsTfiC5MSw9uKrfUZjaGp+Y9b0koaIsbkBc9U6Tbtv6DWz/D0utzWcfVgnG9oTGRccm1rAsJuBB0xmd7NTyiImKw6fFjpvUjhmiprrnPVH4o2TZi06F5JvOvk/kneOr+3NNril/rm1kYj6kbwBb3PNwNBDceLzGHBP3aFj1Xf9Nzc6Fcc+m6A7r2J79waIvtG7rLCPN5o9Jrko53u6D9+4hDk/iqz9qjad0Sxr3YQ6zJSq+wWc1VfemHQ1l8VvtO81D9+rNE+jZH/arr0P3q/+YNxzZ0Ohf/0jlWRE1OWpz7tXTX6JX8ya6+qfUcU+2kGkfBQuULM3xj9jbssRuP3oVqne9ni4R9bqn07zPSkrIztxckxJp08WFv4xhct8NqhVi3x1cnKd+iDl7sFRMQV1uTc3vf2X6awN2/v9VeZtUfVvg1NvporKAqwKwvsuPuV+s0FWR45GU5JGZe8vL2hnlKqPLXdV3lq+2zlqe2+ylPbu1elV6TnBNk+Ksj8NLgoItJUYLPoy9wDY45/qOuSBwUEGY0/Gvy2+K8bUaKOjclT+4SFmez/jvUviU4KtRbE1fiFRx//wa0yPTggyGTYalAf9l83okSDwP3rj50O1AXoQ3Naq6p0xXk+pZpS3bbt7ud0wRsi1N0HD7urKkxefhf81Dda/KZ5hqz0igy7mhcv+6hMV60v1/Q3n7ulNSlMpmdfShtZr9VpTAEhoXcC8yNVUzd5JjgH+bimu3p1vf3yo6CamOzsmnHhJWlD1eWxEZao4EDrd4deiqpKiItqayqeH97QujSh7ClLdmZ3T1mhsrbNHL291RiTkR8TElyvx8JPTCeD9FfUJhGkvQKEwB2AHFNoK8ULGYIBEYJwADLMSwZCEAlAjinkhetChloAcnRzr8MKOXq412GFHJO412GFHJO512GFHGO412GFHGO512GFHOO412GFHOO512GFHBO412GFHBPvPVOQhi1LbmuIlZ0BP8curN5ybUSD+BtGvknl4jHPYAtZJJutdeab9LJEBxnfFOFiLzPfp+GUvdzzaXaQsvgkPyYPyuaf+R3ypmzewR+RgbL5V36PFFTKj/g+FdEXGMLvUR6l8WW+T3X0BZ/hjRRO2UjFT/iDLCBAKkq8fzAtk2yKrDtOEsn5TbODxvoZSQfnbPzSsY4V0hHSVavaMQGIhKXJL3SNY92Tr6UjJOfxAH7SnS8SkCXm8XtiJQ+IdxEnTvMx0c19Ipv7xHbESIbwAI3kAUkMTGItQsQPPCBquE90cp9kKvdLvPkbcQEJwsYDEiMfEO/zgEjmS+JF2MSnqBGLYZO8gSaxhfvFV+gQ6/mw8INMyPgG/QiFiIAz/QhnKuXjtIVfFYF8m5JhpGQYxXRoSc8zSM8zhIJvkwHO9AmcJenQiwoY6C48RQJ/LVygoB+gp9V8lZpgFvnQCU/oxUdwFjoeoBP8Ef3FB8QUPi2ZxMcl8/m4sPKAaOBB6QrYJGU8KJ3Gx6Vr+LhkDB+XzuTjkhE8KArhKanhQVEKA3UhTgi+SNf5U+HC22gXfyL08KfLiBURkAkF3xGViCM7SkUSXxMRECKI7wgXfiwsCBdaDBcRkIki6OhVZhIgauOTVM4/UwfvoEz+lWz8iCwYQj18mWx8hl7FWBIYT22opnKEUwcyKBORZEMPWTCZetBKNtRRG6qpHOEEZnLiO6SGO/2LBnJDKj1AMrZgMxyAyISQ5CEQwCIQNmXn42fIsXFhfACQZeY2V6x+HEDqDFAQde3vQIihhB0E3ChkBwkq0LeDFFl4dYch0GLpDjKkoWJ7DyRBTWldAckNIgifQh6rbMWvxEiMgB3TMA7NWyXt6EYPpl73OxUTkYHYvXhTMByTYcdETN0yxZzmwAM3FjGYgMnoRiyqUYwK1GAshmIWRmEo7JgMC+yYgomfREfTKSrDVOh3LOwYjqZ9Nhnfmz0B42FGPGKQgDgk7sUyw8HN0eb9AAyXn0wUowGlyOQu6Hko8lOyEBMwEbM0R7TKzBzp45EK88r2YCTM+JLVYDImYDRGYvj/7fmYZiHQvmnKthxmLWnKvr0b9m+LpmHYif9wTMA4xGI4th7TMAUjt6RurceOpX5I0WXDEQUzZuDzmlGHkf+3T8Z0Se1mFFsO+DJVbbNxMo1cwL4pYNssWSNS4ZdXXQoN6u+Jl30uXQcA";
const DIGIT_FONT = "data:font/woff2;base64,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";

const TREE_FONT_STYLE = `
@font-face{font-family:"ACAL Serif";font-style:italic;font-weight:500;font-display:swap;src:url(${ITALIC_FONT}) format("woff2")}
@font-face{font-family:"ACAL Serif";font-style:normal;font-weight:600;font-display:swap;src:url(${DIGIT_FONT}) format("woff2")}
.acal-birthday [data-acal-serif]{font-family:"ACAL Serif",Georgia,"Times New Roman",serif}
`;

export default function HappyBirthdayPage() {
  const [unlocked, setUnlocked] = useState(!ENABLE_LOCK_SCREEN);
  const [openBox, setOpenBox] = useState<number | null>(null);

  // โหลดรูปรอไว้ตั้งแต่ตอนอยู่หน้าใส่รหัส
  useEffect(() => {
    MEMORIES.forEach((m) => {
      const img = new window.Image();
      img.src = m.image;
    });
    [BACKDROP, STAR].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  return (
    <main
      className="min-h-dvh w-full font-sans text-[#1C1917] selection:bg-rose-200"
      style={{ background: GROUND_COLOR }}
    >
      <style>{TREE_FONT_STYLE}</style>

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
                  รวมความทรงจำ คำอวยพร และกล่องสุ่มของขวัญไว้ให้ในนี้แล้ว
                  เลื่อนขึ้นเพื่อเริ่มต้นได้เลยนะ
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

            {/* 3. ต้นคริสต์มาส 24 กล่องสุ่มคำอวยพร & คูปองตามใจ */}
            <div className="acal-birthday w-full">
              <AdventCalendarHero
                items={BIRTHDAY_BOXES}
                today={UNLOCKED_BOX_COUNT}
                ornaments={ORNAMENTS}
                backdrop={BACKDROP}
                star={STAR}
                openDay={openBox}
                onOpenChange={setOpenBox}
                onItemAction={() => {
                  navigator.vibrate?.(20);
                  setOpenBox(null);
                }}
                lockedLabel={(daysLeft) => `เปิดได้ในอีก ${daysLeft} วัน`}
                eyebrow="24 Birthday Surprises"
                title={
                  <>
                    24 กล่องสุ่ม
                    <br />
                    คำอวยพร & คูปองลับ
                  </>
                }
                description="แตะเปิดกล่องตัวเลข 1–24 บนต้นไม้เพื่อสุ่มรับคำอวยพรและความทรงจำพิเศษสำหรับวันเกิดปีนี้"
                note="แตะที่กล่องใดก็ได้เพื่อเปิดของขวัญด้านใน"
              />
            </div>

            {/* 4. โซนเป่าเทียน + การ์ดสรุป IG Story */}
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
// หน้า Lock Screen ใส่รหัส 4 หลักก่อนเปิดกล่องของขวัญ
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
// โซนเป่าเทียน (กดค้าง 2 วิ หรือ เป่าไมค์) + พลุกระดาษ + การ์ด IG Story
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
  const [holdProgress, setHoldProgress] = useState(0);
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
      audioCleanupRef.current?.();
    };
  }, []);

  const resetCandle = () => {
    setCandleBlown(false);
    setHoldProgress(0);
    setStoryCleanMode(false);
  };

  const flameScale = Math.max(0.2, 1 - holdProgress / 120);
  const flameTilt = (holdProgress / 100) * 38;

  return (
    <footer className="relative mx-auto flex min-h-[100svh] max-w-md flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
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
// การ์ดสรุปสไตล์ตั๋ว คำนวณอายุเรียลไทม์ (สัดส่วน IG Story)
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
// พลุกระดาษ (Confetti)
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