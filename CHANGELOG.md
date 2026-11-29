# CHANGELOG

โปรเจกต์: **Weraphat Editorial Portfolio** (`weraphat-editorial-portfolio`)

การเปลี่ยนแปลงนี้ครอบคลุมเฉพาะประเด็นที่ถูกมอบหมายให้ปรับปรุงเท่านั้น
โดยยึดหลัก **"ไม่ redesign, คงสไตล์ Editorial เดิม และคงเลย์เอาต์/แอนิเมชันทั้งหมดที่ไม่ได้เกี่ยวข้องโดยตรงกับประเด็นที่ระบุ"**

---

## สรุปประเด็นที่ดำเนินการ (Implemented Issues)

| ID | ประเด็น | Severity | สถานะ |
|----|---------|----------|-------|
| A11Y-01 | เนื้อหาถูกซ่อนด้วย `.reveal { opacity: 0 }` ไม่มี fallback เมื่อ JS ไม่ทำงาน | Critical | ✅ แก้ไขแล้ว |
| A11Y-02 | เมนู Full-screen ไม่มี Focus Trap / จัดการ Focus / inert | Critical | ✅ แก้ไขแล้ว |
| A11Y-03 | ค่าความเปรียบต่างสี (Color Contrast) ไม่ผ่าน WCAG AA | High | ✅ แก้ไขแล้ว |
| UI-01 | โลโก้/ปุ่มเมนูจมหายหรือขัดแย้งกับพื้นหลังเมนูเมื่อเปิด | High | ✅ แก้ไขแล้ว |
| UX-01 | ปุ่มเมนูไม่คงอยู่กับที่ (เข้าถึงไม่ได้เมื่อเลื่อนลงมา) | High | ✅ แก้ไขแล้ว |
| UX-02 | เมนูปิดด้วย `Escape` ไม่ได้ + ข้อความปุ่มไม่เปลี่ยนตามสถานะ | High | ✅ แก้ไขแล้ว |
| RES-01 | `<h1>` ใน Hero บังคับ `white-space: nowrap` ทำให้ล้นคอลัมน์ | High | ✅ แก้ไขแล้ว |

---

## รายละเอียดการเปลี่ยนแปลง

### 1. A11Y-01 — Progressive Enhancement สำหรับแอนิเมชัน `.reveal` (Critical)

**ไฟล์:** [app/layout.tsx](C:\Users\pgpla\Desktop\kaocode\app\layout.tsx), [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css)

- เพิ่ม inline script ใน `<head>` เพื่อเติมคลาส `js` ให้กับ `<html>` ก่อนที่เนื้อหาจะถูกแสดงผล
  (`document.documentElement.classList.add('js')`)
- เปลี่ยน selector ของแอนิเมชัน reveal จาก `.reveal` เป็น `.js .reveal` และ `.js .reveal.visible`
- เปลี่ยน selector ของ word-reveal จาก `.word-reveal span` เป็น `.js .word-reveal span` (และ `.on`)
- ปรับ `@media (prefers-reduced-motion: reduce)` ให้สอดคล้องกับ selector ใหม่

**ผลลัพธ์:**
- หาก JavaScript ล้มเหลว / โหลดช้า / ถูกปิดการใช้งาน เนื้อหาทั้งหมด (Hero, Manifesto, ฯลฯ)
  จะแสดงผลตามปกติ (ไม่ใช่หน้าว่างสีครีม) เพราะสถานะซ่อนจะทำงานเฉพาะเมื่อมีคลาส `js`
- คงแอนิเมชัน reveal ตามเดิมสำหรับผู้ใช้ที่เปิด JS

---

### 2. A11Y-02 + UX-02 — ปรับปรุงระบบเมนู Full-screen ให้สมบูรณ์ตามมาตรฐาน

**ไฟล์:** [components/site-navigation.tsx](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx)

- **Focus Trap:** เมื่อเปิดเมนู โฟกัสจะถูกย้ายเข้าไปยังลิงก์แรก และการกด `Tab` / `Shift+Tab`
  จะวนอยู่ภายในกลุ่มของปุ่มเมนู + ลิงก์เมนู (ไม่หลุดไปยังเนื้อหาด้านหลัง)
