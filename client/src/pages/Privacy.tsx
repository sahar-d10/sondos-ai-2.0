import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import { useLanguage } from '@/hooks/useLanguage'
import { Shield, Lock, Eye, Users, Database, Settings, Clock, Mail, FileText, CreditCard, Zap, Copyright, AlertTriangle, Scale, Edit, Globe, UserCheck, Ban, DollarSign, HardDrive, Brain, Key, Power, XCircle, Minus, FileSignature, Gavel } from 'lucide-react'

export default function Privacy() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const t = {
    title: isArabic ? 'الشروط والأحكام' : 'Terms and Conditions',
    subtitle: isArabic
      ? 'الخاصة بخدمات شركة سندس Ai للوكلاء الصوتيين بالذكاء الاصطناعي (SaaS)'
      : 'For Sondos AI Company Services for AI Voice Agents (SaaS)',
    lastUpdated: isArabic ? 'آخر تحديث: 15 يناير 2024' : 'Last Updated: January 15, 2024',
    sections: {
      introduction: {
        title: isArabic ? 'المقدمة' : 'Introduction',
        content: isArabic
          ? 'تشكل هذه الوثيقة اتفاقية قانونية ملزمة ("الاتفاقية") بين شركة سندس Ai ("الشركة") والعميل ("العميل") بشأن استخدام خدمات الشركة. من خلال إنشاء حساب أو استخدام الخدمة، يقر العميل (سواء كان فرداً أو شركة) بموافقته الكاملة وغير المشروطة على جميع الشروط والأحكام الواردة أدناه.'
          : 'This document constitutes a legally binding agreement ("Agreement") between Sondos AI ("Company") and the Client ("Client") regarding the use of the Company\'s services. By creating an account or using the service, the Client (whether an individual or company) acknowledges their full and unconditional acceptance of all the terms and conditions set forth below.'
      },
      definitions: {
        title: isArabic ? 'التعريفات' : 'Definitions',
        items: isArabic ? [
          'الخدمة: أي منتج أو منصة أو واجهة أو تقنية صوتية أو برمجية تقدمها الشركة كخدمة سحابية (SaaS).',
          'العميل: أي شخص طبيعي أو اعتباري يقوم بالتسجيل أو استخدام الخدمة.',
          'المستخدم: أي شخص مفوض من العميل للوصول إلى الخدمة.',
          'البيانات: أي محتوى أو معلومات أو تسجيلات صوتية أو نصوص يرفعها العميل أو يستخدمها من خلال الخدمة.',
          'مخرجات الذكاء الاصطناعي: أي ردود أو نصوص أو مكالمات أو نتائج تنتجها أنظمة الشركة بالذكاء الاصطناعي.'
        ] : [
          'Service: Any product, platform, interface, or audio or software technology provided by the Company as a cloud service (SaaS).',
          'Client: Any natural or legal person who registers or uses the service.',
          'User: Any person authorized by the Client to access the service.',
          'Data: Any content, information, audio recordings, or texts uploaded by the Client or used through the service.',
          'AI Outputs: Any responses, texts, calls, or results produced by the Company\'s AI systems.'
        ]
      },
      accountRegistration: {
        title: isArabic ? 'تسجيل الحساب' : 'Account Registration',
        items: isArabic ? [
          'العميل مسؤول وحده عن دقة وصحة بيانات التسجيل.',
          'العميل يتحمل كامل المسؤولية عن أي استخدام يتم عبر حسابه، سواء كان مرخصاً أو غير مرخص.',
          'الشركة غير مسؤولة عن أي وصول غير مصرح به أو فقدان بيانات الدخول.'
        ] : [
          'The Client is solely responsible for the accuracy and validity of registration data.',
          'The Client bears full responsibility for any use made through their account, whether authorized or unauthorized.',
          'The Company is not responsible for any unauthorized access or loss of login data.'
        ]
      },
      serviceUsage: {
        title: isArabic ? 'استخدام الخدمة' : 'Service Usage',
        items: isArabic ? [
          'العميل يتحمل المسؤولية الكاملة عن جميع الأنشطة التي تتم عبر الخدمة.',
          'يحظر استخدام الخدمة في أي أنشطة مخالفة للقانون، أو تنتهك حقوق الغير، أو تسبب أضراراً.',
          'للشركة الحق في إيقاف الخدمة أو إلغاء الحساب دون إشعار مسبق في حالة أي خرق.'
        ] : [
          'The Client bears full responsibility for all activities conducted through the service.',
          'Use of the service in any illegal activities, infringing on others\' rights, or causing harm is prohibited.',
          'The Company has the right to suspend the service or cancel the account without prior notice in case of any breach.'
        ]
      },
      feesPayment: {
        title: isArabic ? 'الرسوم والدفع' : 'Fees and Payment',
        items: isArabic ? [
          'العميل يلتزم بدفع جميع الرسوم والضرائب المقررة.',
          'جميع المدفوعات نهائية وغير قابلة للاسترداد.',
          'الشركة غير ملزمة بتقديم أي تعويض مالي تحت أي ظرف.'
        ] : [
          'The Client is committed to paying all prescribed fees and taxes.',
          'All payments are final and non-refundable.',
          'The Company is not obligated to provide any financial compensation under any circumstance.'
        ]
      },
      dataPrivacy: {
        title: isArabic ? 'البيانات والخصوصية' : 'Data and Privacy',
        items: isArabic ? [
          'العميل مسؤول بالكامل عن حفظ نسخة احتياطية من بياناته.',
          'الشركة غير مسؤولة عن فقدان البيانات أو دقتها أو أمنها.',
          'الشركة لا تقدم أي ضمان يتعلق بسرية أو حماية البيانات.'
        ] : [
          'The Client is fully responsible for backing up their data.',
          'The Company is not responsible for data loss, accuracy, or security.',
          'The Company provides no warranties regarding data confidentiality or protection.'
        ]
      },
      aiOutputs: {
        title: isArabic ? 'مخرجات الذكاء الاصطناعي' : 'AI Outputs',
        items: isArabic ? [
          'تقدم جميع المخرجات "كما هي" (As-Is) دون أي ضمانات صريحة أو ضمنية.',
          'الشركة غير مسؤولة عن أي نتائج أو قرارات يتخذها العميل بناءً على المخرجات.',
          'العميل يتحمل وحده المخاطر الكاملة الناتجة عن استخدام هذه المخرجات.'
        ] : [
          'All outputs are provided "as is" (As-Is) without any express or implied warranties.',
          'The Company is not responsible for any results or decisions made by the Client based on the outputs.',
          'The Client alone bears all risks arising from the use of these outputs.'
        ]
      },
      intellectualProperty: {
        title: isArabic ? 'الملكية الفكرية' : 'Intellectual Property',
        items: isArabic ? [
          'جميع الحقوق الفكرية والتقنية والتجارية الخاصة بالمنصة والخدمة مملوكة حصراً للشركة.',
          'يمنح العميل ترخيصاً محدوداً وغير حصري لاستخدام الخدمة.',
          'لا يحق للعميل نسخ أو تعديل أو إعادة بيع أو استخدام مكونات الخدمة بأي شكل آخر.'
        ] : [
          'All intellectual, technical, and commercial rights to the platform and service are exclusively owned by the Company.',
          'The Client is granted a limited, non-exclusive license to use the service.',
          'The Client has no right to copy, modify, resell, or use the service components in any other way.'
        ]
      },
      serviceAvailability: {
        title: isArabic ? 'توافر الخدمة' : 'Service Availability',
        items: isArabic ? [
          'الشركة لا تضمن توافر الخدمة بشكل دائم أو خلوها من الأعطال.',
          'قد يتم تعليق الخدمة أو إنهاؤها مؤقتاً أو دائماً دون أي التزام بالتعويض.'
        ] : [
          'The Company does not guarantee permanent availability of the service or its freedom from faults.',
          'The service may be suspended or terminated temporarily or permanently without any compensation obligation.'
        ]
      },
      termination: {
        title: isArabic ? 'الإنهاء' : 'Termination',
        items: isArabic ? [
          'للشركة الحق في إيقاف أو إلغاء أي حساب في أي وقت ودون سبب.',
          'لا يترتب على ذلك أي التزام بإرجاع رسوم أو دفع تعويضات.'
        ] : [
          'The Company has the right to suspend or cancel any account at any time and without reason.',
          'This does not entail any obligation to refund fees or pay compensation.'
        ]
      },
      liabilityLimitation: {
        title: isArabic ? 'حدود المسؤولية' : 'Limitation of Liability',
        items: isArabic ? [
          'الشركة غير مسؤولة عن أي خسائر مباشرة أو غير مباشرة أو عرضية أو تبعية.',
          'العميل يوافق أن الحد الأقصى لمسؤولية الشركة يساوي (صفر).'
        ] : [
          'The Company is not responsible for any direct, indirect, incidental, or consequential losses.',
          'The Client agrees that the maximum liability of the Company equals (zero).'
        ]
      },
      modifications: {
        title: isArabic ? 'التعديلات' : 'Modifications',
        items: isArabic ? [
          'للشركة الحق في تعديل هذه الشروط في أي وقت دون إشعار مسبق.',
          'استمرار العميل في استخدام الخدمة بعد التعديل يعد قبولاً بالتغييرات.'
        ] : [
          'The Company has the right to modify these terms at any time without prior notice.',
          'Continued use of the service by the Client after modification constitutes acceptance of the changes.'
        ]
      },
      applicableLaw: {
        title: isArabic ? 'القانون المطبق' : 'Applicable Law',
        items: isArabic ? [
          'تخضع هذه الاتفاقية وتفسر وفق قوانين المملكة العربية السعودية.',
          'يتم تفسير جميع البنود لصالح حماية الشركة.'
        ] : [
          'This Agreement is subject to and interpreted in accordance with the laws of the Kingdom of Saudi Arabia.',
          'All terms are interpreted in favor of protecting the Company.'
        ]
      },
      contact: {
        title: isArabic ? 'تواصل معنا' : 'Contact Us',
        content: isArabic
          ? 'لأي استفسارات حول الشروط والأحكام أو لممارسة حقوقك، يرجى التواصل معنا:'
          : 'For any questions about these Terms and Conditions or to exercise your rights, please contact us:',
        email: 'info@sondos-ai.com',
        phone: '966115102700+',
        address: isArabic
          ? 'الرياض، المملكة العربية السعودية'
          : 'Riyadh, Saudi Arabia'
      },
      disclaimer: {
        title: isArabic ? 'إخلاء المسؤولية' : 'Disclaimer',
        items: isArabic ? [
          'تبذل الشركة قصارى جهدها لحماية بيانات العملاء وضمان سرية وأمان الاتصالات. ومع ذلك، يقر العميل بأن الشركة لا تستطيع ضمان الحماية المطلقة ضد جميع المخاطر الإلكترونية أو الأخطاء التقنية الخارجة عن سيطرتها.',
          'لا تتحمل الشركة أي مسؤولية عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية قد تنشأ نتيجة استخدام الخدمة أو الاتصالات المنقولة عبر الإنترنت.',
          'العميل مسؤول وحده عن الحفاظ على سرية بيانات الدخول وعدم مشاركتها مع أي طرف آخر.',
          'قد تحتوي الخدمة على روابط لمواقع أو منصات خارجية لا تخضع لسيطرة الشركة، وبالتالي لا تتحمل الشركة أي مسؤولية عن سياسات الخصوصية أو المحتوى أو الممارسات في تلك المواقع.'
        ] : [
          'The Company makes every effort to protect customer data and ensure confidentiality and security of communications. However, the Client acknowledges that the Company cannot guarantee absolute protection against all electronic risks or technical errors beyond its control.',
          'The Company bears no responsibility for any direct, indirect, incidental, or consequential damages that may arise from the use of the service or communications transmitted over the internet.',
          'The Client is solely responsible for maintaining the confidentiality of login data and not sharing it with any other party.',
          'The service may contain links to external websites or platforms not under the Company\'s control, and therefore the Company bears no responsibility for the privacy policies, content, or practices of those sites.'
        ]
      },
      communicationsDisclaimer: {
        title: isArabic ? 'إخلاء المسؤولية عن الاتصالات' : 'Communications Disclaimer',
        items: isArabic ? [
          'قد تتضمن الخدمة تسجيل أو معالجة بعض الاتصالات (مثل المكالمات أو الرسائل) لأغراض التدريب وضمان الجودة.',
          'الشركة غير مسؤولة عن أي محتوى أو تصرفات تصدر من العميل أو المستخدمين أو الأطراف الأخرى أثناء هذه الاتصالات.',
          'لا تتحمل الشركة أي التزام قانوني أو مسؤولية عن أي إساءة استخدام للاتصالات أو أي سلوك غير قانوني، غير لائق، أو مخالف للأنظمة من قبل العميل أو المستخدمين أو أطراف ثالثة.',
          'يلتزم العميل بعدم مشاركة أي معلومات حساسة أو سرية من خلال قنوات الخدمة إلا عند الضرورة، ويتحمل وحده كامل المسؤولية عن أي أضرار أو نتائج تنشأ عن ذلك.',
          'تحتفظ الشركة بحقها في مراجعة أو حذف أي اتصالات عند الضرورة للامتثال للقوانين أو لحماية حقوقها وحقوق مستخدميها.'
        ] : [
          'The service may include recording or processing some communications (such as calls or messages) for training and quality assurance purposes.',
          'The Company is not responsible for any content or actions emanating from the Client, users, or third parties during these communications.',
          'The Company bears no legal obligation or responsibility for any misuse of communications or any illegal, indecent, or regulatory-violating behavior by the Client, users, or third parties.',
          'The Client undertakes not to share any sensitive or confidential information through the service channels except when necessary, and bears sole full responsibility for any damages or results arising therefrom.',
          'The Company reserves the right to review or delete any communications when necessary for compliance with laws or to protect its rights and users\' rights.'
        ]
      }
    }
  }

  return (
    <>
      <SEOHead
        page="terms"
        title={isArabic ? 'الشروط والأحكام - سندس AI' : 'Terms and Conditions - Sondos AI'}
        description={isArabic
          ? 'الشروط والأحكام الشاملة لخدمات سندس AI. تعرف على الشروط القانونية لاستخدام خدمات الذكاء الاصطناعي الصوتي.'
          : 'Comprehensive Terms and Conditions for Sondos AI services. Learn about the legal terms for using AI voice agent services.'
        }
        keywords="terms and conditions, legal agreement, AI services, voice agents, SaaS terms"
      />
      
      <Section className="section-responsive bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-32">
        <Container>
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-16 w-16 text-blue-600 mb-2" />
            </div>
            <h1 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t.title}
            </h1>
            <p className="text-responsive-lg sm:text-responsive-xl text-gray-600 max-w-3xl mx-auto mb-4">
              {t.subtitle}
            </p>
            <p className="text-responsive-sm text-gray-500">
              {t.lastUpdated}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Eye className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.introduction.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 leading-relaxed">
                {t.sections.introduction.content}
              </p>
            </section>

            {/* Definitions */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Database className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.definitions.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.definitions.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Account Registration */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <UserCheck className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.accountRegistration.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.accountRegistration.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Service Usage */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Settings className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.serviceUsage.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.serviceUsage.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Fees and Payment */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <CreditCard className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.feesPayment.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.feesPayment.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Data and Privacy */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Lock className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.dataPrivacy.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.dataPrivacy.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* AI Outputs */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Brain className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.aiOutputs.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.aiOutputs.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Intellectual Property */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Copyright className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.intellectualProperty.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.intellectualProperty.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Service Availability */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Clock className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.serviceAvailability.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.serviceAvailability.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Termination */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <XCircle className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.termination.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.termination.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Limitation of Liability */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Minus className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.liabilityLimitation.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.liabilityLimitation.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Modifications */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Edit className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.modifications.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.modifications.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Applicable Law */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Scale className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.applicableLaw.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.applicableLaw.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Communications Disclaimer */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Users className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.communicationsDisclaimer.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {t.sections.communicationsDisclaimer.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Contact */}
            <section className="bg-gray-50 rounded-xl p-6 sm:p-8">
              <div className="flex items-center mb-6">
                <Mail className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.contact.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-6">
                {t.sections.contact.content}
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-400 mr-3 rtl:mr-0 rtl:ml-3" />
                  <a href={`mailto:${t.sections.contact.email}`} className="text-responsive-base text-blue-600 hover:text-blue-800">
                    {t.sections.contact.email}
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="text-responsive-base text-gray-600 mr-3 rtl:mr-0 rtl:ml-3">📞</span>
                  <a href={`tel:${t.sections.contact.phone}`} className="text-responsive-base text-blue-600 hover:text-blue-800">
                    {t.sections.contact.phone}
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="text-responsive-base text-gray-600 mr-3 rtl:mr-0 rtl:ml-3">📍</span>
                  <span className="text-responsive-base text-gray-600">
                    {t.sections.contact.address}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </Container>
      </Section>
    </>
  )
}
