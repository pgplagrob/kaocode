# รายงานการตรวจสอบ UX, UI และสถาปัตยกรรม Frontend (UX & Frontend Architecture Audit)

**โปรเจกต์:** Weraphat Editorial Portfolio (`weraphat-editorial-portfolio`)
**บทบาทผู้ตรวจสอบ:** Senior Product Designer, UX Designer & Frontend Architect
**ขอบเขตการตรวจสอบ:** โครงสร้าง UI/UX ทั้งหมด, ระบบ Responsive, Accessibility (WCAG 2.1/2.2), Typography, Layout, Component Architecture, User Flow และ Technical Debt

---

## 1. UI Issues (ปัญหาด้านส่วนติดต่อผู้ใช้)

### UI-01: ปุ่มเมนู (`menu-button`) ถูกกลืนหายไปกับพื้นหลังเมื่อเปิดเมนูเต็มหน้าจอ
- **Severity:** High
- **Problem:** ในไฟล์ [components/site-navigation.tsx](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx) และ [app/editorial.css:66-152](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:66) `.site-header` มี `z-index: 50` ส่วน `.menu-panel` มีพื้นหลังสีดำ (`var(--ink)`) และ `z-index: 40` เมื่อกดเปิดเมนู ปุ่ม `.menu-button` ยังคงมีพื้นหลังสีครีมโปร่งแสง (`background: #f1f0ebd6`) ลอยอยู่บนพื้นหลังสีดำสนิทของ `.menu-panel` ในขณะที่โลโก้ `.brand` ด้านซ้าย (ตัวหนังสือสีดำบนพื้นดำ) จมหายไปกับพื้นหลังของเมนูทันที
- **Why it is bad:** สร้างความขัดแย้งทางสายตาอย่างรุนแรง (Visual Clash) โลโก้ด้านซ้ายมองไม่เห็นแต่ยังคลิกได้อยู่ และปุ่มปิดเมนูดูแปลกแยกเหมือนบั๊กของการจัดวาง Layer
- **Recommended solution:** ปรับสไตล์ของ `.site-header` หรือ `.brand` และ `.menu-button` เมื่ออยู่ในสถานะเปิดเมนู (เช่น เพิ่มคลาส `.menu-open` ที่ `<header>`) เพื่อสลับสีตัวอักษรและกรอบของ `.brand` และ `.menu-button` ให้เป็นโทนสว่าง (`var(--paper)`) บนพื้นหลังเข้ม
- **Expected impact:** เมนูแบบ Full-screen Overlay ดูเป็นเนื้อเดียวกัน มีความประณีตระดับ Editorial Design แท้จริง

### UI-02: การ์ด Capabilities เปลี่ยนสีพื้นหลังเมื่อ Hover แต่สีตัวอักษรย่อยไม่เปลี่ยนตาม
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css:484-506](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:484) เมื่อ Hover ที่ `.cap` พื้นหลังจะเปลี่ยนเป็นสีดำ (`var(--ink)`) และ `color: var(--paper)` แต่ `<span class="cap > span">` กำหนดสีตายตัวไว้ที่ `color: #999` และ `<p>` กำหนดไว้ที่ `color: #777`
- **Why it is bad:** ข้อความรายละเอียดในการ์ดมีความเปรียบต่างต่ำลงทันทีเมื่อ Hover บนพื้นหลังสีดำ (`#777` บน `#151515` มีค่า Contrast เพียง 3.95:1 ซึ่งต่ำกว่าเกณฑ์มาตรฐานสำหรับข้อความขนาดเล็ก 13px) ทำให้อ่านยากในจังหวะที่ผู้ใช้กำลังให้ความสนใจ
- **Recommended solution:** เพิ่มกฎ CSS `.cap:hover p, .cap:hover > span { color: #c8c8c2; }` เพื่อให้ข้อความย่อยสว่างขึ้นอย่างเหมาะสมเมื่อการ์ดถูก Hover
- **Expected impact:** เพิ่มความชัดเจนในการอ่าน (Readability) และความสวยงามขณะมีปฏิสัมพันธ์กับการ์ด

### UI-03: องค์ประกอบ `.project-stamp` ซ้อนทับเนื้อหาของภาพตัวอย่างผลงาน
- **Severity:** Low
- **Problem:** ใน [app/editorial.css:625-640](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:625) `.project-stamp` ("67 TESTS PASSING" / "PRIVATE SYSTEM") ถูกวางแบบ `position: absolute; bottom: 24px; right: 26px;` โดยไม่มีพื้นหลังรองรับ (เป็นเพียงเส้นขอบโปร่งใส) เมื่อหน้าจอแคบลง ตราประทับนี้จะซ้อนทับกับ `.browser-frame` หรือ `.erp-window`
- **Why it is bad:** ตัวอักษรขนาดเล็ก (8px) ซ้อนทับกับขอบหน้าต่างจำลอง ทำให้ทั้งตราประทับและภาพผลงานดูรกและอ่านยาก
- **Recommended solution:** เพิ่มพื้นหลังแบบทึบหรือ `backdrop-filter: blur(8px)` พร้อมสีพื้นหลังให้ `.project-stamp` และปรับระยะห่างของ `.project-visual` ให้มีพื้นที่ว่างด้านล่างเพียงพอ
- **Expected impact:** ตราประทับอ่านง่ายขึ้นและแยกชั้นออกจากภาพตัวอย่างผลงานอย่างชัดเจน

---

## 2. UX Issues (ปัญหาด้านประสบการณ์ผู้ใช้)

### UX-01: แถบนำทาง (`SiteNavigation`) ไม่ได้ตรึงอยู่กับที่ (Not Sticky/Fixed) แต่เมนู Overlay เป็น Fixed
- **Severity:** High
- **Problem:** ใน [app/editorial.css:66-76](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:66) `.site-header` ใช้ `position: absolute` ทำให้เมื่อผู้ใช้เลื่อนหน้าจอลงไปดูส่วน About, Capabilities หรือ Work ปุ่มเมนูจะหายไปจากหน้าจอทั้งหมด ผู้ใช้ไม่สามารถเรียกเมนูนำทางได้จนกว่าจะเลื่อนกลับไปบนสุด
- **Why it is bad:** หน้าเว็บมีความยาวมาก (มากกว่า 4-5 ความสูงหน้าจอ) การบังคับให้ผู้ใช้ต้องเลื่อนกลับไปบนสุดเพื่อเปลี่ยน Section ทำลายความสะดวกในการใช้งาน (Navigation Efficiency)
- **Recommended solution:** เปลี่ยน `.site-header` หรืออย่างน้อยปุ่ม `.menu-button` ให้เป็น `position: fixed` เพื่อให้เข้าถึงเมนูได้จากทุกจุดของหน้าเว็บ
- **Expected impact:** ผู้ใช้สามารถข้ามไปยังส่วน Contact หรือ Work ได้ทันทีจากทุกตำแหน่งบนหน้าเว็บ

