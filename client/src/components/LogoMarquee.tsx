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

  // تكرار الشعارات 3 مرات لإنشاء تأثير حلقة مستمرة
  const duplicatedLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos]

  return (
    <div 
      ref={ref}
      className={`
        relative overflow-hidden w-full
        transition-all duration-1000 ease-out
        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ height: '80px' }}
    >
      {/* Gradient overlays for fade effect */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent"></div>
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent"></div>
      
      <div className="marquee-container">
        <div className="marquee-content">
          {duplicatedLogos.map((partner, index) => (
            <div
              key={`${partner.iconSlug}-${index}`}
              className='logo-item'
            >
              <img
                src={`https://cdn.simpleicons.org/${partner.iconSlug}/${partner.color}`}
                alt={partner.name}
                className='h-10 w-auto'
                title={partner.name}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-100% / 3));
          }
        }
        
        .marquee-container {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        
        .marquee-content {
          display: flex;
          align-items: center;
          gap: 3rem;
          animation: scroll 30s linear infinite;
        }
        
        .marquee-content:hover {
          animation-play-state: paused;
        }
        
        .logo-item {
          flex-shrink: 0;
          opacity: 0.7;
          transition: all 0.3s ease;
        }
        
        .logo-item:hover {
          opacity: 1;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  )
}
