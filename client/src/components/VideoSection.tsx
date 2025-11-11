import { useInView } from 'react-intersection-observer'

export default function VideoSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <section className="py-10 md:py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`
            w-full flex justify-center
            transition-all duration-1000 ease-out
            ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
        >
          <div className="w-full md:w-[85%] lg:w-[70%] xl:w-[65%]">
            <video
              src="/sonsodv1.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              className="
                w-full rounded-2xl
                shadow-[0_10px_40px_rgba(0,0,0,0.12)]
                hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]
                transition-shadow duration-300
              "
              style={{
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