### UX-02: เมนูเต็มหน้าจอไม่มีวิธีปิดด้วยแป้นพิมพ์ (`Escape`) และไม่รองรับการทำงานแบบ Modal ที่สมบูรณ์
- **Severity:** High
- **Problem:** ใน [components/site-navigation.tsx:12-35](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx:12) การเปิดเมนูจะล็อกการเลื่อนหน้าจอ (`document.body.style.overflow = "hidden"`) แต่ไม่มี Event Listener สำหรับปุ่ม `Escape` และปุ่มเมนูยังคงแสดงคำว่า `"MENU"` เหมือนเดิมแม้เปิดอยู่ (เปลี่ยนแค่ไอคอน `+` หมุนเป็น `×`)
- **Why it is bad:** ขัดต่อพฤติกรรมมาตรฐานของผู้ใช้ (Jakob's Law) ที่คาดหวังว่าการกด `Esc` จะปิดหน้าต่าง Overlay ได้ และการที่ปุ่มยังเขียนว่า `"MENU"` แทนที่จะเป็น `"CLOSE"` ทำให้สื่อความหมายไม่ชัดเจน
- **Recommended solution:** เพิ่ม `keydown` listener สำหรับปุ่ม `Escape` เพื่อปิดเมนู และเปลี่ยนข้อความในปุ่มเป็น `{open ? "CLOSE" : "MENU"}`
- **Expected impact:** การควบคุมเมนูเป็นธรรมชาติ รวดเร็ว และสอดคล้องกับความคาดหวังของผู้ใช้

### UX-03: อนิเมชันพิมพ์ข้อความ (`TypedRole`) เริ่มต้นจากความว่างเปล่าและทำงานเพียงครั้งเดียว
- **Severity:** Medium
- **Problem:** ใน [components/typed-role.tsx:7-22](C:\Users\pgpla\Desktop\kaocode\components\typed-role.tsx:7) ข้อความ `"Full-Stack Web Developer"` เริ่มต้นด้วย `length = 0` และหน่วงเวลา 520ms ก่อนเริ่มพิมพ์ทีละตัวอักษร และเมื่อพิมพ์จบแล้วเคอร์เซอร์ `<b />` ยังคงกะพริบไปเรื่อยๆ ตลอดเวลา
- **Why it is bad:** ในช่วงครึ่งวินาทีแรกหลังโหลดหน้าเว็บ ผู้ใช้และ Search Engine Crawler (ในฝั่ง Client hydration) จะเห็นพื้นที่ว่างเปล่าใต้ชื่อหลัก และเคอร์เซอร์ที่กะพริบไม่หยุดหลังพิมพ์เสร็จแล้วจะดึงดูดสายตาโดยไม่จำเป็น (Visual Distraction)
- **Recommended solution:** แสดงข้อความเต็มในฝั่ง Server / Initial Render สำหรับผู้ใช้ที่ตั้งค่า `prefers-reduced-motion` และหยุดการกะพริบของเคอร์เซอร์ (หรือค่อยๆ จางหายไป) หลังจากพิมพ์ข้อความเสร็จแล้ว 2-3 วินาที
- **Expected impact:** ลดความรำคาญทางสายตาขณะอ่านเนื้อหาส่วนอื่น และช่วยให้เข้าใจบทบาทของเจ้าของพอร์ตโฟลิโอได้เร็วขึ้น

### UX-04: ลิงก์อีเมลและการติดต่อขาดทางเลือกสำรอง (Fallback) สำหรับผู้ใช้ที่ไม่ได้ตั้งค่าโปรแกรม Mail Client
- **Severity:** Medium
- **Problem:** ใน [app/page.tsx:64](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:64) และ [app/page.tsx:131](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:131) ลิงก์ติดต่อใช้ `mailto:pgplagrob@gmail.com` เพียงอย่างเดียว โดยเฉพาะที่ส่วน Hero ที่ใช้ตัวย่อว่า `"EM"`
- **Why it is bad:** ผู้ใช้บนเดสก์ท็อปจำนวนมากใช้ Webmail (เช่น Gmail ในเบราว์เซอร์) และไม่ได้ผูกโปรแกรม Mail Client ไว้ในระบบปฏิบัติการ การคลิก `mailto:` จะเปิดโปรแกรมที่ไม่ได้ตั้งค่าไว้หรือไม่มีอะไรเกิดขึ้นเลย อีกทั้งตัวย่อ `"GH"` และ `"EM"` ในส่วน Hero ไม่สื่อความหมายชัดเจนหากไม่คุ้นเคย
- **Recommended solution:** เพิ่มปุ่มคัดลอกอีเมล (Copy Email to Clipboard) พร้อม Toast แจ้งเตือน หรือเปลี่ยนตัวย่อ `"GH"` / `"EM"` เป็นไอคอนที่คุ้นเคยควบคู่กับข้อความเต็ม/Tooltip
- **Expected impact:** เพิ่มอัตราการติดต่อสำเร็จ (Conversion Rate) และลดความหงุดหงิดในการคัดลอกอีเมล

---

## 3. Responsive Issues (ปัญหาการแสดงผลบนหน้าจอขนาดต่างๆ)

### RES-01: หัวข้อหลัก `<h1>` บังคับไม่ให้ตัดบรรทัด (`white-space: nowrap`) ทำให้ล้นหน้าจอบนแท็บเล็ตและหน้าจอขนาดกลาง
- **Severity:** High
- **Problem:** ใน [app/editorial.css:235-240](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:235) `.hero h1` กำหนด `font: 500 clamp(70px, 8vw, 134px)/.85 var(--display); white-space: nowrap;` และไปยกเลิก `white-space: normal` ที่ `@media (width <= 900px)` เท่านั้น ในขณะที่ `.hero` ที่ความกว้างหน้าจอ `901px – 1200px` แบ่งเป็น 2 คอลัมน์ (`minmax(0, 1.15fr) minmax(360px, .85fr)`)
- **Why it is bad:** ที่ความกว้างหน้าจอประมาณ `901px – 1150px` คอลัมน์ซ้ายมีความกว้างไม่พอสำหรับข้อความ `"Hi, I’m Weraphat."` ที่ขนาด `70px+` แบบบรรทัดเดียว ทำให้ข้อความยื่นทะลุคอลัมน์ซ้ายไปชนหรือซ้อนทับกับรูปโปรไฟล์ในคอลัมน์ขวา
- **Recommended solution:** เอา `white-space: nowrap` ออกจาก `.hero h1` หรือปรับขนาด `clamp()` และจุดตัด Media Query ของ `.hero` ให้สอดคล้องกับความกว้างจริงของคอลัมน์
- **Expected impact:** เลย์เอาต์ส่วน Hero ไม่พังหรือซ้อนทับกันบนหน้าจอแล็ปท็อปขนาดเล็กและแท็บเล็ตแนวนอน (iPad Landscape)

### RES-02: ป้าย `.orbit-label` ยื่นออกนอกขอบเขตคอนเทนเนอร์ (`right: -37px`) เสี่ยงต่อการเกิด Horizontal Overflow
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css:364-371](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:364) `.orbit-label` ถูกวางไว้ที่ `right: -37px` ของ `.portrait-wrap` และถูกซ่อนที่ `@media (width <= 560px)` เท่านั้น
- **Why it is bad:** ในช่วงหน้าจอ `561px – 900px` ซึ่ง `.portrait-wrap` กว้าง `min(88vw, 470px)` และจัดกึ่งกลาง ป้ายที่ยื่นออกไป `37px` ด้านขวาสามารถล้นขอบหน้าจอหรือไปชิดขอบจอมากเกินไปจนเสียสมดุล (แม้จะซ่อน Scrollbar ด้วย `body { overflow-x: hidden }` แต่บนมือถือบางรุ่นยังคงปัดซ้าย-ขวาแล้วเกิดการขยับได้)
- **Recommended solution:** ซ่อน `.orbit-label` ตั้งแต่ `@media (width <= 900px)` หรือปรับตำแหน่งให้อยู่ภายในขอบเขต Padding ที่ปลอดภัย และเพิ่ม `overflow-x: clip` ที่ `html, body`
- **Expected impact:** ป้องกันปัญหาเนื้อหาล้นขอบจอในแนวแกน X บนแท็บเล็ตและมือถือขนาดใหญ่

### RES-03: เมนูนำทาง (`.menu-panel`) บนหน้าจอมือถือแนวตั้งที่มีความสูงน้อย (หรือแนวนอน) อาจล้นหน้าจอและเลื่อนไม่ได้
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css:139-172](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:139) `.menu-panel` ใช้ `position: fixed; inset: 0; padding: 11vh ...;` และลิงก์แต่ละตัวมีขนาดใหญ่ถึง `clamp(48px, 8vw, 112px)` โดยไม่มี `overflow-y: auto`
- **Why it is bad:** บนมือถือในแนวนอน (Landscape) หรือหน้าจอที่มีความสูงน้อย ลิงก์ทั้ง 4 รายการรวมกับ Padding จะสูงเกินความสูงของหน้าจอ และเนื่องจาก `body` ถูกล็อก `overflow: hidden` และ `.menu-panel` ไม่ได้เปิด `overflow-y: auto` ผู้ใช้จะไม่สามารถเลื่อนดูเมนูรายการล่างสุดได้
- **Recommended solution:** เพิ่ม `overflow-y: auto` ให้กับ `.menu-panel` และลดขนาดฟอนต์ของลิงก์เมนูเมื่อหน้าจอมีความสูงน้อย (`@media (max-height: 600px)`)
- **Expected impact:** เมนูสามารถใช้งานได้ครบทุกฟังก์ชันในทุกสัดส่วนหน้าจอและทุกแนวการถืออุปกรณ์

