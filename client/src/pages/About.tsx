import Container from '@/components/Container'
import Section from '@/components/Section'
import { useLanguage } from '@/hooks/useLanguage'
import SEOHead from '@/components/SEOHead'
import { 
  Target, 
  Eye, 
  Lightbulb, 
  Award, 
  Users, 
  ShieldCheck,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Heart,
  Calendar,
  Phone,
  CreditCard,
  FileText,
  MessageSquare,
  ShoppingCart,
  Home,
  UserCheck
} from 'lucide-react'

export default function About() {
  const { locale } = useLanguage()
  const isArabic = locale === 'ar'

  const values = [
    {
      icon: Sparkles,
      title: { ar: 'الابتكار', en: 'Innovation' },
      description: { ar: 'نسعى دائمًا لتقديم حلول جديدة تُلبي احتياجات عملائنا.', en: 'We strive to provide innovative solutions that meet our clients\' needs.' }
    },
    {
      icon: Award,
      title: { ar: 'الجودة', en: 'Quality' },
      description: { ar: 'نلتزم بتقديم خدمات عالية الجودة تضمن رضا العملاء.', en: 'We commit to providing high-quality services that ensure customer satisfaction.' }
    },
    {
      icon: Users,
      title: { ar: 'الاحترافية', en: 'Professionalism' },
      description: { ar: 'نعمل بروح الفريق ونتعاون لتحقيق أهدافنا المشتركة.', en: 'We work as a team and collaborate to achieve our common goals.' }
    },
    {
      icon: ShieldCheck,
      title: { ar: 'الشفافية', en: 'Transparency' },
      description: { ar: 'نُؤمن بالتواصل المفتوح والصادق مع عملائنا وشركائنا.', en: 'We believe in open and honest communication with our clients and partners.' }
    }
  ]

  const goals = [
    { ar: 'تقديم حلول ذكية تُحسّن من تجربة العملاء بشكل دائم.', en: 'Providing smart solutions that continuously improve customer experience.' },
    { ar: 'تحسين كفاءة الأعمال وتقليل التكاليف التشغيلية من خلال الأتمتة.', en: 'Improving business efficiency and reducing operational costs through automation.' },
    { ar: 'استخدام تقنيات الذكاء الاصطناعي المتقدمة لتقديم خدمات مبتكرة محليًا وعالميًا.', en: 'Using advanced AI technologies to provide innovative services locally and globally.' }
  ]

  const services = [
    {
      icon: Heart,
      title: { ar: 'الرعاية الصحية', en: 'Healthcare' },
      description: { ar: 'أتمتة المكالمات الهاتفية في المجال الطبي', en: 'Automating phone calls in the medical field' },
      features: [
        { ar: 'جدولة المواعيد والتذكيرات', en: 'Appointment scheduling and reminders', icon: Calendar },
        { ar: 'مكالمات متابعة المرضى', en: 'Patient follow-up calls', icon: Phone },
        { ar: 'التحقق من التأمين', en: 'Insurance verification', icon: ShieldCheck },
        { ar: 'إشعارات نتائج الفحوصات', en: 'Test results notifications', icon: FileText }
      ],
      results: [
        { ar: '95% رضا المرضى', en: '95% patient satisfaction' },
        { ar: '200% زيادة في العائدات', en: '200% increase in revenue' }
      ]
    },
    {
      icon: ShoppingCart,
      title: { ar: 'التجارة الإلكترونية', en: 'E-commerce' },
      description: { ar: 'حلول ذكية لمتاجر التجارة الإلكترونية', en: 'Smart solutions for e-commerce stores' },
      features: [
        { ar: 'استفسارات حالة الطلب', en: 'Order status inquiries', icon: MessageSquare },
        { ar: 'توصيات المنتجات', en: 'Product recommendations', icon: Sparkles },
        { ar: 'معالجة الإرجاع والاسترداد', en: 'Return and refund processing', icon: CreditCard },
        { ar: 'دعم العملاء', en: 'Customer support', icon: Users }
      ],
      results: [
        { ar: '80% تقليل في التكلفة', en: '80% cost reduction' }
      ]
    },
    {
      icon: Phone,
      title: { ar: 'مركز الاتصال', en: 'Call Center' },
      description: { ar: 'تعزيز كفاءة مراكز الاتصال', en: 'Enhancing call center efficiency' },
      features: [
        { ar: 'دعم العملاء من المستوى الأول', en: 'First-level customer support', icon: Users },
        { ar: 'تأهيل العملاء المحتملين', en: 'Lead qualification', icon: UserCheck },
        { ar: 'جمع الاستطلاعات والتعليقات', en: 'Survey and feedback collection', icon: MessageSquare },
        { ar: 'حجز المواعيد', en: 'Appointment booking', icon: Calendar }
      ],
      results: [
        { ar: '150% زيادة في العملاء المحتملين', en: '150% increase in leads' }
      ]
    },
    {
      icon: Home,
      title: { ar: 'العقارات', en: 'Real Estate' },
      description: { ar: 'أتمتة خدمات العقارات', en: 'Automating real estate services' },
      features: [
        { ar: 'التعامل مع استفسارات العقارات', en: 'Handling property inquiries', icon: MessageSquare },
        { ar: 'مواعيد المعاينة', en: 'Viewing appointments', icon: Calendar },
        { ar: 'تأهيل العملاء المحتملين', en: 'Lead qualification', icon: UserCheck },
        { ar: 'تحديثات السوق', en: 'Market updates', icon: TrendingUp }
      ],
      results: [
        { ar: '90% استجابة أسرع', en: '90% faster response' }
      ]
    }
  ]

  return (
    <>
      <SEOHead page="about" />
      <div className='min-h-screen bg-gradient-to-b from-gray-50 to-white'>
        {/* Hero Section */}
        <Section className='py-16 lg:py-20'>
          <Container>
            <div className='mx-auto max-w-4xl text-center'>
              <h1 className='mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl'>
                {isArabic ? 'من نحن' : 'About Us'}
              </h1>
              <p className='text-lg leading-relaxed text-gray-700 md:text-xl'>
                {isArabic
                  ? 'في سندس AI، نُعيد تعريف مفهوم التواصل الذكي بين الشركات والعملاء. نحن فريق متخصص في تطوير حلول الذكاء الاصطناعي التي تُحدث تحولًا في إدارة العملاء والتواصل مع الشركات. من خلال تقنيات متقدمة ومساعدين صوتيين يتحدثون باللهجات ولغات متعددة، نقدم تجربة تواصل سلسة وفعّالة على مدار الساعة 24/7.'
                  : 'At Sondos AI, we redefine intelligent communication between businesses and customers. We are a specialized team developing AI solutions that transform customer management and business communication. Through advanced technologies and voice assistants speaking multiple dialects and languages, we provide a seamless and effective communication experience 24/7.'}
              </p>
            </div>
          </Container>
        </Section>

        {/* Vision & Mission */}
        <Section className='py-16'>
          <Container>
            <div className='grid gap-8 md:grid-cols-2'>
              {/* Vision */}
              <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 to-purple-100 p-8 shadow-lg'>
                <div className='absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl'></div>
                <Eye className='mb-4 h-12 w-12 text-primary' />
                <h2 className='mb-4 text-2xl font-bold text-gray-900'>
                  {isArabic ? 'رؤيتنا' : 'Our Vision'}
                </h2>
                <p className='text-lg leading-relaxed text-gray-700'>
                  {isArabic
                    ? 'أن نكون روّادًا في تقديم حلول الذكاء الاصطناعي المبتكرة التي تُسهم في تحسين تجربة العملاء وتعزيز كفاءة الأعمال في العالم.'
                    : 'To be pioneers in providing innovative AI solutions that contribute to improving customer experience and enhancing business efficiency worldwide.'}
                </p>
              </div>

              {/* Mission */}
              <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-100 to-primary/10 p-8 shadow-lg'>
                <div className='absolute -left-10 -top-10 h-40 w-40 rounded-full bg-purple-300/30 blur-3xl'></div>
                <Target className='mb-4 h-12 w-12 text-primary' />
                <h2 className='mb-4 text-2xl font-bold text-gray-900'>
                  {isArabic ? 'مهمتنا' : 'Our Mission'}
                </h2>
                <p className='text-lg leading-relaxed text-gray-700'>
                  {isArabic
                    ? 'تمكين الشركات من أتمتة عمليات التواصل باستخدام تقنيات الذكاء الاصطناعي، مما يُتيح لها التركيز على تقديم خدمات متميزة وتحقيق نمو مستدام.'
                    : 'Empowering businesses to automate communication processes using AI technologies, enabling them to focus on delivering exceptional services and achieving sustainable growth.'}
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* Values */}
        <Section className='py-16 bg-white'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? 'قيمنا' : 'Our Values'}
              </h2>
            </div>
            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
              {values.map((value, index) => (
                <div
                  key={index}
                  className='group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-xl hover:border-primary/50'
                >
                  <value.icon className='mb-4 h-10 w-10 text-primary group-hover:scale-110 transition-transform' />
                  <h3 className='mb-3 text-xl font-bold text-gray-900'>
                    {value.title[isArabic ? 'ar' : 'en']}
                  </h3>
                  <p className='text-gray-600 leading-relaxed'>
                    {value.description[isArabic ? 'ar' : 'en']}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Goals */}
        <Section className='py-16'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? 'أهدافنا' : 'Our Goals'}
              </h2>
            </div>
            <div className='mx-auto max-w-3xl space-y-4'>
              {goals.map((goal, index) => (
                <div
                  key={index}
                  className='flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm border border-gray-200'
                >
                  <CheckCircle2 className='h-6 w-6 flex-shrink-0 text-green-500 mt-1' />
                  <p className='text-lg text-gray-700 leading-relaxed'>
                    {goal[isArabic ? 'ar' : 'en']}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Services */}
        <Section className='py-16 bg-gradient-to-b from-white to-gray-50'>
          <Container>
            <div className='mb-12 text-center'>
              <h2 className='mb-4 text-3xl font-bold text-gray-900 md:text-4xl'>
                {isArabic ? 'خدماتنا' : 'Our Services'}
              </h2>
              <p className='mx-auto max-w-3xl text-lg text-gray-600'>
                {isArabic
                  ? 'في سندس AI، نقدم حلولًا ذكية للأعمال باستخدام مساعدين صوتيين ذكيين يعملون مع الشركات عبر مختلف المجالات لتحسين الكفاءة، وتقليل التكاليف، وزيادة رضا العملاء، من خلال أتمتة المكالمات الهاتفية باستخدام تقنيات حديثة وذكاء اصطناعي قادر على التفاعل التام.'
                  : 'At Sondos AI, we provide smart business solutions using intelligent voice assistants that work with companies across various fields to improve efficiency, reduce costs, and increase customer satisfaction through automating phone calls using modern technologies and fully interactive AI.'}
              </p>
            </div>

            <div className='grid gap-8 lg:grid-cols-2'>
              {services.map((service, index) => (
                <div
                  key={index}
                  className='rounded-3xl bg-white p-8 shadow-lg border border-gray-200 hover:shadow-2xl transition-shadow'
                >
                  <div className='mb-6 flex items-start gap-4'>
                    <div className='rounded-2xl bg-primary/10 p-4'>
                      <service.icon className='h-8 w-8 text-primary' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='mb-2 text-2xl font-bold text-gray-900'>
                        {service.title[isArabic ? 'ar' : 'en']}
                      </h3>
                      <p className='text-gray-600'>
                        {service.description[isArabic ? 'ar' : 'en']}
                      </p>
                    </div>
                  </div>

                  <div className='mb-6 space-y-3'>
                    {service.features.map((feature, idx) => (
                      <div key={idx} className='flex items-center gap-3'>
                        <feature.icon className='h-5 w-5 flex-shrink-0 text-primary' />
                        <span className='text-gray-700'>
                          {feature[isArabic ? 'ar' : 'en']}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className='border-t pt-4'>
                    <p className='mb-2 text-sm font-semibold text-gray-900'>
                      {isArabic ? 'النتائج:' : 'Results:'}
                    </p>
                    {service.results.map((result, idx) => (
                      <div key={idx} className='flex items-center gap-2 mb-2'>
                        <CheckCircle2 className='h-5 w-5 text-green-500' />
                        <span className='font-medium text-green-700'>
                          {result[isArabic ? 'ar' : 'en']}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className='py-16 bg-gradient-to-r from-primary to-purple-600'>
          <Container>
            <div className='text-center text-white'>
              <h2 className='mb-4 text-3xl font-bold md:text-4xl'>
                {isArabic ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
              </h2>
              <p className='mb-8 text-lg text-white/90'>
                {isArabic
                  ? 'انضم إلى آلاف الشركات التي تستخدم سندس AI لتحسين تجربة عملائها'
                  : 'Join thousands of companies using Sondos AI to improve their customer experience'}
              </p>
              <a
                href='/contact'
                className='inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-bold text-primary transition-all hover:scale-105 hover:shadow-xl'
              >
                {isArabic ? 'تواصل معنا الآن' : 'Contact Us Now'}
                <TrendingUp className='h-5 w-5' />
              </a>
            </div>
          </Container>
        </Section>
      </div>
    </>
  )
}
