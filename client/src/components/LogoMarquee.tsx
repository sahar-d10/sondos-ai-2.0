import { useInView } from 'react-intersection-observer'

type PartnerLogo = { name: string; iconSlug: string; color: string }

// شعارات الشركاء المتكاملة من صفحة التكاملات مع ألوانها الأصلية
const partnerLogos: PartnerLogo[] = [
  { name: 'Google Drive', iconSlug: 'googledrive', color: '4285F4' },
  { name: 'Dropbox', iconSlug: 'dropbox', color: '0061FF' },
  { name: 'HubSpot', iconSlug: 'hubspot', color: 'FF7A59' },
  { name: 'Intercom', iconSlug: 'intercom', color: '0066FF' },
  { name: 'Asana', iconSlug: 'asana', color: 'F06A6A' },
  { name: 'Airtable', iconSlug: 'airtable', color: 'FCB400' },
  { name: 'Slack', iconSlug: 'slack', color: '4A154B' },
  { name: 'Salesforce', iconSlug: 'salesforce', color: '00A1E0' },
  { name: 'Zendesk', iconSlug: 'zendesk', color: '03363D' },
  { name: 'Stripe', iconSlug: 'stripe', color: '008CDD' },
]

export default function LogoMarquee() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  // تكرار الشعارات لإنشاء تأثير حلقة مستمرة
  const duplicatedLogos = [...partnerLogos, ...partnerLogos]

  return (
    <div 
      ref={ref}
      className={`
        relative overflow-hidden
        transition-all duration-1000 ease-out
        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      {/* Gradient overlays for fade effect */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-gray-50 to-transparent"></div>
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-gray-50 to-transparent"></div>
      
      <div className="flex animate-marquee hover:pause-animation">
        {duplicatedLogos.map((partner, index) => (
          <div
            key={`${partner.iconSlug}-${index}`}
            className='mx-8 flex items-center justify-center transition-all duration-300 hover:scale-110'
          >
            <img
              src={`https://cdn.simpleicons.org/${partner.iconSlug}/${partner.color}`}
              alt={partner.name}
              className='h-10 md:h-12 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300'
              title={partner.name}
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-marquee {
          display: inline-flex;
          animation: marquee 20s linear infinite;
          will-change: transform;
        }
        
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