### RES-04: ความสูงขั้นต่ำของ `.project-visual` สูงเกินไปบนมือถือขนาดเล็ก
- **Severity:** Low
- **Problem:** ใน [app/editorial.css:888-890](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:888) และ [app/editorial.css:944-946](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:944) `.project-visual` กำหนด `min-height: 520px` (จอ `<= 900px`) และ `min-height: 400px` (จอ `<= 560px`) ในขณะที่รูปภาพ `.browser-frame` ข้างในเป็นสัดส่วนแนวนอน (1200x720)
- **Why it is bad:** บนหน้าจอมือถือความกว้าง 360px–390px รูปภาพแนวนอนจะมีความสูงจริงเพียง ~180px การบังคับ `min-height: 400px` ทำให้เกิดพื้นที่สีเขียว/ฟ้าว่างเปล่าขนาดใหญ่บนและล่างรูปภาพ เปลืองพื้นที่แนวตั้งโดยไม่จำเป็น
- **Recommended solution:** ใช้ `aspect-ratio` หรือ `padding-block` แทนการใช้ `min-height` ตายตัวบนหน้าจอมือถือ
- **Expected impact:** สัดส่วนการ์ดแสดงผลงานบนมือถือสมดุลขึ้น กระชับ และเลื่อนอ่านเนื้อหาได้ต่อเนื่องขึ้น

---

## 4. Accessibility Issues (ปัญหาด้านการเข้าถึงของผู้ใช้ทุกคน - WCAG)

### A11Y-01: เนื้อหาทั้งหมดซ่อนด้วย `.reveal { opacity: 0 }` โดยไม่มี Fallback หาก JavaScript โหลดช้าหรือทำงานผิดพลาด
- **Severity:** Critical
- **Problem:** ใน [app/editorial.css:805-809](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:805) คลาส `.reveal` กำหนด `opacity: 0` เป็นค่าเริ่มต้น และต้องรอให้ `IntersectionObserver` ใน [components/scroll-effects.tsx:5-17](C:\Users\pgpla\Desktop\kaocode\components\scroll-effects.tsx:5) เติมคลาส `.visible` จึงจะมองเห็นได้
- **Why it is bad:** หาก JavaScript bundle โหลดช้า, ล้มเหลว, หรือผู้ใช้ปิดการทำงานของสคริปต์ หน้าเว็บแทบทั้งหมด (รวมถึง Hero Copy, รูปโปรไฟล์, เนื้อหาทุกส่วน) จะโปร่งใส (`opacity: 0`) กลายเป็นหน้าว่างเปล่าสีครีม นอกจากนี้ยังทำให้ค่า Largest Contentful Paint (LCP) ในส่วน Hero ล่าช้าเพราะต้องรอ React Hydration และ `useEffect` ทำงานก่อนที่ `.hero-copy` และ `.portrait-wrap` จะแสดงผล
- **Recommended solution:**
  1. นำคลาส `.reveal` ออกจากองค์ประกอบ Above-the-fold (ในส่วน `.hero`) เพื่อให้แสดงผลทันทีตั้งแต่ CSS โหลดเสร็จ
  2. ผูกสไตล์ `.reveal { opacity: 0 }` เฉพาะเมื่อมีคลาสบน `<html>` ที่เติมโดย JS (เช่น `html.js-ready .reveal`) หรือใช้ CSS `@starting-style` / Animation ที่มีสถานะ fallback เป็น `opacity: 1`
- **Expected impact:** ป้องกันความเสี่ยงหน้าเว็บขาวว่างเปล่า 100% และปรับปรุงคะแนน Core Web Vitals (LCP) อย่างมีนัยสำคัญ

### A11Y-02: เมนูนำทางแบบ Full-screen ไม่มี Focus Trap และจัดการ Focus ไม่ถูกต้องสำหรับผู้ใช้คีย์บอร์ดและ Screen Reader
- **Severity:** Critical
- **Problem:** ใน [components/site-navigation.tsx:25-33](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx:25) เมื่อกดเปิดเมนู `<nav className="menu-panel">`:
  1. โฟกัสไม่ได้ถูกย้ายเข้าไปยังเมนู และเมื่อกด `Tab` ไปจนครบ 4 ลิงก์ โฟกัสจะหลุดลงไปยังลิงก์และปุ่มต่างๆ ใน `<main>` ที่อยู่ด้านหลังฉากสีดำของเมนู
  2. `<main>` ไม่ได้ถูกตั้งค่า `inert` หรือ `aria-hidden="true"` ขณะเปิดเมนู
- **Why it is bad:** ผู้ใช้คีย์บอร์ดและผู้พิการทางสายตาที่ใช้ Screen Reader จะหลงทางเข้าไปในเนื้อหาด้านหลังที่มองไม่เห็น ผิดหลักเกณฑ์ WCAG 2.1 SC 2.4.3 (Focus Order) และ SC 4.1.2 (Name, Role, Value)
- **Recommended solution:** ใช้คอมโพเนนต์ `<Sheet>` หรือ `<Dialog>` จาก Radix UI / Base UI ที่มีอยู่ในโปรเจกต์แล้ว (`components/ui/sheet.tsx` หรือ `components/ui/dialog.tsx`) ซึ่งจัดการ Focus Trap, `Escape` key, `aria-modal`, และการคืนค่าโฟกัสให้อัตโนมัติ หรือเพิ่มแอตทริบิวต์ `inert` ให้ `<main>` เมื่อ `open === true`
- **Expected impact:** ผู้ใช้คีย์บอร์ดและ Screen Reader สามารถใช้งานเมนูนำทางได้อย่างสมบูรณ์ตามมาตรฐานสากล

### A11Y-03: ค่าความเปรียบต่างของสี (Color Contrast) ไม่ผ่านเกณฑ์มาตรฐาน WCAG AA ในหลายจุดสำคัญ
- **Severity:** High
- **Problem:** จากการคำนวณค่า Contrast Ratio ตามมาตรฐาน WCAG 2.1 AA (ต้องการอย่างน้อย 4.5:1 สำหรับข้อความปกติ และ 3.0:1 สำหรับข้อความขนาดใหญ่):
  1. `.muted` (`#85857f`) บนพื้นหลัง `--paper` (`#f1f0eb`) = **3.22:1** (ไม่ผ่านเกณฑ์ 4.5:1)
  2. `.scroll-cue` (`#999999`) บนพื้นหลัง `--paper` (`#f1f0eb`) = **2.47:1** (ไม่ผ่านเกณฑ์)
  3. `.word-reveal span` สถานะยังไม่ไฮไลต์ (`#bbbcb6`) บน `--paper` (`#f1f0eb`) = **1.64:1** (แทบมองไม่เห็นหากยังไม่เลื่อนถึงจุด Trigger)
  4. ในส่วน `.work` (พื้นหลังสีดำ `#151515`):
     - `.work-heading .section-tag` และ `h2 em` (`#777777`) บน `#151515` = **3.95:1** (ไม่ผ่านสำหรับข้อความขนาดเล็ก `.section-tag`)
     - `.project-info li b` (`#626262`) บน `#151515` = **2.86:1** (ไม่ผ่านเกณฑ์)
     - `.tags` (`#6f6f6f`) บน `#151515` = **3.51:1** (ไม่ผ่านเกณฑ์สำหรับฟอนต์ขนาด 9px!)
