// === إعدادات الشيت ===
const SHEET_ID = '1_qNaz1SpsK3ILb6dqZrzWd1hka_6jUxddwklD-0eP80';
const SHEET_NAME = 'Sondos AI - Free Trial Requests';
const EMAIL_RECIPIENT = 'rania.t@d10.sa';

// === دالة استقبال البيانات من الموقع ===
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

// === اختبار بسيط جداً - بدون parameters ===
function testSimple() {
  Logger.log('🧪 اختبار بسيط...');
  
  try {
    // فتح الشيت مباشرة
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      Logger.log('❌ الشيت غير موجود!');
      Logger.log('الشيتات المتاحة:');
      spreadsheet.getSheets().forEach(s => Logger.log('  - ' + s.getName()));
      return;
    }
    
    // إضافة صف اختبار
    const timestamp = new Date();
    sheet.appendRow([
      timestamp,
      'اختبار من Apps Script',
      '+966501234567'
    ]);
    
    Logger.log('✅✅✅ نجح! تحقق من الشيت الآن ✅✅✅');
    
  } catch (error) {
    Logger.log('❌ خطأ: ' + error.toString());
  }
}

// === اختبار كامل مع doPost ===
function testFull() {
  Logger.log('🧪 ===== اختبار كامل =====');
  
  // إنشاء كائن اختبار
  const testEvent = {
    postData: {
      contents: JSON.stringify({
        name: 'اختبار سندس AI',
        phone: '+966501234567'
      })
    }
  };
  
  // تشغيل doPost
  const result = doPost(testEvent);
  Logger.log('النتيجة: ' + result.getContent());
  
  const response = JSON.parse(result.getContent());
  if (response.status === 'success') {
    Logger.log('');
    Logger.log('✅✅✅ نجح! تحقق من الشيت والبريد ✅✅✅');
  } else {
    Logger.log('❌ فشل: ' + response.message);
  }
}
