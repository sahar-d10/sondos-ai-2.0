import React, { useState } from 'react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import SEOHead from '@/components/SEOHead'
import { useLanguage } from '@/hooks/useLanguage'
import { 
  Phone, 
  Brain, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  Shield,
  Clock,
  Globe,
  Users,
  BarChart,
  Settings,
  MessageSquare,
  Mic,
  Heart,
  UserPlus,
  FileText,
  Link,
  TestTube,
  PhoneCall,
  TrendingUp
} from 'lucide-react'
import Button from '@/components/Button'

interface Step {
  icon: React.ReactNode
  title: {
    en: string
    ar: string
  }
  description: {
    en: string
    ar: string
  }
  details: {
    en: string[]
    ar: string[]
  }
}

const steps: Step[] = [
  {
    icon: <UserPlus className="h-8 w-8" />,
    title: {
      en: '1. Company Registration and Account Creation',
      ar: '1. تسجيل الشركة وإنشاء الحساب'
    },
    description: {
      en: 'Register your company and create account',
      ar: 'تسجيل الشركة وإنشاء الحساب'
    },
    details: {
      en: [
        'Quick registration process',
        'Secure account setup',
        'Company information verification',
        'Access to dashboard'
      ],
      ar: [
        'عملية تسجيل سريعة',
        'إعداد حساب آمن',
        'التحقق من معلومات الشركة',
        'الوصول إلى لوحة التحكم'
      ]
    }
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: {
      en: '2. Define Services, Products, and Answers',
      ar: '2. تعريف الخدمة والمنتجات والأجوبة'
    },
    description: {
      en: 'Configure your business information',
      ar: 'تعريف الخدمة والمنتجات والأجوبة'
    },
    details: {
      en: [
        'Add your services and products',
        'Define common questions and answers',
        'Customize AI responses',
        'Set up conversation flows'
      ],
      ar: [
        'إضافة خدماتك ومنتجاتك',
        'تحديد الأسئلة الشائعة والأجوبة',
        'تخصيص ردود الذكاء الاصطناعي',
        'إعداد سيناريوهات المحادثة'
      ]
    }
  },
  {
    icon: <Link className="h-8 w-8" />,
    title: {
      en: '3. Connect Phone Number or PBX',
      ar: '3. ربط رقم الهاتف أو السنترال'
    },
    description: {
      en: 'Link your business phone system',
      ar: 'ربط رقم الهاتف أو السنترال'
    },
    details: {
      en: [
        'Connect your phone number',
        'Integrate with existing PBX',
        'Configure call routing',
        'Set up forwarding rules'
      ],
      ar: [
        'ربط رقم هاتفك',
        'التكامل مع السنترال الحالي',
        'تكوين توجيه المكالمات',
        'إعداد قواعد التحويل'
      ]
    }
  },
  {
    icon: <TestTube className="h-8 w-8" />,
    title: {
      en: '4. Test Voice AI',
      ar: '4. اختبار الذكاء الصوتي'
    },
    description: {
      en: 'Test and validate AI performance',
      ar: 'اختبار الذكاء الصوتي'
    },
    details: {
      en: [
        'Make test calls',
        'Validate AI responses',
        'Fine-tune settings',
        'Ensure quality standards'
      ],
      ar: [
        'إجراء مكالمات تجريبية',
        'التحقق من ردود الذكاء الاصطناعي',
        'ضبط الإعدادات',
        'التأكد من معايير الجودة'
      ]
    }
  },
  {
    icon: <PhoneCall className="h-8 w-8" />,
    title: {
      en: '5. Launch Calls and Receive Customers',
      ar: '5. تشغيل المكالمات واستقبال العملاء'
    },
    description: {
      en: 'Go live and start serving customers',
      ar: 'تشغيل المكالمات واستقبال العملاء'
    },
    details: {
      en: [
        'Activate AI voice agent',
        'Start receiving customer calls',
        '24/7 automated service',
        'Real-time call handling'
      ],
      ar: [
        'تفعيل الوكيل الصوتي الذكي',
        'البدء في استقبال مكالمات العملاء',
        'خدمة تلقائية على مدار الساعة',
        'معالجة المكالمات فورياً'
      ]
    }
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: {
      en: '6. Monitor Reports and Continuous Improvement',
      ar: '6. مراقبة التقارير والتطوير المستمر'
    },
    description: {
      en: 'Track performance and optimize',
      ar: 'مراقبة التقارير والتطوير المستمر'
    },
    details: {
      en: [
        'Access detailed analytics',
        'Monitor call performance',
        'Identify improvement areas',
        'Continuous optimization'
      ],
      ar: [
        'الوصول إلى تحليلات مفصلة',
        'مراقبة أداء المكالمات',
        'تحديد مجالات التحسين',
        'التطوير المستمر'
      ]
    }
  }
]