- **Why it is bad:** ผู้ที่มีสายตาเลือนราง ผู้สูงอายุ หรือผู้ใช้ที่เปิดเว็บกลางแจ้งที่มีแสงสะท้อนหน้าจอ จะไม่สามารถอ่านเทคโนโลยีที่ใช้ (`.tags`), หัวข้อย่อย (`.section-tag`), และหมายเลขลำดับได้
- **Recommended solution:**
  - บนพื้นหลังสว่าง (`#f1f0eb`): ปรับสีข้อความรองให้เข้มขึ้นเป็น `#595954` หรือเข้มกว่า (Contrast >= 5.5:1)
  - บนพื้นหลังเข้ม (`#151515`): ปรับสีข้อความรองจาก `#626262` / `#6f6f6f` / `#777` ให้สว่างขึ้นเป็น `#a1a19a` หรือ `#b5b5ae` (Contrast >= 5.0:1)
- **Expected impact:** ยกระดับความสามารถในการอ่าน (Legibility) ให้ผ่านมาตรฐาน WCAG 2.1 AA ทุกจุด

### A11Y-04: ขนาดพื้นที่สัมผัส (Touch Target Size) ของปุ่ม Social และลิงก์เล็กกว่าเกณฑ์ขั้นต่ำ
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css:213-222](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:213) ปุ่ม `.social-row a` ("GH", "EM") มีขนาดเพียง `34px × 34px` และวางห่างกันเพียง `10px` รวมถึงลิงก์ใน `.contact-bottom a` และ `footer a` ที่มีพื้นที่คลิกแนวตั้งแคบมาก
- **Why it is bad:** บนหน้าจอสัมผัส (มือถือ/แท็บเล็ต) ขนาด `34px` เล็กกว่าคำแนะนำของ Apple HIG / Material Design (`44×44px` หรือ `48×48px`) ทำให้กดพลาดหรือกดโดนปุ่มข้างเคียงได้ง่าย
- **Recommended solution:** ขยายขนาด `.social-row a` เป็นอย่างน้อย `44px × 44px` และเพิ่มระยะ `padding` ของลิงก์ข้อความต่างๆ
- **Expected impact:** กดลิงก์บนอุปกรณ์พกพาได้แม่นยำและสะดวกขึ้น

### A11Y-05: ขาดลิงก์ "Skip to main content" และสไตล์ `:focus-visible` ที่ชัดเจนบน Custom Elements
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css) ลิงก์ `<a>` และ `<button class="menu-button">` ไม่ได้กำหนดสไตล์ `:focus-visible` เฉพาะเจาะจง ทำให้ขึ้นอยู่กับ Default Outline ของเบราว์เซอร์ ซึ่งบางจุดกลืนไปกับสีพื้นหลังมืด/สว่างสลับกัน และไม่มีลิงก์ Skip Navigation สำหรับข้ามไปที่ `<main>`
- **Why it is bad:** ผู้ใช้คีย์บอร์ดไม่เห็นตำแหน่งโฟกัสที่ชัดเจนเมื่อกด `Tab` ไปตามลิงก์ต่างๆ
- **Recommended solution:** เพิ่มกฎ CSS `a:focus-visible, button:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }` และเพิ่มลิงก์ Skip to content ที่ซ่อนด้วย `sr-only focus:not-sr-only` ที่บนสุดของ `<body>`
- **Expected impact:** รองรับการใช้งานด้วยคีย์บอร์ดอย่างชัดเจนในทุก Section ไม่ว่าพื้นหลังจะมืดหรือสว่าง

---

## 5. Visual Consistency Problems (ปัญหาความไม่สม่ำเสมอทางภาพ)

### VIS-01: การผสมผสานระบบสีและสไตล์ของ Tailwind / shadcn เข้ากับ Custom Editorial CSS อย่างไม่เป็นเอกภาพ
- **Severity:** Medium
- **Problem:** ใน [app/page.tsx:69](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:69) ปุ่ม "EXPLORE WORK" ใช้คอมโพเนนต์ `<Button>` ของ shadcn ร่วมกับคลาส `.pill.dark` และ `hover:bg-zinc-800` และใน [app/page.tsx:116](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:116) ใช้ `<Badge>` ที่ระบุคลาส `text-zinc-400 border-white/20` ในขณะที่ส่วนอื่นๆ ทั้งหมดใน [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css) ใช้ตัวแปรสีระบบ Editorial (`--paper`, `--ink`, `--muted`, `--line`) และค่าสี Hex แบบ Hardcode (`#777`, `#888`, `#989898`, `#b8b8b8`, `#6f6f6f` ฯลฯ)
- **Why it is bad:** มีค่าสีเทาที่แตกต่างกันมากกว่า 12 เฉดสีในไฟล์เดียว (`#55555a`, `#626262`, `#666`, `#6f6f6f`, `#737373`, `#777`, `#818181`, `#85857f`, `#888`, `#8c8c87`, `#989898`, `#999`, `#aaa`, `#b8b8b8`, `zinc-400`, `zinc-800`) ทำให้โทนสีขาดความสม่ำเสมอและดูแลรักษายากมาก
- **Recommended solution:** รวบรวมและกำหนด Design Tokens สำหรับเฉดสีเทาและสีพื้นหลังไว้ใน `:root` ไม่เกิน 4–5 ระดับ (เช่น `--ink`, `--ink-muted`, `--paper`, `--paper-muted`, `--surface-dark`, `--text-on-dark-muted`) แล้วนำมาใช้แทนค่า Hex ที่กระจัดกระจายทั้งหมด
- **Expected impact:** ระบบสีมีความกลมกลืนเป็นมืออาชีพ และแก้ไขธีมสีได้จากจุดเดียว

### VIS-02: รูปแบบของลิงก์และปุ่ม (Interactive Affordances) ไม่มีมาตรฐานเดียวกัน
- **Severity:** Low
- **Problem:**
  - ลิงก์ใน `.social-row a` มี `transition: all .25s` และ `transform: translateY(-3px)` เมื่อ Hover
  - ลิงก์ใน `.text-link` ("VIEW SOURCE") และ `.contact-bottom a` ("PGPLAGROB@GMAIL.COM", "GITHUB") ไม่มี Hover state หรือ Transition ใดๆ เลยใน CSS
  - ลิงก์ใน `footer a` ("BACK TO TOP ↑") ไม่มีทั้งเส้นใต้และไม่มี Hover state
- **Why it is bad:** ผู้ใช้ไม่ได้รับการตอบสนองทางสายตา (Visual Feedback) ที่สม่ำเสมอเมื่อเลื่อนเมาส์ไปวางบนลิงก์สำคัญอย่างปุ่มดูซอร์สโค้ดหรือปุ่มติดต่อ
- **Recommended solution:** กำหนด Hover state ที่สอดคล้องกันให้กับลิงก์ทุกประเภท เช่น การขยับลูกศร `ArrowUpRight` (`transform: translate(2px, -2px)`) และการเปลี่ยนสีเส้นขอบล่างเมื่อ Hover
- **Expected impact:** ทุกจุดที่คลิกได้ให้ความรู้สึกมีชีวิตชีวาและตอบสนองต่อผู้ใช้ในมาตรฐานเดียวกัน

### VIS-03: การตั้งค่า Dark Mode ใน `globals.css` ขัดแย้งกับธีมหลักและถูกเขียนทับบางส่วน
- **Severity:** Medium
- **Problem:** ใน [app/globals.css:97-131](C:\Users\pgpla\Desktop\kaocode\app\globals.css:97) มี `@media (prefers-color-scheme: dark)` ที่เปลี่ยนตัวแปร `--muted`, `--card`, `--accent` เป็นโทนมืด แต่ในบรรทัดที่ `139-148` กลับประกาศ `:root` ซ้ำอีกครั้งเพื่อบังคับ `--background: #f1f0eb` และ `--foreground: #151515` ทับค่าบางตัว แต่ไม่ได้ทับ `--muted` หรือ `--card`
- **Why it is bad:** เมื่อผู้ใช้เปิด Dark Mode ในระบบปฏิบัติการ ตัวแปรบางตัวเป็นค่าของ Dark Mode แต่พื้นหลังหลักถูกบังคับเป็นสีครีมสว่าง (`#f1f0eb`) หากนำคอมโพเนนต์ของ shadcn มาใช้จะเกิดสีเพี้ยนผสมกันระหว่าง Dark และ Light
- **Recommended solution:** ลบ `@media (prefers-color-scheme: dark)` ที่ไม่ได้ใช้งานใน `globals.css` ออก หรือรวมศูนย์ตัวแปร CSS ทั้งหมดไว้ใน `:root` ชุดเดียวให้ชัดเจนว่าเว็บไซต์นี้ใช้ Editorial Theme แบบกำหนดสีเฉพาะแต่ละ Section
- **Expected impact:** ป้องกันบั๊กสีเพี้ยนเมื่อผู้ใช้เปิดโหมดมืดในอุปกรณ์