- **Focus Management:** เก็บอ้างอิงองค์ประกอบที่โฟกัสอยู่ก่อนเปิดเมนู และคืนค่าโฟกัสกลับเมื่อปิด
- **`inert` บน `<main>`:** เนื้อหาหลักถูกตั้งค่า `inert` เมื่อเปิดเมนู เพื่อกันไม่ให้คีย์บอร์ด
  และ Screen Reader หลุดเข้าไปในเนื้อหาที่อยู่ด้านหลังฉากเมนู
- **Escape key:** กด `Escape` เพื่อปิดเมนูและคืนโฟกัสกลับไปยังปุ่มเมนู
- **ข้อความปุ่มเปลี่ยนตามสถานะ:** `MENU` ↔ `CLOSE` พร้อม `aria-label` ที่สื่อความหมายชัดเจน
  (`Open menu` / `Close menu`)

**ผลลัพธ์:** ผู้ใช้คีย์บอร์ดและ Screen Reader ใช้งานเมนูนำทางได้สมบูรณ์
(สอดคล้อง WCAG 2.1 SC 2.4.3 Focus Order และ SC 4.1.2 Name/Role/Value)

---

### 3. UI-01 — แก้สีของ Header/โลโก้/ปุ่มเมนูเมื่อเปิดเมนูเต็มหน้าจอ

**ไฟล์:** [components/site-navigation.tsx](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx), [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css)

- เพิ่มคลาส `menu-open` ให้กับ `<header className="site-header">` เมื่อเมนูเปิดอยู่
- เพิ่มสไตล์ `.site-header.menu-open ...`:
  - `.brand` → สีตัวอักษรเป็นสีกระดาษ (`--paper`) ให้มองเห็นบนพื้นหลังเมนูสีดำ
  - `.brand-mark` → สลับเป็นพื้นหลังสีกระดาษ + ตัวอักษรสีหมึก (มองเห็นชัดเจน)
  - `.brand-label` → เปลี่ยนสีเส้นขอบเป็นขาวโปร่งแสง
  - `.menu-button` → พื้นหลังเข้มโปร่งแสง + ตัวอักษร/ไอคอนสีกระดาษ
- เพิ่ม `transition` ให้ `.menu-button` เพื่อให้การสลับสีเป็นไปอย่างนุ่มนวล

**ผลลัพธ์:** Header และปุ่มปิดเมนูดูกลมกลืนกับพื้นหลังเมนูสีดำ โลโก้ไม่จมหายและยังมองเห็นได้ชัดเจน

---

### 4. UX-01 — ทำให้ปุ่มเมนูเข้าถึงได้จากทุกจุดของหน้าเว็บ

**ไฟล์:** [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css)

- เปลี่ยน `.menu-button` จาก `position: relative` เป็น `position: fixed`
  ที่มุมบนขวา (`top: 38px; right: clamp(24px, 6vw, 92px)`)
- เพิ่ม override ใน `@media (width <= 900px)` เป็น `top: 24px; right: 24px`

**ผลลัพธ์:** ผู้ใช้สามารถเปิดเมนูนำทางได้จากทุกตำแหน่งของหน้าเว็บ
โดยไม่ต้องเลื่อนกลับขึ้นไปบนสุด (คงการออกแบบเดิมของโลโก้ที่เลื่อนออกจากจอตามเนื้อหา)

---

### 5. RES-01 — แก้ไขหัวข้อ `<h1>` ล้นคอลัมน์บนหน้าจอขนาดกลาง

**ไฟล์:** [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css)

- ลบ `white-space: nowrap` ออกจาก `.hero h1`
  (คงขนาดฟอนต์ `clamp()` และ `letter-spacing` เดิมไว้)

**ผลลัพธ์:** บนหน้าจอแล็ปท็อปขนาดเล็กและแท็บเล็ตแนวนอน (ช่วง ~901px–1150px)
ข้อความ "Hi, I'm Weraphat." จะตัดบรรทัดอย่างเป็นธรรมชาติแทนที่จะยื่นไปชน/ซ้อนทับรูปโปรไฟล์
บนจอขนาดใหญ่ที่กว้างพอ ข้อความยังคงอยู่บรรทัดเดียวเช่นเดิม

---

### 6. A11Y-03 — ปรับค่าความเปรียบต่างสีให้ผ่าน WCAG 2.1 AA