const features = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: {
      en: 'High Security',
      ar: 'أمان عالي'
    },
    description: {
      en: 'Encryption and appropriate protection standards for enterprise use',
      ar: 'تشفير ومعايير حماية مناسبة للاستخدام المؤسسي'
    }
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: {
      en: 'Continuous Availability',
      ar: 'توفر مستمر'
    },
    description: {
      en: 'Ability to receive calls anytime without interruption',
      ar: 'القدرة على استقبال المكالمات في أي وقت دون توقف'
    }
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: {
      en: 'Multi-language Support',
      ar: 'دعم لغات متعددة'
    },
    description: {
      en: 'Supports Arabic, English, and several other languages',
      ar: 'يدعم العربية والإنجليزية وعدد من اللغات الأخرى'
    }
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: {
      en: 'Scalability',
      ar: 'قابلية توسع'
    },
    description: {
      en: 'Can handle large number of calls simultaneously',
      ar: 'يمكنه التعامل مع عدد كبير من المكالمات في الوقت نفسه'
    }
  },
  {
    icon: <BarChart className="h-6 w-6" />,
    title: {
      en: 'Clear Analytics',
      ar: 'تحليلات واضحة'
    },
    description: {
      en: 'Data and metrics to help track performance and improve service',
      ar: 'توفير بيانات وأرقام تساعد في متابعة الأداء وتحسين الخدمة'
    }
  },
  {
    icon: <Settings className="h-6 w-6" />,
    title: {
      en: 'Easy Integration',
      ar: 'تكامل بسيط'
    },
    description: {
      en: 'Easily compatible with existing business systems',
      ar: 'يتوافق بسهولة مع أنظمة العمل الحالية'
    }
  }
]

const technologies = [
  {
    icon: <MessageSquare className="h-6 w-6" />,
    title: {
      en: 'Natural Language Processing',
      ar: 'معالجة اللغة الطبيعية'
    }
  },
  {
    icon: <Mic className="h-6 w-6" />,
    title: {
      en: 'Speech Recognition',
      ar: 'التعرف على الكلام'
    }
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: {
      en: 'Sentiment Analysis',
      ar: 'تحليل المشاعر'
    }
  }
]