---

## 6. Typography Problems (ปัญหาด้านการจัดวางและระบบตัวอักษร)

### TYP-01: ขนาดตัวอักษรแบบ Monospace เล็กเกินกว่าเกณฑ์ที่มนุษย์อ่านได้อย่างสบายตา (`7px` – `10px`)
- **Severity:** High
- **Problem:** ใน [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css) มีการกำหนดขนาดฟอนต์ต่ำกว่า `12px` อยู่ทั่วทั้งเว็บไซต์:
  - `.browser-bar span`: **`7px`** (บรรทัด 616)
  - `.orbit-label`, `.scroll-cue`, `.project-stamp`, `.erp-top`, `.erp-grid small`: **`8px`** (บรรทัด 365, 375, 630, 718, 744)
  - `.social-row a`, `.meta`, `.project-info li b`, `.tags`, `.contact footer`: **`9px`** (บรรทัด 217, 648, 690, 696, 796)
  - `.brand-label`, `.menu-button`, `.eyebrow`, `.section-tag`, `.pill`, `.text-link`, `.contact-bottom a`: **`10px`** (บรรทัด 98, 231, 265, 701, 789)
- **Why it is bad:** ขนาดฟอนต์ `7px – 9px` บนหน้าจอมาตรฐาน (โดยเฉพาะจอ Desktop Non-Retina หรือเมื่อมองจากระยะปกติ) เล็กเกินไปจนอ่านแทบไม่ออก โดยเฉพาะ `.tags` (รายชื่อเทคโนโลยีของโปรเจกต์) และ `.contact-bottom a` ซึ่งเป็นข้อมูลสำคัญที่สุดในการพิจารณาจ้างงาน
- **Recommended solution:** กำหนดขนาดฟอนต์ขั้นต่ำของระบบ (Minimum Font Size Scale):
  - ข้อมูลสำคัญ เช่น `.tags`, `.meta`, `.text-link`, `.contact-bottom a`, `.pill`, `.menu-button`: ปรับขึ้นเป็น **`11px` – `12px`** (`0.6875rem` – `0.75rem`)
  - ข้อความตกแต่ง/ป้ายกำกับรอง: ไม่ควรต่ำกว่า **`10px` – `11px`**
  - เปลี่ยนหน่วยจาก `px` เป็น `rem` เพื่อให้รองรับการตั้งค่าขยายขนาดฟอนต์ของเบราว์เซอร์ผู้ใช้
- **Expected impact:** ข้อมูลสำคัญอย่าง Tech Stack และช่องทางติดต่ออ่านง่ายและชัดเจนขึ้นทันทีโดยไม่เสียเอกลักษณ์ความมินิมอลแบบ Editorial

### TYP-02: การโหลดฟอนต์ผ่าน `<link>` ของ Google Fonts โดยตรงแทนที่จะใช้ `next/font/google`
- **Severity:** Medium
- **Problem:** ใน [app/layout.tsx:12-14](C:\Users\pgpla\Desktop\kaocode\app\layout.tsx:12) โหลดฟอนต์ `DM Mono`, `Manrope`, และ `Playfair Display` ด้วยแท็ก `<link href="https://fonts.googleapis.com/css2?..." rel="stylesheet" />` แบบดั้งเดิม
- **Why it is bad:** ทำให้เกิด Render-blocking request ไปยังโดเมนภายนอก (Google Fonts) เสี่ยงต่อการเกิด Flash of Unstyled Text (FOUT) / Cumulative Layout Shift (CLS) โดยเฉพาะในส่วน Hero ที่ใช้ฟอนต์ขนาดใหญ่พิเศษ (`134px`)
- **Recommended solution:** เปลี่ยนไปใช้ `next/font/google` เพื่อ Self-host ฟอนต์โดยอัตโนมัติ ลดการเชื่อมต่อภายนอก และใช้ CSS Variables ผูกเข้ากับ `--display`, `--sans`, `--mono`
- **Expected impact:** โหลดฟอนต์เร็วขึ้น ไม่มีอาการตัวหนังสือกระตุกเปลี่ยนฟอนต์ (Zero CLS จากฟอนต์)

### TYP-03: ระยะห่างระหว่างบรรทัด (`line-height: 0.67`) ในส่วน Contact ทำให้ตัวอักษรซ้อนทับกัน
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css:771-775](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:771) `.contact h2` ("LET’S WORK TOGETHER") กำหนด `font: 500 clamp(88px, 14.2vw, 230px)/.67 var(--display);`
- **Why it is bad:** ค่า `line-height: 0.67` บีบให้บรรทัดที่ 1 ("LET’S"), บรรทัดที่ 2 ("WORK") และบรรทัดที่ 3 ("TOGETHER") เกยทับกันมากเกินไป จนส่วนล่างของตัวอักษรบรรทัดบนชนกับส่วนบนของตัวอักษรบรรทัดล่าง ลดทอนความประณีตของฟอนต์ Serif (`Playfair Display`)
- **Recommended solution:** ปรับ `line-height` ของ `.contact h2` ขึ้นเป็น `0.82` – `0.88` (และบนมือถือจาก `.72` เป็น `0.85`)
- **Expected impact:** หัวข้อขนาดใหญ่ยังคงความโดดเด่นทรงพลังแบบ Editorial แต่มีช่องไฟที่สวยงามและไม่ชนกัน

---

## 7. Layout Problems (ปัญหาด้านการจัดวางโครงสร้างหน้าเว็บ)

### LAY-01: การขาด `max-width` ควบคุมความกว้างสูงสุดของเนื้อหาบนหน้าจอขนาดใหญ่พิเศษ (Ultra-wide Monitors)
- **Severity:** Medium
- **Problem:** ใน [app/editorial.css](C:\Users\pgpla\Desktop\kaocode\app\editorial.css) ทุก Section (`.hero`, `.manifesto`, `.capabilities`, `.work`, `.contact`) ใช้เพียง `padding-inline: clamp(28px, 7.5vw, 110px)` โดยไม่มี `max-width` หรือ Container ครอบ
- **Why it is bad:** บนหน้าจอขนาดใหญ่ เช่น 27" QHD (`2560px`) หรือ 34" Ultra-wide (`3440px`) องค์ประกอบซ้ายและขวาจะแยกห่างออกจากกันมากเกินไป การ์ดใน `.cap-grid` และ `.project` จะยืดกว้างผิดสัดส่วน ทำให้สายตาต้องกวาดไปมาในระยะทางที่ไกลเกินไป
- **Recommended solution:** กำหนดความกว้างสูงสุดให้กับโครงสร้างเนื้อหาภายในแต่ละ Section (เช่น `max-width: 1600px; margin-inline: auto;`) โดยยังคงให้พื้นหลังของ Section เต็มความกว้างหน้าจอ (Full-bleed background)
- **Expected impact:** รักษาสัดส่วนทองคำของเลย์เอาต์ให้สวยงามคงที่ตั้งแต่หน้าจอแล็ปท็อป 13 นิ้ว ไปจนถึงจอ Ultra-wide

