// === إعدادات الشيت ===
const SHEET_ID = '1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80';
const SHEET_NAME = 'Sondos AI - Free Trial Requests';
const EMAIL_RECIPIENT = 'rania.t@d10.sa';

// === دالة GET - لاستقبال البيانات من الموقع ===
function doGet(e) {
  try {
    Logger.log('=== بداية doGet ===');
    Logger.log('Parameters: ' + JSON.stringify(e.parameter));
    
    // استقبال البيانات من query parameters
    const name = e.parameter.name || '';
    const email = e.parameter.email || '';
    const phone = e.parameter.phone || '';
    
    Logger.log('📥 الاسم: ' + name);
    Logger.log('📧 البريد: ' + email);
    Logger.log('📱 الجوال: ' + phone);
    
    // فتح الشيت
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      throw new Error('الشيت غير موجود: ' + SHEET_NAME);
    }
    
    Logger.log('✅ الشيت موجود');
    
    // إضافة البيانات
    const timestamp = new Date();
    sheet.appendRow([timestamp, name, email, phone]);
    
    Logger.log('✅ تم إضافة الصف');
    
    // إرسال البريد
    MailApp.sendEmail({
      to: EMAIL_RECIPIENT,
      subject: '🔔 طلب تجربة مجانية جديد - Sondos AI',
      body: `تم استلام طلب تجربة مجانية جديد:

📝 الاسم: ${name || 'غير متوفر'}
📧 البريد الإلكتروني: ${email || 'غير متوفر'}
📱 الجوال: ${phone || 'غير متوفر'}
🕐 الوقت: ${timestamp}

---
رسالة تلقائية من موقع Sondos AI`
    });
    
    Logger.log('✅ تم إرسال البريد');
    Logger.log('=== نهاية doGet - نجح ===');
    
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('❌ خطأ: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// === دالة POST - للتوافق مع الاختبارات ===
function doPost(e) {
  try {
    Logger.log('=== بداية doPost ===');
    
    let data = {};
    
    // استقبال البيانات بطريقة آمنة
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }
    
    Logger.log('📥 البيانات: ' + JSON.stringify(data));
    
    // فتح الشيت
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      throw new Error('الشيت غير موجود: ' + SHEET_NAME);
    }
    
    Logger.log('✅ الشيت موجود');
    
    // إضافة البيانات
    const timestamp = new Date();
    sheet.appendRow([
      timestamp,
      data.name || '',
      data.phone || ''
    ]);
    
    Logger.log('✅ تم إضافة الصف');
    
    // إرسال البريد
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
    
    Logger.log('✅ تم إرسال البريد');
    Logger.log('=== نهاية doPost - نجح ===');
    
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('❌ خطأ: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// === اختبار GET request ===
function testDoGet() {
  Logger.log('🧪 ===== اختبار GET =====');
  
  const testEvent = {
    parameter: {
      name: 'اختبار GET',
      email: 'test@example.com',
      phone: '+966501234567'
    }
  };
  
  const result = doGet(testEvent);
  Logger.log('النتيجة: ' + result.getContent());
  
  const response = JSON.parse(result.getContent());
  if (response.status === 'success') {
    Logger.log('✅✅✅ نجح! تحقق من الشيت والبريد ✅✅✅');
  } else {
    Logger.log('❌ فشل: ' + response.message);
  }
}

// === اختبار POST request ===
function testDoPost() {
  Logger.log('🧪 ===== اختبار POST =====');
  
  const testEvent = {
    parameter: {
      name: 'اختبار POST',
      phone: '+966501234567'
    }
  };
  
  const result = doPost(testEvent);
  Logger.log('النتيجة: ' + result.getContent());
  
  const response = JSON.parse(result.getContent());
  if (response.status === 'success') {
    Logger.log('✅✅✅ نجح! تحقق من الشيت والبريد ✅✅✅');
  } else {
    Logger.log('❌ فشل: ' + response.message);
  }
}
