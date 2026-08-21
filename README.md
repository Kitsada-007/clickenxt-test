# ClickNext Front-End Assignment (Deposit & Withdraw System)

เว็บแอปพลิเคชันระบบจำลองการทำธุรกรรม ฝาก-ถอนเงิน และตรวจสอบประวัติธุรกรรม พัฒนาด้วย **Vue 3**, **TypeScript**, **Pinia**, และ **Bootstrap 5** ตามโจทย์ Assignment ClickNext

---

##  ฟีเจอร์หลัก (Features)

### 1. ระบบเข้าสู่ระบบ (Authentication & Validation)
- ตรวจสอบรูปแบบอีเมล (Email Regex Validation)
- ตรวจสอบความถูกต้องของรหัสผ่าน ($\ge 6$ ตัวอักษร)
- จัดการสถานะการเข้าสู่ระบบผ่าน `localStorage` (แยกจาก Store ตามข้อกำหนด)
- **เมื่อ Refresh หน้าจอ จะไม่หลุดจากระบบ (Session Persistence)** พร้อม Navigation Guard ป้องกันการเข้าถึงหน้าที่ต้องล็อกอิน
- ปุ่ม **Logout** และแสดงอีเมลผู้ใช้บน Navbar

### 2. เมนูทำธุรกรรม ฝาก-ถอน (Deposit / Withdraw)
- แสดงยอดเงินคงเหลือแบบ Realtime (เริ่มต้น 1,000,000 บาท)
- ปุ่มเลือก **ฝากเงิน** (สีเขียว) / **ถอนเงิน** (สีแดง)
- ช่องกรอกจำนวนเงิน ป้องกันการกรอกตัวอักษร รับเฉพาะตัวเลข **0 - 100,000 บาท**
- **ปุ่มลัดเลือกจำนวนเงิน (Quick Amount Presets)** เช่น `+500`, `+1,000`, `+5,000`, `+10,000`, `+50,000`, `+100,000` และปุ่มล้างค่า
- **Modal Confirm** ยืนยันก่อนทำรายการธุรกรรม
- ระบบตรวจสอบป้องกันการถอนเงินเกินยอดเงินคงเหลือ

### 3. เมนูประวัติรายการธุรกรรม (Transaction History)
- **การ์ดสรุปภาพรวม (Summary Cards)**: ยอดฝากรวม, ยอดถอนรวม, จำนวนรายการทั้งหมด
- **ตัวกรองประเภทรายการ (Filter Type)**: เลือกแสดง `ทั้งหมด`, `เฉพาะฝาก`, หรือ `เฉพาะถอน`
- ตารางแสดงประวัติ (Datetime, Amount, Status, Email, Action) พร้อมการแบ่งหน้า (Pagination)
- **การแก้ไขข้อมูล (Edit Modal)**: แสดง Modal พร้อมค่าเดิม สามารถแก้ไขจำนวนเงินได้ (0 - 100,000 บาท)
- **การลบข้อมูล (Delete Confirm Modal)**: แสดง Modal ยืนยัน 'ยืนยัน' หรือ 'ยกเลิก'
- **คำนวณยอดเงินคงเหลือใหม่อัตโนมัติ (Balance Recalculation)** เมื่อมีการเพิ่ม, แก้ไข หรือลบรายการ พร้อมตรวจสอบไม่ให้ยอดเงินติดลบ

### 4. การแสดงผลและ Responsive Design
- ออกแบบโครงสร้างแยกฝั่งซ้าย (เมนู) และฝั่งขวา (หน้าต่างแสดงผล)
- รองรับการใช้งานทั้งบน **Desktop (PC)** และ **Mobile** (มี Hamburger Menu เปิด Offcanvas Drawer)
- รองรับ **Dynamic Document Title** ตามแต่ละหน้า

---

## เทคโนโลยีที่ใช้ (Tech Stack)

- **Framework**: Vue 3 (Composition API, `<script setup lang="ts">`)
- **Language**: TypeScript 6
- **State Management**: Pinia 4
- **Routing**: Vue Router 5 (Hash Mode)
- **Styling**: Bootstrap 5.3.8
- **Build Tool**: Vite 8
- **Unit Testing**: Vitest 4 + Happy-DOM
- **Containerization**: Docker + Nginx Alpine (Multi-stage build)

---

---

## วิธีการติดตั้งและรันโปรเจกต์ (Installation & Run)

### วิธีที่ 1: รันผ่าน Node.js (Local)

1. **ติดตั้ง Dependencies**:
   ```bash
   npm install
   ```

2. **รันโหมด Development (Hot-Reload)**:
   ```bash
   npm run dev
   ```
---

### วิธีที่ 2: รันผ่าน Docker (Container)

1. **Build & Run ด้วย Docker Compose**:
   ```bash
   docker compose up --build -d
   ```
   เข้าใช้งานผ่านเว็บเบราว์เซอร์ที่: **`http://localhost:8080`**

2. **หรือ Build & Run ด้วย Docker CLI ปกติ**:
   ```bash
   # Build image
   docker build -t clicknext-app .

   # Run container
   docker run -d -p 8080:80 --name clicknext-container clicknext-app
   ```

3. **คำสั่งหยุดการทำงาน**:
   ```bash
   docker compose down
   ```