### LAY-02: การกำหนดคลาส Layout ซ้ำซ้อนระหว่าง Tailwind Utilities ใน JSX และ Custom CSS ใน `editorial.css`
- **Severity:** Low
- **Problem:** ใน [app/page.tsx](C:\Users\pgpla\Desktop\kaocode\app\page.tsx) มีการใส่คลาส Tailwind เช่น `<section className="hero relative grid min-h-svh items-center">` ในขณะที่ไฟล์ [app/editorial.css:193-201](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:193) ก็กำหนด `.hero { min-height: 100svh; display: grid; align-items: center; position: relative; }` ซ้ำอีกครั้ง (เกิดซ้ำใน `.site-header`, `.social-row`, `.cap-grid`, `.project`, `.meta`)
- **Why it is bad:** ทำให้เกิดความสับสนว่าสไตล์ตัวไหนเป็นตัวควบคุมหลัก (Single Source of Truth) และเมื่อต้องการแก้ไขผ่าน Tailwind ใน JSX อาจไม่เห็นผลเพราะถูก Custom CSS ที่โหลดทีหลังเขียนทับ
- **Recommended solution:** เลือกแนวทางใดแนวทางหนึ่งให้ชัดเจน—หากใช้ Semantic Classes ใน `editorial.css` ให้เอา Utility Classes ที่ซ้ำซ้อนใน JSX ออก หรือย้ายสไตล์ Layout มาใช้ Tailwind ทั้งหมด
- **Expected impact:** โค้ดสะอาดขึ้น คาดเดาผลลัพธ์ของ Layout ได้แม่นยำ

---

## 8. Component Design Problems (ปัญหาด้านการออกแบบคอมโพเนนต์)

### CMP-01: `ScrollEffects` ใช้การค้นหา DOM แบบ Global (`document.querySelectorAll`) แทนรูปแบบของ React
- **Severity:** Medium
- **Problem:** ใน [components/scroll-effects.tsx:5-43](C:\Users\pgpla\Desktop\kaocode\components\scroll-effects.tsx:5) คอมโพเนนต์ `<ScrollEffects />` เป็นคอมโพเนนต์ว่าง (`return null`) ที่ใช้ `document.querySelectorAll(".reveal")`, `.word-reveal span`, และ `.progress span` ในการผูก IntersectionObserver และ Scroll Listener แบบ Imperative
- **Why it is bad:**
  1. ผูกติดกับโครงสร้าง DOM และชื่อคลาสแบบ Global หากมีคอมโพเนนต์ที่เรนเดอร์ทีหลังหรือเปลี่ยนหน้าในอนาคต `ScrollEffects` จะไม่รับรู้
  2. แถบ `.progress` อยู่ใน [app/page.tsx:57](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:57) แต่ลอจิกการอัปเดตความกว้างกลับแยกไปอยู่ใน `ScrollEffects` ทำให้คอมโพเนนต์ขาดความเป็นอิสระ (Low Cohesion, High Coupling)
- **Recommended solution:**
  - แยก `<ScrollProgress />` ออกเป็นคอมโพเนนต์ของตัวเองที่ใช้ `useRef` อ้างอิง `<span>` โดยตรง
  - สร้าง Hook `useReveal()` หรือคอมโพเนนต์ `<Reveal>` และ `<WordReveal text="..." />` ที่จัดการ `IntersectionObserver` ภายในตัวเองผ่าน `ref`
- **Expected impact:** คอมโพเนนต์สามารถนำกลับมาใช้ซ้ำได้ (Reusable) ทดสอบง่าย และถูกต้องตามหลักสถาปัตยกรรม React สมัยใหม่

### CMP-02: ข้อมูลเนื้อหา (Content Data) และ JSX ถูกฝังรวมกันใน `app/page.tsx`
- **Severity:** Low
- **Problem:** ใน [app/page.tsx:9-33](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:9) ข้อมูล `stack`, `capabilities`, `projects`, `manifesto` ถูกเขียนไว้ในไฟล์เดียวกับ View และมีการฝัง JSX tags เช่น `<>Frontend<br />systems</>` ลงในโครงสร้างข้อมูลโดยตรง
- **Why it is bad:** การฝัง `<br />` และ `<em>` ลงใน Data Object ทำให้ไม่สามารถนำข้อมูลชุดนี้ไปใช้ในส่วนอื่นได้ (เช่น การนำไปสร้าง SEO Schema / JSON-LD, หน้า `/projects/[slug]`, หรือ `aria-label`)
- **Recommended solution:** แยกข้อมูลพอร์ตโฟลิโอออกไปยังไฟล์ `data/portfolio.ts` โดยเก็บเป็นข้อมูลโครงสร้างสะอาด (Structured Data) และให้ชั้น Presentation เป็นผู้จัดการเรื่องการตัดบรรทัดและการเน้นคำ
- **Expected impact:** เพิ่มความยืดหยุ่นในการขยายโปรเจกต์และการเพิ่มผลงานใหม่ในอนาคต

### CMP-03: มีไฟล์รูปภาพที่ไม่ได้ถูกใช้งานและโครงสร้าง `ProjectVisual` ที่ Hardcode เฉพาะ 2 โปรเจกต์
- **Severity:** Low
- **Problem:** ในโฟลเดอร์ `public/assets/` มีไฟล์ [public/assets/excel-mapping.png](C:\Users\pgpla\Desktop\kaocode\public\assets\excel-mapping.png) ที่ไม่ได้ถูกเรียกใช้เลย ในขณะที่ `ProjectVisual` ใน [app/page.tsx:35-52](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:35) เขียนเงื่อนไข `kind === "excel" ? ... : ...` แบบตายตัวไว้เพียง 2 รูปแบบ
- **Why it is bad:** เมื่อต้องการเพิ่มโปรเจกต์ที่ 3 หรือต้องการแสดงภาพหลายมุมมองของโปรเจกต์ Excel Converter (เช่น ภาพ `excel-mapping.png` ที่มีอยู่แล้ว) จะต้องแก้โค้ดเงื่อนไขใน `ProjectVisual` ใหม่ทั้งหมด
- **Recommended solution:** ปรับ `ProjectVisual` ให้ขับเคลื่อนด้วยข้อมูล (Data-driven props) ที่รองรับทั้งแบบ Image Gallery/Carousel (สามารถนำ `excel-mapping.png` มาแสดงควบคู่กับ `excel-platform.png` ได้) และแบบ Architecture Card Grid
- **Expected impact:** ผู้ชมเห็นภาพการทำงานของระบบ Excel Converter ครบถ้วนขึ้น และรองรับการเพิ่มโปรเจกต์ใหม่ได้ทันที

---

## 9. User Flow Problems (ปัญหาด้านลำดับการใช้งานและการเดินทางของผู้ใช้)

### UFL-01: ส่วน Capabilities ไม่มีอยู่ในเมนูนำทางและไม่มี Anchor ID
- **Severity:** Medium
- **Problem:** ลำดับหมายเลข Section บนหน้าเว็บคือ:
  - `01 / ABOUT` (`id="about"`)
  - `02 / CAPABILITIES` (**ไม่มี `id`**)
  - `03 / SELECTED WORK` (`id="work"`)
  - `04 / GET IN TOUCH` (`id="contact"`)
  แต่ในเมนูนำทาง ([components/site-navigation.tsx:5-10](C:\Users\pgpla\Desktop\kaocode\components\site-navigation.tsx:5)) กลับมีลำดับหมายเลขเป็น:
  - `01 Home` (`#home`)
  - `02 About` (`#about`)
  - `03 Work` (`#work`)
  - `04 Contact` (`#contact`)
- **Why it is bad:** หมายเลขกำกับในเมนู (`02 About`) ไม่ตรงกับหมายเลขกำกับบนหน้าเว็บ (`01 / ABOUT`, `02 / CAPABILITIES`) สร้างความสับสนในเชิงโครงสร้างข้อมูล (Information Architecture) และผู้ใช้ไม่สามารถลิงก์ตรงไปยังส่วน Capabilities ได้
- **Recommended solution:** เพิ่ม `id="capabilities"` ให้กับ `<section className="capabilities">` และปรับเมนูนำทางกับหมายเลข Section ให้สอดคล้องตรงกันทั้งหมด (เช่น `00 / HOME`, `01 / ABOUT`, `02 / CAPABILITIES`, `03 / WORK`, `04 / CONTACT`)
- **Expected impact:** โครงสร้างสารบัญ (Index) ของเว็บไซต์มีความแม่นยำและสอดคล้องกัน 100%

