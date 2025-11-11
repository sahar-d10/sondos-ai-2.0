# إعداد Google Apps Script - خطوات بسيطة

## الشيت الخاص بك
رابط الشيت: https://docs.google.com/spreadsheets/d/1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80/edit?usp=sharing

---

## الخطوة 1: تجهيز الشيت

1. افتح الشيت من الرابط أعلاه
2. في الصف الأول، تأكد من وجود هذه العناوين:
   - العمود A: **Timestamp**
   - العمود B: **Name**
   - العمود C: **Phone**

---

## الخطوة 2: إنشاء Apps Script

1. في الشيت، اضغط على **Extensions** (الإضافات) → **Apps Script**
2. احذف أي كود موجود في المحرر
3. انسخ والصق الكود التالي:

```javascript
// رقم الشيت الخاص بك (محدث تلقائياً)
const SHEET_ID = '1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80';
const SHEET_NAME = 'Sheet1';
const EMAIL_RECIPIENT = 'rania.t@d10.sa';

function doPost(e) {
  try {
    // استقبال البيانات من الموقع
    const data = JSON.parse(e.postData.contents);
    
    // فتح الشيت
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // الوقت والتاريخ
    const timestamp = new Date();
    
    // إضافة صف جديد بالبيانات
    sheet.appendRow([
      timestamp,
      data.name || '',
      data.phone || ''
    ]);
    
    // إرسال بريد إلكتروني
    MailApp.sendEmail({
      to: EMAIL_RECIPIENT,
      subject: '🔔 طلب تجربة مجانية جديد - Sondos AI',
      body: `تم استلام طلب تجربة مجانية جديد:

📝 الاسم: ${data.name || 'غير متوفر'}
📱 الجوال: ${data.phone || 'غير متوفر'}
🕐 الوقت: ${timestamp}

---
رسالة تلقائية من موقع Sondos AI`
    });
    
    // إرجاع رسالة نجاح
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'success',
        message: 'تم الحفظ والإرسال بنجاح'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('خطأ: ' + error.toString());
    
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// دالة اختبار (اختياري)
function testDoPost() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'اختبار',
        phone: '+966501234567',
        timestamp: new Date().toISOString()
      })
    }
  };
  
  const result = doPost(testData);
  Logger.log(result.getContent());
}
```

4. احفظ المشروع (اضغط على أيقونة القرص 💾 أو Ctrl+S)

---

## الخطوة 3: نشر كـ Web App

1. في محرر Apps Script، اضغط على **Deploy** → **New deployment**
2. اضغط على أيقونة الترس ⚙️ بجانب "Select type"
3. اختر **"Web app"**
4. اضبط الإعدادات:
   - **Description**: "معالج نموذج التجربة المجانية"
   - **Execute as**: **Me** (بريدك الإلكتروني)
   - **Who has access**: **Anyone** ⚠️ مهم جداً!
5. اضغط **Deploy**
6. قد يطلب منك منح الأذونات:
   - اضغط **Review permissions**
   - اختر حسابك في Google
   - اضغط **Advanced** → **Go to [اسم المشروع] (unsafe)**
   - اضغط **Allow**
7. **انسخ رابط Web App URL** - سيكون مثل:
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```

⚠️ **مهم جداً: احتفظ بهذا الرابط!**

---

## الخطوة 4: تحديث الموقع

بعد الحصول على رابط Web App، أرسله لي وسأقوم بتحديث الموقع تلقائياً.

أو يمكنك التحديث بنفسك:
1. افتح ملف: `client/src/pages/FreeTrial.tsx`
2. ابحث عن السطر 16:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'
   ```
3. استبدل `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` برابط Web App الخاص بك

---

## الخطوة 5: اختبار

1. ادخل على `/free-trial` في الموقع
2. املأ النموذج واضغط إرسال
3. تحقق من:
   - ✅ ظهور رسالة النجاح
   - ✅ ظهور البيانات في الشيت
   - ✅ وصول بريد إلكتروني إلى rania.t@d10.sa

---

## حل المشاكل

### إذا لم يتم الإرسال:
- تأكد من رابط Web App صحيح
- تأكد من اختيار "Anyone" في إعدادات النشر

### إذا لم تظهر البيانات في الشيت:
- تأكد من أن اسم الشيت هو "Sheet1"
- تحقق من لوقات الأخطاء في Apps Script: **Executions** tab

### إذا لم يصل البريد الإلكتروني:
- تحقق من مجلد Spam
- تأكد من منح الأذونات للسكريبت

---

**جاهز للتجربة! 🚀**

بعد إكمال هذه الخطوات، سيعمل النموذج بشكل كامل ويحفظ جميع الطلبات في الشيت ويرسل إشعارات بالبريد.