**ไฟล์:** [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css)

ปรับสีข้อความที่เดิมต่ำกว่าเกณฑ์ 4.5:1 (ข้อความขนาดเล็ก) ให้มี Contrast ผ่านเกณฑ์
โดยเลือกเฉดสีเทาที่ใกล้เคียงของเดิมเพื่อคงเอกลักษณ์ Editorial:

| Selector | เดิม | ใหม่ | พื้นหลัง |
|----------|------|------|----------|
| `.scroll-cue` | `#999` | `#63635e` | กระดาษ `#f1f0eb` |
| `.menu-panel > a small` | `#777` | `#8a8a8a` | หมึก `#151515` |
| `.menu-panel p` | `#777` | `#8a8a8a` | หมึก `#151515` |
| `.work-heading .section-tag` | `#777` | `#8a8a8a` | หมึก `#151515` |
| `.project-info li b` | `#626262` | `#8a8a8a` | หมึก `#151515` |
| `.tags` | `#6f6f6f` | `#8a8a8a` | หมึก `#151515` |

**หมายเหตุ:**
- `.work-heading h2 em` และ `.project-info h3 em` เป็นข้อความขนาดใหญ่ (Large Text)
  ซึ่งผ่านเกณฑ์ 3:1 อยู่แล้ว จึงไม่มีการปรับเปลี่ยนเพื่อคงลำดับชั้นของสีเดิม
- ตัวแปร `--muted: #85857f` ใน `editorial.css` ตรวจพบว่าไม่ได้ถูกใช้งาน จึงไม่มีการแก้ไข

**ผลลัพธ์:** ข้อความรอง (หมายเลขลำดับ, เทคโนโลยี, หัวข้อย่อย, ป้ายเมนู)
อ่านง่ายขึ้นอย่างมีนัยสำคัญและผ่านมาตรฐานการเข้าถึงโดยไม่เปลี่ยนแปลง Mood & Tone ของดีไซน์

---

## ไฟล์ที่เกี่ยวข้อง

- [app/layout.tsx](C:\Users\pgpla\Desktop\kaocode\app\layout.tsx) — เพิ่ม inline script สำหรับ Progressive Enhancement
- [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css) — CSS reveal/reduced-motion/contrast/menu/fixed button/h1
- [components/site-navigation.tsx](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx) — Focus Trap, Escape, inert, ข้อความปุ่ม, คลาส `menu-open`

---

## สิ่งที่ไม่ได้เปลี่ยนแปลง (ตามขอบเขตงาน)

- ไม่มีการ redesign ดีไซน์, ไม่เปลี่ยนระบบ Layout/Grid, ไม่เปลี่ยน Typography Scale
- แอนิเมชันเดิมทั้งหมด (reveal, word-reveal, marquee, blink, scroll-cue, typed-role) ยังคงทำงานเหมือนเดิม
- ประเด็นอื่นๆ ใน `UX_AUDIT.md` ที่ไม่ได้อยู่ในรายการที่มอบหมาย (เช่น UI-02, UI-03, UX-03, UX-04,
  RES-02..04, VIS-*, TYP-*, LAY-*, CMP-*, UFL-*, DEBT-*) **ยังไม่ถูกดำเนินการ**

---

## ภาคผนวก — ถอดภาพ/กล่อง UI จำลองของ Pocky ERP ออก

**ไฟล์:** [app/page.tsx](C:\Users\pgpla\Desktop\kaocode\app\page.tsx), [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css)

- ระงับการเรนเดอร์ `ProjectVisual` สำหรับโปรเจกต์ Pocky ERP (`project.visual === "excel"` เท่านั้นที่แสดงภาพ)
- เพิ่มคลาส `.project-single` (`grid-template-columns: 1fr`) เพื่อให้การ์ด Pocky ERP แสดงเฉพาะ
  ข้อมูลข้อความแบบเต็มความกว้าง โดยไม่มีกล่อง UI จำลอง (`.erp-window`) ฝั่งขวา
- คงโครงสร้าง `.erp-window` / `.erp-grid` และ CSS ไว้ในโค้ด (เป็น dead code) เพื่อให้เปิดใช้งานกลับมาได้ง่ายในอนาคต