### UFL-02: ทางตันในการสำรวจผลงาน (Dead-end Project Exploration) สำหรับโปรเจกต์ที่เป็นระบบปิด
- **Severity:** Medium
- **Problem:** ในส่วน Selected Work ([app/page.tsx:15-32](C:\Users\pgpla\Desktop\kaocode\app\page.tsx:15)):
  - โปรเจกต์ที่ 1 (Excel Converter) มีเพียงลิงก์ `"VIEW SOURCE"` ไปยัง GitHub แต่ไม่มี Live Demo หรือภาพรายละเอียดเชิงลึก
  - โปรเจกต์ที่ 2 (Pocky ERP) มี `source: null` ทำให้ไม่มีปุ่มหรือลิงก์ใดๆ ให้คลิกต่อเลย และแสดงเพียงกล่องข้อความจำลอง 4 กล่องใน `.erp-window`
- **Why it is bad:** ผู้ว่าจ้าง (Recruiter / Hiring Manager / Client) ที่สนใจระบบ Pocky ERP ซึ่งเป็นระบบที่มีความซับซ้อนและน่าสนใจมาก (Multi-role, OTP, Payroll, OCR) ไม่สามารถดูรายละเอียดสถาปัตยกรรม หน้าจอตัวอย่าง หรือ Case Study ต่อได้เลย ทำให้เสียโอกาสในการแสดงศักยภาพเชิงลึก
- **Recommended solution:**
  1. สำหรับโปรเจกต์ที่มีหลายภาพ (เช่น Excel Converter ที่มี `excel-mapping.png` อยู่แล้ว): เพิ่มปุ่มสลับดูภาพหน้าจอ (Interactive Preview Tabs) หรือ Modal ดูภาพขยาย
  2. สำหรับโปรเจกต์ระบบปิด (Pocky ERP): เพิ่มปุ่ม `"REQUEST ARCHITECTURE WALKTHROUGH"` หรือ `"INQUIRE ABOUT THIS SYSTEM"` ที่เชื่อมไปยังส่วน Contact พร้อมหัวข้ออีเมลอัตโนมัติ หรือแสดงแผนผัง System Architecture / Database Schema แบบย่อ
- **Expected impact:** เปลี่ยนจุดสิ้นสุดของการอ่าน (Dead-end) ให้กลายเป็นโอกาสในการสนทนาและจ้างงาน (Conversion Opportunity)

### UFL-03: ขาดข้อมูล Resume / CV และช่องทางโซเชียลมีเดียวิชาชีพ (เช่น LinkedIn)
- **Severity:** Medium
- **Problem:** เว็บไซต์พอร์ตโฟลิโอมีเพียงลิงก์ไปยัง GitHub และ Email เท่านั้น ไม่มีปุ่มดาวน์โหลด Resume/CV และไม่มีลิงก์ LinkedIn
- **Why it is bad:** ในกระบวนการสรรหาบุคลากร (Recruiting Workflow) ผู้คัดเลือกมักต้องการไฟล์ PDF Resume เพื่อส่งต่อให้ทีมพิจารณา หรือดูประวัติการทำงานบน LinkedIn การไม่มีลิงก์ดังกล่าวทำให้เกิดแรงเสียดทาน (Friction) ในขั้นตอนการตัดสินใจ
- **Recommended solution:** เพิ่มลิงก์ดาวน์โหลด Resume/CV และ LinkedIn ในส่วน Hero และส่วน Contact
- **Expected impact:** ตอบโจทย์กระบวนการทำงานของ Recruiter และเพิ่มโอกาสในการได้รับการติดต่อสัมภาษณ์

---

## 10. Technical Debt (หนี้ทางเทคนิคและสถาปัตยกรรมโค้ด)

### DEBT-01: มีไฟล์ Archive ขนาดใหญ่และชุดคอมโพเนนต์/ไลบรารีที่ไม่ได้ใช้งานจำนวนมากในโปรเจกต์
- **Severity:** High
- **Problem:**
  1. ในโฟลเดอร์หลักของโปรเจกต์มีไฟล์บีบอัดตกค้างอยู่ 2 ไฟล์: `weraphat-editorial-site.tar.gz` และ `weraphat-next-site.tar.gz`
  2. มีไฟล์ Lockfile ซ้ำซ้อนกัน 2 ระบบ คือ `bun.lock` และ `package-lock.json`
  3. ใน `components/ui/` มีคอมโพเนนต์ที่ถูกสร้างทิ้งไว้ถึง **58 ไฟล์** (เช่น `calendar.tsx`, `chart.tsx`, `sidebar.tsx`, `carousel.tsx`, `command.tsx`, `input-otp.tsx` ฯลฯ) และใน [package.json](C:\Users\pgpla\Desktop\kaocode\package.json) มีการติดตั้งไลบรารีหนักๆ เช่น `recharts`, `embla-carousel-react`, `react-day-picker`, `react-hook-form`, `drizzle-orm`, `vaul`, `cmdk` ทั้งที่เว็บไซต์จริงใน `app/page.tsx` เป็นหน้า Static Portfolio ที่เรียกใช้เพียง `button.tsx` และ `badge.tsx` เท่านั้น
  4. มีโค้ดระบบฐานข้อมูล (`db/`), ระบบ ChatGPT Auth (`app/chatgpt-auth.ts`), และระบบ Connectors (`lib/connector-*`, `components/connector-error.tsx`) ที่ไม่ได้ถูกใช้งานเลยในพอร์ตโฟลิโอนี้
- **Why it is bad:**
  - เพิ่มเวลาในการติดตั้งแพ็กเกจ (CI/CD Install Time), เวลาในการทำ Type-checking และ Linting
  - ไฟล์ `.tar.gz` ทำให้ขนาด Repository ใหญ่โดยไม่จำเป็น
  - Lockfile คู่ (`bun.lock` + `package-lock.json`) เสี่ยงต่อปัญหา Dependency Drift ระหว่างสภาพแวดล้อมการพัฒนาและการ Deploy
- **Recommended solution:**
  1. ลบไฟล์ `weraphat-editorial-site.tar.gz` และ `weraphat-next-site.tar.gz` ออกจากโปรเจกต์และเพิ่ม `*.tar.gz` ใน `.gitignore`
  2. เลือกใช้ Package Manager หลักเพียงตัวเดียว (ลบ `package-lock.json` หากใช้ Bun ตามที่ระบุใน `"packageManager": "bun@1.3.8"`)
  3. ลบ Dependencies และคอมโพเนนต์ใน `components/ui/` ที่ไม่ได้ใช้งานออกเมื่อไม่ได้อยู่ในแผนพัฒนาต่อ
- **Expected impact:** โครงสร้างโปรเจกต์สะอาดขึ้นมาก ลดขนาด `node_modules` กว่า 60% และทำให้การ Build / Lint รวดเร็วขึ้น

### DEBT-02: การกำหนด `:root` ซ้ำซ้อน 3 ครั้งใน 2 ไฟล์ CSS
- **Severity:** Medium
- **Problem:**
  - ครั้งที่ 1: [app/globals.css:21-54](C:\Users\pgpla\Desktop\kaocode\app\globals.css:21) กำหนดตัวแปรเริ่มต้นของ shadcn (`--background: #ffffff`, `--foreground: #171717` ฯลฯ)
  - ครั้งที่ 2: [app/globals.css:139-148](C:\Users\pgpla\Desktop\kaocode\app\globals.css:139) กำหนด `:root` ทับอีกครั้งที่ท้ายไฟล์ (`--background: #f1f0eb`, `--foreground: #151515`)
  - ครั้งที่ 3: [app/editorial.css:1-11](C:\Users\pgpla\Desktop\kaocode\app\editorial.css:1) กำหนด `:root` อีกชุด (`--paper: #f1f0eb`, `--ink: #151515`, `--muted: #85857f`) โดยที่ `--muted: #85857f` ใน `editorial.css` ไปเขียนทับ `--muted: #f5f5f5` (ซึ่งเดิมเป็นสีพื้นหลังใน shadcn แต่ถูกเปลี่ยนเป็นสีข้อความใน `editorial.css`!)
