import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import { useLanguage } from '@/hooks/useLanguage'
import { FileText, Scale, Shield, AlertTriangle, Users, CheckCircle, Gavel, Mail } from 'lucide-react'

export default function Terms() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const t = {
    title: isArabic ? 'شروط الخدمة' : 'Terms of Service',
    subtitle: isArabic
      ? 'الشروط والأحكام التي تحكم استخدامك لخدمات سندس AI'
      : 'Terms and conditions that govern your use of Sondos AI services',
    lastUpdated: isArabic ? 'آخر تحديث: 15 يناير 2024' : 'Last Updated: January 15, 2024',
    sections: {
      introduction: {
        title: isArabic ? 'مقدمة' : 'Introduction',
        content: isArabic
          ? 'مرحباً بك في سندس AI. هذه الشروط والأحكام ("الشروط") تحكم استخدامك لخدماتنا ومنصتنا. باستخدام خدماتنا، فإنك توافق على الالتزام بهذه الشروط. يرجى قراءتها بعناية قبل استخدام خدماتنا.'
          : 'Welcome to Sondos AI. These Terms and Conditions ("Terms") govern your use of our services and platform. By using our services, you agree to be bound by these Terms. Please read them carefully before using our services.'
      },
      acceptance: {
        title: isArabic ? 'قبول الشروط' : 'Acceptance of Terms',
        content: isArabic
          ? 'باستخدام خدمات سندس AI، فإنك تؤكد أنك:'
          : 'By using Sondos AI services, you confirm that you:',
        items: isArabic ? [
          'بلغت سن 18 عاماً على الأقل أو لديك إذن قانوني من ولي الأمر',
          'تمتلك الصلاحية القانونية للدخول في اتفاقية ملزمة',
          'توافق على جميع الشروط والأحكام المنصوص عليها هنا',
          'ستستخدم الخدمات بطريقة قانونية ومسؤولة'
        ] : [
          'Are at least 18 years old or have legal parental consent',
          'Have the legal capacity to enter into a binding agreement',
          'Agree to all terms and conditions set forth herein',
          'Will use the services in a legal and responsible manner'
        ]
      },
      services: {
        title: isArabic ? 'وصف الخدمات' : 'Service Description',
        content: isArabic
          ? 'تقدم سندس AI حلول الذكاء الاصطناعي الصوتي المتقدمة، بما في ذلك:'
          : 'Sondos AI provides advanced AI voice solutions, including:',
        items: isArabic ? [
          'وكلاء الذكاء الاصطناعي الصوتيين للخدمات التلقائية',
          'أنظمة الاتصال الآلي المتقدمة',
          'تحليلات الصوت والمحادثة',
          'التكامل مع أنظمة إدارة علاقات العملاء',
          'خدمات الدعم والتدريب التقني',
          'تخصيص الحلول وفقاً لاحتياجات العميل'
        ] : [
          'AI voice agents for automated services',
          'Advanced automated calling systems',
          'Voice and conversation analytics',
          'Integration with CRM systems',
          'Technical support and training services',
          'Customization of solutions according to client needs'
        ]
      },
      userObligations: {
        title: isArabic ? 'التزامات المستخدم' : 'User Obligations',
        content: isArabic
          ? 'عند استخدام خدماتنا، تتعهد بما يلي:'
          : 'When using our services, you agree to:',
        items: isArabic ? [
          'تقديم معلومات دقيقة وحديثة عند التسجيل',
          'الحفاظ على سرية بيانات الدخول الخاصة بك',
          'استخدام الخدمات فقط للأغراض القانونية والمشروعة',
          'عدم محاولة الوصول غير المصرح به للأنظمة',
          'احترام حقوق الملكية الفكرية',
          'الامتثال لجميع القوانين واللوائح المعمول بها'
        ] : [
          'Provide accurate and current information when registering',
          'Maintain the confidentiality of your login credentials',
          'Use services only for legal and legitimate purposes',
          'Not attempt unauthorized access to systems',
          'Respect intellectual property rights',
          'Comply with all applicable laws and regulations'
        ]
      },
      prohibitedUses: {
        title: isArabic ? 'الاستخدامات المحظورة' : 'Prohibited Uses',
        content: isArabic
          ? 'يُحظر استخدام خدماتنا للأنشطة التالية:'
          : 'You are prohibited from using our services for the following activities:',
        items: isArabic ? [
          'أي أنشطة غير قانونية أو احتيالية أو ضارة',
          'انتهاك خصوصية الآخرين أو حقوقهم',
          'إرسال محتوى مسيء أو مضلل أو ضار',
          'محاولة اختراق أو تعطيل الأنظمة',
          'استخدام الخدمات لإنشاء منتجات منافسة',
          'التلاعب بالبيانات أو إساءة استخدام المعلومات'
        ] : [
          'Any illegal, fraudulent, or harmful activities',
          'Violating others\' privacy or rights',
          'Sending abusive, misleading, or harmful content',
          'Attempting to hack or disrupt systems',
          'Using services to create competing products',
          'Manipulating data or misusing information'
        ]
      },
      intellectualProperty: {
        title: isArabic ? 'الملكية الفكرية' : 'Intellectual Property',
        content: isArabic
          ? 'جميع حقوق الملكية الفكرية في خدماتنا ومنصتنا مملوكة لسندس AI، بما في ذلك:'
          : 'All intellectual property rights in our services and platform are owned by Sondos AI, including:',
        items: isArabic ? [
          'العلامات التجارية والشعارات',
          'البرمجيات والخوارزميات',
          'النصوص والمحتوى والوثائق',
          'التصاميم والواجهات',
          'براءات الاختراع والأسرار التجارية',
          'قواعد البيانات وهياكل المعلومات'
        ] : [
          'Trademarks and logos',
          'Software and algorithms',
          'Text, content, and documentation',
          'Designs and interfaces',
          'Patents and trade secrets',
          'Databases and information structures'
        ]
      },
      privacy: {
        title: isArabic ? 'الخصوصية وحماية البيانات' : 'Privacy and Data Protection',
        content: isArabic
          ? 'نحن ملتزمون بحماية خصوصيتك وبياناتك. يحكم جمع واستخدام بياناتك الشخصية سياسة الخصوصية الخاصة بنا، والتي تشكل جزءاً لا يتجزأ من هذه الشروط.'
          : 'We are committed to protecting your privacy and data. The collection and use of your personal data is governed by our Privacy Policy, which forms an integral part of these Terms.'
      },
      serviceAvailability: {
        title: isArabic ? 'توفر الخدمة' : 'Service Availability',
        content: isArabic
          ? 'نسعى لضمان توفر خدماتنا على مدار الساعة، ولكن قد تحدث انقطاعات لأسباب التالية:'
          : 'We strive to ensure our services are available 24/7, but interruptions may occur for the following reasons:',
        items: isArabic ? [
          'الصيانة المجدولة والتحديثات الضرورية',
          'الأعطال التقنية أو مشاكل البنية التحتية',
          'ظروف خارجة عن إرادتنا (كوارث طبيعية، انقطاع الإنترنت)',
          'مشاكل في الشبكة أو مقدمي الخدمات الخارجيين',
          'تدابير أمنية طارئة',
          'امتثال للمتطلبات القانونية أو التنظيمية'
        ] : [
          'Scheduled maintenance and necessary updates',
          'Technical failures or infrastructure issues',
          'Circumstances beyond our control (natural disasters, internet outages)',
          'Network issues or third-party service provider problems',
          'Emergency security measures',
          'Compliance with legal or regulatory requirements'
        ]
      },
      liability: {
        title: isArabic ? 'تحديد المسؤولية' : 'Limitation of Liability',
        content: isArabic
          ? 'في أقصى الحدود المسموح بها قانونياً، لا تتحمل سندس AI مسؤولية:'
          : 'To the maximum extent permitted by law, Sondos AI shall not be liable for:',
        items: isArabic ? [
          'أي أضرار غير مباشرة أو تبعية أو خاصة',
          'فقدان الأرباح أو الإيرادات أو الفرص التجارية',
          'فقدان البيانات أو المعلومات',
          'انقطاع الأعمال أو توقف العمليات',
          'أضرار نتيجة استخدام خدمات الطرف الثالث',
          'أي مطالبات تتجاوز المبلغ المدفوع للخدمات'
        ] : [
          'Any indirect, consequential, or special damages',
          'Loss of profits, revenue, or business opportunities',
          'Loss of data or information',
          'Business interruption or operational downtime',
          'Damages resulting from third-party service use',
          'Any claims exceeding the amount paid for services'
        ]
      },
      termination: {
        title: isArabic ? 'إنهاء الخدمة' : 'Service Termination',
        content: isArabic
          ? 'يمكن إنهاء هذه الاتفاقية في الحالات التالية:'
          : 'This agreement may be terminated in the following cases:',
        items: isArabic ? [
          'بناءً على طلب أي من الطرفين مع إشعار مسبق 30 يوماً',
          'فوراً في حالة انتهاك جوهري للشروط',
          'عند عدم سداد الرسوم المستحقة',
          'في حالة الإفلاس أو عدم الإعسار',
          'عند توقف العمليات التجارية',
          'لأسباب أمنية أو قانونية'
        ] : [
          'By either party with 30 days\' written notice',
          'Immediately in case of material breach of terms',
          'Upon non-payment of due fees',
          'In case of bankruptcy or insolvency',
          'Upon cessation of business operations',
          'For security or legal reasons'
        ]
      },
      changes: {
        title: isArabic ? 'تعديل الشروط' : 'Changes to Terms',
        content: isArabic
          ? 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنقوم بإشعارك بأي تغييرات مهمة من خلال:'
          : 'We reserve the right to modify these Terms at any time. We will notify you of any material changes through:',
        methods: isArabic ? [
          'إشعار بالبريد الإلكتروني إلى عنوانك المسجل',
          'إشعار على منصتنا أو موقعنا الإلكتروني',
          'رسائل داخل التطبيق أو النظام',
          'إشعار كتابي في حالة العقود الكبيرة'
        ] : [
          'Email notification to your registered address',
          'Notice on our platform or website',
          'In-app or system messages',
          'Written notice for major contracts'
        ]
      },
      governingLaw: {
        title: isArabic ? 'القانون المطبق' : 'Governing Law',
        content: isArabic
          ? 'تخضع هذه الشروط وتفسر وفقاً لقوانين المملكة العربية السعودية. أي نزاعات ناشئة عن هذه الاتفاقية ستخضع للاختصاص الحصري لمحاكم الرياض.'
          : 'These Terms shall be governed by and construed in accordance with the laws of the Kingdom of Saudi Arabia. Any disputes arising from this agreement shall be subject to the exclusive jurisdiction of the courts of Riyadh.'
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
      }
    }
  }

  return (
    <>
      <SEOHead
        page="terms"
        title={isArabic ? 'شروط الخدمة - سندس AI' : 'Terms of Service - Sondos AI'}
        description={isArabic
          ? 'شروط وأحكام خدمة سندس AI الشاملة. تعرف على حقوقك والتزاماتك، سياسات الاستخدام، وأحكام الخدمة لمنصة الذكاء الاصطناعي.'
          : 'Comprehensive Terms of Service for Sondos AI. Learn about your rights and obligations, usage policies, and service terms for our AI platform.'
        }
        keywords="terms of service, user agreement, service conditions, legal terms, user rights, obligations"
      />

      <Section className="section-responsive bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-32">
        <Container>
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="flex items-center justify-center mb-4">
              <FileText className="h-16 w-16 text-blue-600 mb-2" />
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
                <Scale className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.introduction.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 leading-relaxed">
                {t.sections.introduction.content}
              </p>
            </section>

            {/* Acceptance of Terms */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.acceptance.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.acceptance.content}
              </p>
              <ul className="space-y-3">
                {t.sections.acceptance.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Service Description */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Users className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.services.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.services.content}
              </p>
              <ul className="space-y-3">
                {t.sections.services.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* User Obligations */}
            <section className="mb-12">
              <div className="bg-green-50 rounded-xl p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <Shield className="h-6 w-6 text-green-600 mr-3 rtl:mr-0 rtl:ml-3" />
                  <h2 className="text-responsive-2xl font-bold text-gray-900">
                    {t.sections.userObligations.title}
                  </h2>
                </div>
                <p className="text-responsive-base text-gray-600 mb-4">
                  {t.sections.userObligations.content}
                </p>
                <ul className="space-y-3">
                  {t.sections.userObligations.items.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className="h-1.5 w-1.5 bg-green-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                      <span className="text-responsive-base text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Prohibited Uses */}
            <section className="mb-12">
              <div className="bg-red-50 rounded-xl p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <AlertTriangle className="h-6 w-6 text-red-600 mr-3 rtl:mr-0 rtl:ml-3" />
                  <h2 className="text-responsive-2xl font-bold text-gray-900">
                    {t.sections.prohibitedUses.title}
                  </h2>
                </div>
                <p className="text-responsive-base text-gray-600 mb-4">
                  {t.sections.prohibitedUses.content}
                </p>
                <ul className="space-y-3">
                  {t.sections.prohibitedUses.items.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className="h-1.5 w-1.5 bg-red-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                      <span className="text-responsive-base text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Intellectual Property */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Shield className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.intellectualProperty.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.intellectualProperty.content}
              </p>
              <ul className="space-y-3">
                {t.sections.intellectualProperty.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Privacy */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <Shield className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.privacy.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 leading-relaxed">
                {t.sections.privacy.content}
              </p>
            </section>

            {/* Service Availability */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.serviceAvailability.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.serviceAvailability.content}
              </p>
              <ul className="space-y-3">
                {t.sections.serviceAvailability.items.map((item, index) => (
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
                <Gavel className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.liability.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.liability.content}
              </p>
              <ul className="space-y-3">
                {t.sections.liability.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Service Termination */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <AlertTriangle className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.termination.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.termination.content}
              </p>
              <ul className="space-y-3">
                {t.sections.termination.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Changes to Terms */}
            <section className="mb-12">
              <div className="flex items-center mb-6">
                <FileText className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                <h2 className="text-responsive-2xl font-bold text-gray-900">
                  {t.sections.changes.title}
                </h2>
              </div>
              <p className="text-responsive-base text-gray-600 mb-4">
                {t.sections.changes.content}
              </p>
              <ul className="space-y-3">
                {t.sections.changes.methods.map((method, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-1.5 w-1.5 bg-blue-600 rounded-full mt-2.5 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0"></div>
                    <span className="text-responsive-base text-gray-600">{method}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Governing Law */}
            <section className="mb-12">
              <div className="bg-gray-50 rounded-xl p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <Gavel className="h-6 w-6 text-blue-600 mr-3 rtl:mr-0 rtl:ml-3" />
                  <h2 className="text-responsive-2xl font-bold text-gray-900">
                    {t.sections.governingLaw.title}
                  </h2>
                </div>
                <p className="text-responsive-base text-gray-600 leading-relaxed">
                  {t.sections.governingLaw.content}
                </p>
              </div>
            </section>

            {/* Contact */}
            <section className="bg-blue-50 rounded-xl p-6 sm:p-8">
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
