# 🔧 إصلاح مشكلة عدم وصول البيانات إلى Google Sheet

## 📋 المشكلة:
عند تعبئة نموذج التجربة المجانية من الموقع، تظهر رسالة النجاح لكن البيانات **لا تصل إلى Google Sheet**.

## ✅ الحل:
تم تحديث الكود ليستخدم **GET request** بدلاً من POST لتوافق أفضل مع Google Apps Script.

---

## 🔄 خطوات التطبيق:

### **الخطوة 1: تحديث Google Apps Script** (3 دقائق)

1. **افتح Google Sheet:**
   - Sheet ID: `1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80`
   - Sheet Name: `Sondos AI - Free Trial Requests`

2. **افتح Apps Script:**
   - في Google Sheet، اذهب إلى: **Extensions** → **Apps Script**

3. **حدّث الكود:**
   - احذف **كل الكود القديم** في Apps Script
   - افتح ملف `GOOGLE_APPS_SCRIPT_WORKING.js` في مجلد المشروع
   - انسخ **كل الكود** منه
   - الصق في Apps Script
   - اضغط **Save** (💾 أو Ctrl+S)

---

### **الخطوة 2: اختبار الكود الجديد** (1 دقيقة)

1. **في Apps Script:**
   - من القائمة المنسدلة في الأعلى، اختر: **`testDoGet`**
   - اضغط **Run** (▶️)

2. **تحقق من Execution log:**
   - يجب أن ترى:
     ```
     🧪 ===== اختبار GET =====
     === بداية doGet ===
     Parameters: {"name":"اختبار GET","phone":"+966501234567"}
     📥 الاسم: اختبار GET
     📱 الجوال: +966501234567
     ✅ الشيت موجود
     ✅ تم إضافة الصف
     ✅ تم إرسال البريد
     === نهاية doGet - نجح ===
     ✅✅✅ نجح! تحقق من الشيت والبريد ✅✅✅
     ```

3. **تحقق من Google Sheet:**
   - يجب أن ترى صف جديد:
     | Timestamp | Name | Phone |
     |-----------|------|-------|
     | [تاريخ ووقت] | اختبار GET | +966501234567 |

4. **تحقق من البريد:**
   - يجب أن يصل إشعار إلى `rania.t@d10.sa`

✅ **إذا نجح الاختبار** → تابع إلى الخطوة 3  
❌ **إذا فشل** → راجع الكود مرة أخرى

---

### **الخطوة 3: إعادة نشر Web App** (2 دقيقة)

⚠️ **مهم جداً:** يجب عمل **New version** حتى تظهر التحديثات!

1. **في Apps Script:**
   - اضغط **Deploy** → **Manage deployments**

2. **تحديث Deployment:**
   - اضغط أيقونة القلم ✏️ (Edit) بجانب deployment الحالي
   - في **"Version"**: اختر **New version** ✅
   - **لا تختر "Latest"** - اختر **New version**
   - اضغط **Deploy**

3. **تحقق من الرسالة:**
   - يجب أن تظهر رسالة: "This project has been deployed as a web app"
   - الـ URL سيبقى نفسه:
     ```
     https://script.google.com/macros/s/AKfycbxm1GkaEb2qH8mxb2Q0JxPPM6fL8rb4wp04nlNCyqw1XWRtYzbJqdhMiz5LVAeRABhG/exec
     ```

---

### **الخطوة 4: اختبار من الموقع** (2 دقيقة)

1. **افتح الموقع:**
   - اذهب إلى: `/free-trial`

2. **املأ النموذج:**
   - **الاسم**: اختبار من الموقع
   - **الجوال**: +966501234567
   - اضغط **"إرسال الطلب"**

3. **يجب أن ترى:**
   - رسالة "تم استلام طلبك بنجاح!"
   - زر "اتصل الآن"

4. **تحقق من Google Sheet:**
   - يجب أن ترى صف جديد فوراً!
   - | Timestamp | Name | Phone |
     |-----------|------|-------|
     | [الآن] | اختبار من الموقع | +966501234567 |

5. **تحقق من البريد:**
   - يجب أن يصل إشعار إلى `rania.t@d10.sa`

---

## 🔍 التغييرات التقنية:

### Frontend (FreeTrial.tsx):
**قبل:**
```javascript
// POST request with JSON body
fetch(URL, {
  method: 'POST',
  mode: 'no-cors',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, phone })
})
```

**بعد:**
```javascript
// GET request with query parameters
const params = new URLSearchParams({ name, phone })
fetch(`${URL}?${params.toString()}`, {
  method: 'GET',
  mode: 'no-cors'
})
```

### Backend (Google Apps Script):
**أضيف:**
- دالة `doGet(e)` - لاستقبال GET requests
- استقبال البيانات من `e.parameter.name` و `e.parameter.phone`
- دالة `testDoGet()` - لاختبار GET requests

---

## ❓ استكشاف الأخطاء:

### ❌ المشكلة: لا تزال البيانات لا تصل
**الحل:**
1. تأكد من أنك عملت **New version** عند إعادة النشر
2. جرب حذف الـ deployment القديم وإنشاء deployment جديد:
   - **Deploy** → **Manage deployments**
   - اضغط "Archive" على الـ deployment القديم
   - اضغط **New deployment**
   - **Type**: Web app
   - **Execute as**: Me
   - **Who has access**: Anyone
   - اضغط **Deploy**
   - انسخ الـ URL الجديد وحدّثه في `FreeTrial.tsx`

### ❌ المشكلة: Execution log فارغ
**الحل:**
1. تحقق من أنك اخترت `testDoGet` من القائمة
2. امنح الأذونات إذا طُلب منك ذلك
3. شغّل الاختبار مرة أخرى

### ❌ المشكلة: خطأ "الشيت غير موجود"
**الحل:**
1. تحقق من اسم الشيت في Google Sheet
2. إذا كان الاسم مختلف، عدّل في Apps Script:
   ```javascript
   const SHEET_NAME = 'الاسم_الصحيح_من_الشيت';
   ```

---

## ✅ قائمة التحقق النهائية:

- [ ] تم تحديث Apps Script بالكود الجديد
- [ ] اختبار `testDoGet()` نجح
- [ ] ظهر صف جديد في Google Sheet
- [ ] وصل بريد إلكتروني إلى rania.t@d10.sa
- [ ] تم عمل **New version** عند إعادة النشر
- [ ] اختبار النموذج من الموقع نجح
- [ ] البيانات تظهر في Google Sheet من الموقع

---

## 📊 مثال على البيانات الصحيحة:

| Timestamp | Name | Phone |
|-----------|------|-------|
| 11/11/2025 11:05 | اختبار سندس | 966501234567 |
| 11/11/2025 11:10 | اختبار GET | +966501234567 |
| 11/11/2025 11:15 | اختبار من الموقع | +966501234567 |
| 11/11/2025 11:20 | أحمد محمد | 0501234567 |

---

## 🎯 النتيجة المتوقعة:

بعد اتباع جميع الخطوات:
- ✅ النموذج في الموقع يعمل بشكل كامل
- ✅ البيانات تُحفظ تلقائياً في Google Sheet
- ✅ البريد الإلكتروني يُرسل فوراً
- ✅ النظام جاهز 100% للاستخدام الفعلي

---

**آخر تحديث:** 11 نوفمبر 2025  
**الحالة:** تم إصلاح المشكلة - جاهز للاختبار