- **Why it is bad:** การใช้ชื่อตัวแปร `--muted` ซ้ำกันแต่คนละความหมาย (ใน shadcn `--muted` คือสีพื้นหลังอ่อน ส่วน `--muted-foreground` คือสีข้อความ แต่ใน `editorial.css` `--muted` คือสีข้อความเทา `#85857f`) ทำให้คอมโพเนนต์ใดๆ ของ shadcn ที่ใช้คลาส `bg-muted` ได้พื้นหลังสีเทาเข้มผิดเพี้ยนทันที
- **Recommended solution:** รวมการประกาศตัวแปร CSS ไว้ที่เดียว และแยก Namespace ของตัวแปร หรือผูกค่า `--background`, `--foreground`, `--muted`, `--muted-foreground` ให้ตรงตามความหมายของระบบ Design Token
- **Expected impact:** ขจัดปัญหาชื่อตัวแปร CSS ชนกัน และทำให้การใช้ Tailwind ร่วมกับ Custom CSS ทำงานได้อย่างถูกต้อง

### DEBT-03: ขาดข้อมูล Metadata เชิงลึกสำหรับ SEO, Open Graph และการแชร์ลงโซเชียลมีเดีย
- **Severity:** Medium
- **Problem:** ใน [app/layout.tsx:5-8](C:\Users\pgpla\Desktop\kaocode\app\layout.tsx:5) กำหนด `metadata` ไว้เพียง `title` และ `description` พื้นฐาน ไม่มี `openGraph`, `twitter`, `metadataBase`, `icons`, หรือ `robots`
- **Why it is bad:** เมื่อแชร์ลิงก์พอร์ตโฟลิโอไปยัง LinkedIn, X (Twitter), Discord, หรือ LINE จะไม่มีภาพ Preview (OG Image) และข้อมูลสรุปที่สวยงามปรากฏขึ้น ลดความน่าเชื่อถือและความน่าคลิกของลิงก์พอร์ตโฟลิโอ
- **Recommended solution:** เพิ่มข้อมูล `openGraph`, `twitter`, `icons: { icon: "/favicon.svg" }` และสร้างภาพ Open Graph (`opengraph-image.tsx` หรือไฟล์ภาพใน `public/`) ใน `app/layout.tsx`
- **Expected impact:** ลิงก์พอร์ตโฟลิโอแสดงการ์ดตัวอย่างที่สวยงามและเป็นมืออาชีพเมื่อถูกแชร์ในทุกแพลตฟอร์ม

---

## แผนผังการดำเนินงานเรียงตามลำดับความสำคัญ (Implementation Roadmap)

### Phase 1: Critical & High Priority (แก้ไขปัญหาวิกฤต การเข้าถึง และการนำทางหลัก)
1. **[A11Y-01] แก้ไขระบบ `.reveal` Animation Fallback & LCP:**
   - นำ `.reveal` ออกจากส่วน Hero Above-the-fold และทำ Progressive Enhancement เพื่อไม่ให้หน้าเว็บว่างเปล่าหาก JS ยังไม่ทำงาน
2. **[A11Y-02 & UX-02] ปรับปรุงระบบ Full-screen Menu ให้สมบูรณ์:**
   - เพิ่มการปิดด้วยปุ่ม `Escape`, จัดการ Focus Trap / `inert` บน `<main>`, และสลับข้อความปุ่มเป็น `MENU` / `CLOSE`
3. **[UI-01 & UX-01] ปรับปรุง `.site-header` ให้เป็น Fixed Navigation และปรับสีเมื่อเปิดเมนู:**
   - เปลี่ยน Header/Menu button เป็น `position: fixed` และสลับสี `.brand` กับ `.menu-button` ให้มองเห็นชัดเจนบนพื้นหลังเมนูสีดำ
4. **[RES-01] แก้ไขปัญหา `<h1>` ล้นคอลัมน์ในส่วน Hero บนหน้าจอขนาดกลาง:**
   - ปรับ `white-space` และ `clamp()` ของ `.hero h1` รวมถึง Grid Breakpoint ไม่ให้ข้อความทับรูปโปรไฟล์
5. **[A11Y-03 & TYP-01] ปรับปรุง Color Contrast และขนาดตัวอักษรขั้นต่ำ:**
   - ปรับเฉดสีเทาบนพื้นสว่างและพื้นมืดให้ผ่านเกณฑ์ WCAG 2.1 AA (>= 4.5:1) และเพิ่มขนาดฟอนต์จาก `7px–9px` ขึ้นเป็น `11px–12px`

### Phase 2: Medium Priority (ยกระดับ UX, User Flow, Typography และความสม่ำเสมอของดีไซน์)
6. **[UFL-01] ปรับโครงสร้างสารบัญและ Anchor ID ให้ตรงกันทั้งหมด:**
   - เพิ่ม `id="capabilities"` และจัดลำดับหมายเลขในเมนูให้ตรงกับหมายเลข Section บนหน้าเว็บ
7. **[UFL-02 & CMP-03] เพิ่มความลึกในการสำรวจผลงาน (Project Exploration):**
   - นำภาพ `excel-mapping.png` มาแสดงเพิ่มเติมในโปรเจกต์ที่ 1 และเพิ่มปุ่ม Call-to-Action สอบถามรายละเอียดสถาปัตยกรรมสำหรับโปรเจกต์ที่ 2 (Pocky ERP)
8. **[UX-04 & UFL-03] ปรับปรุงช่องทางการติดต่อและข้อมูลสำหรับผู้ว่าจ้าง:**
   - เพิ่มฟังก์ชัน Copy Email, ปรับป้ายลิงก์ Social ในส่วน Hero ให้ชัดเจน และเพิ่มช่องทาง LinkedIn / Resume
9. **[UI-02, VIS-01, VIS-02 & DEBT-02] จัดระเบียบ Design Tokens และ Hover States:**
   - รวมศูนย์ตัวแปรสีใน `:root` แก้ปัญหา `--muted` ชนกัน แก้สีตัวอักษรเมื่อ Hover การ์ด `.cap` และเพิ่ม Hover feedback ให้ลิงก์ทุกจุด
10. **[TYP-02 & TYP-03] ปรับปรุงการโหลดฟอนต์และระยะห่างบรรทัด:**
    - เปลี่ยนไปใช้ `next/font/google` และปรับ `line-height` ของหัวข้อในส่วน Contact ไม่ให้ตัวอักษรซ้อนทับกัน
11. **[RES-02, RES-03 & LAY-01] เก็บรายละเอียด Responsive และจอ Ultra-wide:**
    - เพิ่ม `overflow-y: auto` ใน `.menu-panel`, ป้องกัน `.orbit-label` ล้นขอบจอ, และเพิ่ม `max-width` ควบคุมคอนเทนเนอร์บนจอใหญ่
12. **[UX-03] ปรับจูนอนิเมชัน `TypedRole`:**
    - หยุดการกะพริบของเคอร์เซอร์หลังพิมพ์จบ และแสดงข้อความทันทีเมื่อเปิดโหมด `prefers-reduced-motion`

### Phase 3: Low Priority & Technical Debt Cleanup (จัดระเบียบสถาปัตยกรรมโค้ดและ SEO)
13. **[DEBT-03] เพิ่มข้อมูล SEO & Open Graph Metadata:**
    - ตั้งค่า `openGraph`, `twitter`, `icons` ใน `app/layout.tsx`
14. **[CMP-01 & CMP-02] Refactor คอมโพเนนต์ `ScrollEffects` และแยกชั้นข้อมูล:**
    - เปลี่ยนจากการใช้ `document.querySelectorAll` มาเป็น React Refs/Hooks และแยกข้อมูลพอร์ตโฟลิโอออกจาก View
15. **[UI-03, RES-04 & LAY-02] ปรับแต่งรายละเอียด Visual ย่อย:**
    - ปรับพื้นหลัง `.project-stamp`, ปรับความสูง `.project-visual` บนมือถือ และลบคลาส Tailwind ที่ซ้ำซ้อนกับ Custom CSS
16. **[DEBT-01] ทำความสะอาดโปรเจกต์ (Repository & Dependency Cleanup):**
    - ลบไฟล์ `.tar.gz`, จัดการ Lockfile ให้เหลือระบบเดียว และนำ Dependencies/UI components ที่ไม่ได้ใช้งานออก
