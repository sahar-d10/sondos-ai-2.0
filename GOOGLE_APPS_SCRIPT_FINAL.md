# Google Apps Script - الكود النهائي المُحسّن

## ⚠️ المشكلة:
الكود يعمل بدون أخطاء لكن لا يضيف بيانات إلى الشيت.

## ✅ الحل:

### **الخطوة 1: تحديث الكود الكامل**

في Apps Script، احذف كل الكود واستبدله بهذا:

```javascript
// إعدادات الشيت
const SHEET_ID = '1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80';
const SHEET_NAME = 'Sondos AI - Free Trial Requests';
const EMAIL_RECIPIENT = 'rania.t@d10.sa';

function doPost(e) {
  try {
    Logger.log('=== بداية doPost ===');
    
    // التحقق من وجود البيانات
    if (!e || !e.postData || !e.postData.contents) {
      Logger.log('❌ لا توجد بيانات POST');
      return ContentService
        .createTextOutput(JSON.stringify({ 
          status: 'error',
          message: 'لا توجد بيانات في الطلب'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // استقبال البيانات
    const data = JSON.parse(e.postData.contents);
    Logger.log('📥 البيانات المستلمة: ' + JSON.stringify(data));
    
    // فتح الشيت
    Logger.log('🔍 البحث عن الشيت: ' + SHEET_NAME);
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      Logger.log('❌ لم يتم العثور على الشيت!');
      Logger.log('الشيتات المتاحة: ' + spreadsheet.getSheets().map(s => s.getName()).join(', '));
      throw new Error('لم يتم العثور على الشيت: ' + SHEET_NAME);
    }
    
    Logger.log('✅ تم العثور على الشيت');
    
    // الوقت والتاريخ
    const timestamp = new Date();
    Logger.log('⏰ الوقت: ' + timestamp);
    
    // إضافة صف جديد
    const rowData = [
      timestamp,
      data.name || '',
      data.phone || ''
    ];
    Logger.log('📝 البيانات للإضافة: ' + JSON.stringify(rowData));
    
    sheet.appendRow(rowData);
    Logger.log('✅ تم إضافة الصف بنجاح');
    
    // إرسال بريد إلكتروني
    Logger.log('📧 إرسال البريد إلى: ' + EMAIL_RECIPIENT);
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
    Logger.log('✅ تم إرسال البريد بنجاح');
    
    Logger.log('=== نهاية doPost - نجح ===');
    
    // إرجاع رسالة نجاح
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'success',
        message: 'تم الحفظ والإرسال بنجاح'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('❌ خطأ: ' + error.toString());
    Logger.log('Stack trace: ' + error.stack);
    
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// دالة اختبار محسّنة مع لوقات تفصيلية
function testDoPost() {
  Logger.log('🧪 ===== بداية الاختبار =====');
  
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'اختبار من Apps Script',
        phone: '+966501234567'
      })
    }
  };
  
  Logger.log('📤 إرسال بيانات الاختبار...');
  const result = doPost(testData);
  
  Logger.log('📥 النتيجة: ' + result.getContent());
  
  // تحقق من النتيجة
  const response = JSON.parse(result.getContent());
  if (response.status === 'success') {
    Logger.log('✅✅✅ الاختبار نجح بنجاح! ✅✅✅');
    Logger.log('📋 تحقق من:');
    Logger.log('   1. Google Sheet - يجب أن ترى صف جديد');
    Logger.log('   2. البريد rania.t@d10.sa - يجب أن يصل إشعار');
  } else {
    Logger.log('❌❌❌ الاختبار فشل! ❌❌❌');
    Logger.log('الخطأ: ' + response.message);
  }
  
  Logger.log('🧪 ===== نهاية الاختبار =====');
}

// دالة للتحقق من الشيتات المتاحة
function listSheets() {
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  const sheets = spreadsheet.getSheets();
  
  Logger.log('📊 الشيتات المتاحة في هذا الملف:');
  sheets.forEach((sheet, index) => {
    Logger.log(`  ${index + 1}. "${sheet.getName()}"`);
  });
  
  Logger.log('\n📝 اسم الشيت في الكود: "' + SHEET_NAME + '"');
  
  const targetSheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (targetSheet) {
    Logger.log('✅ الشيت المطلوب موجود!');
  } else {
    Logger.log('❌ الشيت المطلوب غير موجود!');
  }
}
```

---

## 📋 خطوات التطبيق بالترتيب:

### **1️⃣ تحديث الكود:**
1. في Apps Script، احذف **كل الكود القديم**
2. الصق الكود الجديد أعلاه
3. اضغط **Save** (💾)

### **2️⃣ تحقق من اسم الشيت:**
1. في القائمة المنسدلة في الأعلى، اختر **`listSheets`**
2. اضغط **Run** (▶️)
3. انظر إلى **Execution log**
4. ستجد قائمة بجميع الشيتات المتاحة

**مهم:** إذا كان اسم الشيت الفعلي مختلف (مثلاً "Sheet1")، عدّل السطر 3:
```javascript
const SHEET_NAME = 'Sheet1';  // استخدم الاسم الصحيح
```

### **3️⃣ اختبر الدالة:**
1. في القائمة المنسدلة، اختر **`testDoPost`**
2. اضغط **Run** (▶️)
3. انظر إلى **Execution log** - ستجد تفاصيل كاملة عن كل خطوة:
   - 📥 البيانات المستلمة
   - 🔍 البحث عن الشيت
   - ✅ تم العثور على الشيت
   - 📝 البيانات للإضافة
   - ✅ تم إضافة الصف بنجاح
   - 📧 إرسال البريد
   - ✅✅✅ الاختبار نجح بنجاح!

### **4️⃣ تحقق من النتائج:**
1. **افتح Google Sheet** - يجب أن ترى صف جديد في الصف 2:
   - Column A: التاريخ والوقت
   - Column B: اختبار من Apps Script
   - Column C: +966501234567

2. **افتح البريد rania.t@d10.sa** - يجب أن تجد إشعار

---

## 🔍 إذا ظهرت أخطاء في Execution log:

### ❌ "لم يتم العثور على الشيت"
**الحل:** الشيت الفعلي اسمه مختلف
1. شغّل `listSheets` لرؤية الأسماء المتاحة
2. استخدم الاسم الصحيح في `SHEET_NAME`

### ❌ "Exception: You do not have permission"
**الحل:** لم تمنح الأذونات
1. أعد تشغيل `testDoPost`
2. اضغط **Review permissions**
3. امنح جميع الأذونات

---

## ✅ بعد نجاح الاختبار:

**أعد نشر Web App:**
1. اضغط **Deploy** → **Manage deployments**
2. اضغط أيقونة القلم ✏️
3. في "Version": اختر **New version**
4. اضغط **Deploy**
5. انسخ الرابط (سيكون نفس الرابط القديم أو جديد)

**اختبر من الموقع:**
1. افتح `/free-trial`
2. املأ النموذج
3. اضغط إرسال
4. تحقق من الشيت والبريد

---

## 💡 نصيحة:
بعد كل تعديل في الكود، يجب إنشاء **New version** عند النشر حتى تظهر التغييرات.

---

**جرب الآن واتبع الخطوات بالترتيب!** 🚀

إذا ظهر "✅✅✅ الاختبار نجح بنجاح!" في Execution log، معنى هذا أن كل شيء يعمل تماماً!