export default function HowItWorks() {
  const { locale } = useLanguage()
  const [activeStep, setActiveStep] = useState(0)
  const [showWidget, setShowWidget] = useState(false)
  const [widgetUrl, setWidgetUrl] = useState('')
  
  const isArabic = locale === 'ar'
  const t = {
    title: isArabic ? 'كيف يعمل سندس AI' : 'How Sondos AI Works',
    subtitle: isArabic 
      ? 'اكتشف كيف يحوّل الذكاء الاصطناعي مكالماتك إلى نتائج مذهلة'
      : 'Discover how artificial intelligence transforms your calls into amazing results',
    heroTitle: isArabic 
      ? 'نظام ذكي لاستقبال وفهم المكالمات'
      : 'Smart System for Receiving and Understanding Calls',
    heroDescription: isArabic
      ? 'يقدم النظام تجربة تواصل سلسة مع العملاء من خلال وكلاء صوتيين يفهمون الطلبات ويتعاملون معها بطريقة طبيعية وبسيطة، طوال اليوم.'
      : 'The system provides a seamless communication experience with customers through voice agents that understand and handle requests in a natural and simple way, all day long.',
    howItWorks: isArabic ? 'كيف يعمل النظام؟' : 'How Does the System Work?',
    features: isArabic ? 'المميزات الرئيسية' : 'Key Features',
    technologies: isArabic ? 'تقنيات سندس AI' : 'Sondos AI Technologies',
    techDescription: isArabic 
      ? 'يعتمد النظام على تقنيات حديثة لضمان فهم دقيق وتفاعل مناسب مع العملاء:'
      : 'The system relies on modern technologies to ensure accurate understanding and appropriate interaction with customers:',
    performance: isArabic ? 'أداء موثوق' : 'Reliable Performance',
    getStarted: isArabic ? 'ابدأ الآن' : 'Get Started',
    trySystem: isArabic ? 'هل ترغب بتجربة النظام؟' : 'Want to Try the System?',
    tryDescription: isArabic ? 'يمكن البدء بسهولة وبدون تعقيد.' : 'You can start easily without complications.',
    step: isArabic ? 'خطوة' : 'Step',
  }

  const handleOpenWidget = () => {
    setWidgetUrl('https://app.sondos-ai.com/widget/index.html?assistant_id=11466cb8-a726-4a5e-bd20-fa7b30bbd09e')
    setShowWidget(true)
  }

  return (
    <>
      <SEOHead 
        page="how-it-works"
        title={isArabic ? 'كيف يعمل سندس AI - دليل شامل لتقنية الذكاء الاصطناعي الصوتي' : 'How Sondos AI Works - Complete Guide to AI Voice Technology'}
        description={isArabic 
          ? 'تعرف على كيفية عمل سندس AI خطوة بخطوة. اكتشف كيف يحول الذكاء الاصطناعي المكالمات إلى حلول ذكية وأتمتة متقدمة للأعمال.'
          : 'Learn how Sondos AI works step by step. Discover how artificial intelligence transforms calls into smart solutions and advanced business automation.'
        }
        keywords="how AI works, AI voice technology, artificial intelligence process, AI automation steps, voice AI workflow, machine learning process"
      />
      
      {/* Hero Section */}
      <Section className="bg-gradient-to-br from-[#eef2ff] via-white to-[#f3ecff] pt-32 pb-20 relative overflow-hidden">
        <div className='absolute inset-0 opacity-30'>
          <div className='absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] rounded-full blur-3xl'></div>
          <div className='absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-[#6e59cf] to-[#ff443b] rounded-full blur-3xl'></div>
        </div>
        <Container>
          <div className="relative z-10 text-center mb-16">
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#eef2ff] to-[#f3ecff] border border-[#3d2daa]/20 mb-6'>
              <Phone className='h-5 w-5 text-[#3d2daa]' />
              <span className='text-sm font-medium text-gray-700'>
                {isArabic ? 'وكلاء ذكاء اصطناعي صوتي' : 'AI Voice Agents'}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className='block mb-3 bg-gradient-to-r from-[#3d2daa] via-[#6e59cf] to-[#ff443b] bg-clip-text text-transparent'>
                {t.heroTitle}
              </span>
            </h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
              {t.heroDescription}
            </p>
            
            <div className="flex justify-center">
              <a 
                href="https://app.sondos-ai.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] text-white px-8 py-4 rounded-xl hover:from-[#6e59cf] hover:to-[#3d2daa] transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2 text-lg font-semibold"
              >
                {t.getStarted}
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* How It Works Steps */}
      <Section className="bg-white py-20">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            {t.howItWorks}
          </h2>
          
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => {
                const gradients = [
                  'from-[#3d2daa] to-[#6e59cf]',
                  'from-[#6e59cf] to-[#ff443b]',
                  'from-[#ff443b] to-[#3d2daa]',
                  'from-[#3d2daa] to-[#6e59cf]',
                  'from-[#6e59cf] to-[#ff443b]',
                  'from-[#ff443b] to-[#3d2daa]'
                ]
                
                return (
                  <div 
                    key={index}
                    className="group relative overflow-hidden rounded-2xl bg-white border-2 border-gray-200 hover:border-[#6e59cf] transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${gradients[index]}`}></div>
                    
                    <div className="p-6">
                      <div className={`bg-gradient-to-br ${gradients[index]} text-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform`}>
                        {step.icon}
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                        {step.title[locale as keyof typeof step.title]}
                      </h3>
                      
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                        {step.description[locale as keyof typeof step.description]}
                      </p>
                      
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <ul className="space-y-2">
                          {step.details[locale as keyof typeof step.details].map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-2 text-sm text-gray-700">
                              <CheckCircle className="h-4 w-4 text-[#6e59cf] mt-0.5 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* Key Features */}
      <Section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            {t.features}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#6e59cf] group">
                <div className="bg-gradient-to-br from-[#eef2ff] to-[#f3ecff] text-[#3d2daa] w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {feature.title[locale as keyof typeof feature.title]}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description[locale as keyof typeof feature.description]}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Technologies Section */}
      <Section className="bg-white py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t.technologies}
            </h2>
            
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              {t.techDescription}
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {technologies.map((tech, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-[#eef2ff] to-white rounded-2xl border-2 border-[#3d2daa]/20 hover:border-[#3d2daa] transition-all hover:shadow-lg">
                  <div className="bg-gradient-to-br from-[#3d2daa] to-[#6e59cf] text-white w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                    {tech.icon}
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {tech.title[locale as keyof typeof tech.title]}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Performance Section */}
      <Section className="bg-gradient-to-br from-[#eef2ff] via-white to-[#f3ecff] py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
              {t.performance}
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg border-2 border-[#3d2daa]/20">
                <div className="bg-gradient-to-r from-[#3d2daa] to-[#6e59cf] text-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-xl">
                  99.9%
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isArabic ? 'دقة عالية في فهم المكالمات' : 'High Call Understanding Accuracy'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {isArabic ? 'دقة عالية في فهم المكالمات تصل إلى 99.9%' : 'Call understanding accuracy up to 99.9%'}
                </p>
              </div>
              
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg border-2 border-[#6e59cf]/20">
                <div className="bg-gradient-to-r from-[#6e59cf] to-[#ff443b] text-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-xl">
                  &lt; 2{isArabic ? 'ث' : 's'}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isArabic ? 'زمن استجابة' : 'Response Time'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {isArabic ? 'زمن استجابة أقل من ثانيتين' : 'Response time less than 2 seconds'}
                </p>
              </div>
              
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg border-2 border-[#ff443b]/20">
                <div className="bg-gradient-to-r from-[#ff443b] to-[#3d2daa] text-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-xl">
                  24/7
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isArabic ? 'تشغيل مستمر' : 'Continuous Operation'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {isArabic ? 'تشغيل مستمر 24/7' : 'Continuous operation 24/7'}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-r from-[#3d2daa] via-[#6e59cf] to-[#3d2daa] py-20 relative overflow-hidden">
        <div className='absolute inset-0 opacity-10'>
          <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
          <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl'></div>
        </div>
        <Container>
          <div className="relative z-10 text-center text-white max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t.trySystem}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t.tryDescription}
            </p>
            <a
              href="https://app.sondos-ai.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#3d2daa] hover:bg-gray-100 px-10 py-4 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              {t.getStarted}
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </Container>
      </Section>

      {showWidget && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm' onClick={() => setShowWidget(false)}>
          <div className='relative w-full max-w-2xl h-[80vh] bg-white rounded-2xl shadow-2xl' onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setShowWidget(false)}
              className='absolute -top-4 -right-4 w-10 h-10 bg-[#ff443b] hover:bg-[#ff443b]/90 text-white rounded-full flex items-center justify-center shadow-lg z-10 transition-colors'
              aria-label='Close'
            >
              ✕
            </button>
            <iframe
              src={widgetUrl}
              className='w-full h-full rounded-2xl'
              title='Sondos AI Demo'
            />
          </div>
        </div>
      )}
    </>
  )
}
