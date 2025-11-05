import { useInView } from 'react-intersection-observer'

type PartnerLogo = { name: string; iconSlug: string }

// شعارات الشركاء المتكاملة من صفحة التكاملات
const partnerLogos: PartnerLogo[] = [
  { name: 'Google Drive', iconSlug: 'googledrive' },
  { name: 'Dropbox', iconSlug: 'dropbox' },
  { name: 'HubSpot', iconSlug: 'hubspot' },
  { name: 'Intercom', iconSlug: 'intercom' },
  { name: 'Asana', iconSlug: 'asana' },
  { name: 'Airtable', iconSlug: 'airtable' },
  { name: 'Slack', iconSlug: 'slack' },
  { name: 'Salesforce', iconSlug: 'salesforce' },
  { name: 'Zendesk', iconSlug: 'zendesk' },
  { name: 'Stripe', iconSlug: 'stripe' },
]

export default function LogoMarquee() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <div 
      ref={ref}
      className={`
        flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16 px-4
        transition-all duration-1000 ease-out
        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      {partnerLogos.map((partner, index) => (
        <div
          key={partner.iconSlug}
          className='flex items-center justify-center transition-all duration-300 hover:scale-110'
          style={{
            transitionDelay: `${index * 50}ms`
          }}
        >
          <img
            src={`https://cdn.simpleicons.org/${partner.iconSlug}/9CA3AF`}
            alt={partner.name}
            className='h-8 md:h-10 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0'
            title={partner.name}
          />
        </div>
      ))}
    </div>
  )
}
