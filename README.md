# 🦁 Animal Word Safari

**เกมทบทวนภาษาอังกฤษ · ภาษาไทย · คณิตศาสตร์ · ดนตรี สำหรับเด็ก ป.2**

A colourful educational game for Primary 2 students covering English, Thai language, Mathematics (Division), and Music. Includes spelling, phonics, grammar, reading, Thai syllables, consonant clusters, division fact families, grouping, word problems, piano, listening games, collectible cartoon heroes, and a city builder.

---

## ✨ Features

- **English**: Word Builder, Sound Safari (phonics), Sight Word Splash, Grammar Jungle, Story Nest
- **ภาษาไทย**: นับพยางค์, ชนิดของคำ, คำควบกล้ำ & อักษรนำ, การันต์ & คำพ้อง, อ่านจับใจความ
- **คณิตศาสตร์ (Unit 9 Division)**: Fact Family, How Many Groups?, Division Facts, Word Problems, × and ÷ Friends
- **ดนตรี**: เปียโนน้อย, นักสืบเสียง, เครื่องดนตรี, เล่นเพลง
- ตัวละคร 6 แบบ + แต่งตัว + พลังพิเศษ
- สร้างเมืองของตัวเอง (City Builder)
- **ใหม่:** ⏱️ Safari Rush (60 วินาที ทุกวิชา คอมโบ ตอบผิดเสียเวลา 5 วินาที)
- **ใหม่:** 🎯 ภารกิจวันนี้ (6 ข้อ เหมือนกันทุกเครื่อง เปลี่ยนใหม่ทุกวัน) + เล่นต่อเนื่องรับดาวโบนัส
- **ใหม่:** 🔥 คอมโบ ดอกไม้ไฟ และ 👑 มงกุฎ (ตอบถูกครั้งแรกทุกข้อ ได้ดาวโบนัส +1)
- **ใหม่:** ☁️ บันทึกดาวออนไลน์ เล่นต่อได้ทุกเครื่องด้วยรหัสผู้เล่น
- ผู้ปกครองเพิ่มคำศัพท์และคำถามเองได้ (Parents menu)
- รองรับโหมดมืด / แสง
- ทำงานออฟไลน์ได้ (PWA)

---

## ☁️ บันทึกดาวออนไลน์ (ตั้งค่าครั้งเดียว ฟรี)

ใช้ Google Sheet เป็นที่เก็บข้อมูล ผ่าน Google Apps Script

1. สร้าง Google Sheet ใหม่ → เมนู **Extensions → Apps Script**
2. ลบโค้ดเดิม วางโค้ดจากไฟล์ `Code.gs` → กด Save
3. กด **Deploy → New deployment** → เลือกประเภท **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. กด Deploy → อนุญาตสิทธิ์ → คัดลอก **Web app URL** (ลงท้าย `/exec`)
5. เปิดเกม → **Parents** → วาง URL → กด **บันทึก URL** → กด **สร้างรหัสใหม่**
6. จดรหัส (เช่น `ABCD-EFGH-JKLM`) ไปกรอกในเครื่องอื่น: **Parents → ใส่รหัส → เชื่อมต่อ**

> อยากให้ทุกเครื่องไม่ต้องวาง URL เอง: เปิด `index.html` แล้วใส่ URL ที่ `const CLOUD_DEFAULT = ''`
> ถ้าแก้โค้ด Apps Script ภายหลัง ต้อง Deploy → Manage deployments → New version ใหม่ทุกครั้ง
> รหัสผู้เล่นทำหน้าที่เหมือนรหัสผ่าน อย่าแชร์ให้คนอื่น

---

## 🚀 วิธีใช้บน GitHub Pages (แนะนำ)

1. สร้าง Repository ใหม่บน GitHub (เช่น `animal-word-safari`)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้นไป (หรือใช้ Git)
3. ไปที่ **Settings → Pages**
4. เลือก Source เป็น **Deploy from a branch** → เลือก `main` และ `/ (root)`
5. รอสักครู่ แล้วเข้าเว็บที่ GitHub ให้มา เช่น  
   `https://yourusername.github.io/animal-word-safari/`

### ติดตั้งเป็นแอปบนมือถือ
- เปิดลิงก์ด้านบนด้วย **Chrome** (Android) หรือ **Safari** (iOS)
- กดเมนู → **Add to Home screen** / **เพิ่มไปยังหน้าจอโฮม**
- แอปจะมีไอคอนและเปิดแบบเต็มจอ

---

## 📱 ทำเป็นไฟล์ APK (Android)

### วิธีง่าย (ไม่ต้องเขียนโค้ด)
1. ไปที่ [PWABuilder.com](https://www.pwabuilder.com)
2. ใส่ลิงก์ GitHub Pages ของคุณ
3. เลือก **Package for stores** → Android
4. ดาวน์โหลด APK / AAB

หรือใช้เครื่องมือ HTML-to-APK อื่น ๆ โดยอัปโหลดไฟล์ `index.html` + โฟลเดอร์ `icons`

---

## 📁 โครงสร้างไฟล์

```
animal-word-safari/
├── index.html          ← เกมหลัก
├── manifest.json       ← PWA manifest
├── sw.js               ← Service Worker (ออฟไลน์)
├── Code.gs             ← (วางใน Apps Script ไม่ต้องอัปโหลดขึ้น GitHub ก็ได้)
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   ├── apple-touch-icon.png
│   ├── favicon-32.png
│   └── favicon-16.png
└── README.md
```

---

## 🛠️ เพิ่มเนื้อหาใหม่

### วิธีที่ 1: จากในเกม (ง่ายที่สุด)
เข้าเมนู **Parents** แล้วเพิ่มคำศัพท์ / ประโยค / คำถาม grammar ได้เลย  
(ข้อมูลจะถูกเก็บในเครื่องของเด็ก)

### วิธีที่ 2: แก้ไขในโค้ด (ถาวร)
เปิดไฟล์ `index.html` แล้วค้นหาส่วน `const PACK = {`  
เพิ่มคำศัพท์ใน `spelling`, `hfw`, `grammar` หรือส่วนภาษาไทย / ดนตรีตามรูปแบบเดิม

---

## 🎨 ไอคอน

ไอคอนถูกออกแบบใหม่ให้ทันสมัย เป็นสไตล์การ์ตูนซาฟารีน่ารัก เหมาะกับเด็ก  
สามารถเปลี่ยนไอคอนได้โดยแทนที่ไฟล์ในโฟลเดอร์ `icons/`

---

Made with ❤️ for young learners  
Primary 2 · AEP · Thai Curriculum (ท12101)
