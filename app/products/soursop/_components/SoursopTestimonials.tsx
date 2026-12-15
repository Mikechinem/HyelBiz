import Image from 'next/image'

export type SoursopTestimonial = {
  name: string
  quote: string
  image: string
}

const testimonials: SoursopTestimonial[] = [
  {
    name: 'James, Lagos',
    quote: "Between Lagos traffic and daily hustle, my nerves were always on edge and I barely slept well. A cup of HYELBIZ Soursop Tea at night calms my whole system down and gives me deep, restful sleep.",
    image: 'https://ik.imagekit.io/j1e78ujalr/HyelBiz/teaxxx%20(3).png?updatedAt=1797311685518',
  },
  {
    name: 'Halima, Jos',
    quote: 'In this Jos weather, nothing beats a warm cup of HYELBIZ Soursop Tea before bed. It helps flush out my system, relaxes my body after a long day, and helps me sleep peacefully through the night.',
    image: 'https://ik.imagekit.io/j1e78ujalr/HyelBiz/soarteaxzx%20(6).png?updatedAt=1797311684822',
  },
  {
    name: 'Mrs Adeleye, Abuja',
    quote: "Abuja work stress used to leave me drained and heavy, and I don’t like relying on random sleep meds. Since I started taking HYELBIZ Soursop Tea, my body feels stronger, my system is cleaner, and I sleep like a baby. Worth every naira.",
    image: 'https://ik.imagekit.io/j1e78ujalr/HyelBiz/soarteaxzx%20(8).png?updatedAt=1797311685273',
  },
]

export default function SoursopTestimonials() {

  return (
    <section
      aria-labelledby="soursop-testimonials-title"
      style={{ maxWidth: '1240px', margin: '0 auto', padding: 'clamp(2.5rem, 6vw, 5rem) clamp(1rem, 4vw, 2rem)' }}
    >
      <header style={{ maxWidth: '700px', margin: '0 auto 2rem', textAlign: 'center' }}>
        <p className="letter-kicker">Customer experiences</p>
        <h2 id="soursop-testimonials-title" style={{ fontSize: 'clamp(32px, 5vw, 44px)', lineHeight: 1.1 }}>What customers say</h2>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: 'clamp(1rem, 2.5vw, 1.5rem)',
        }}
      >
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            style={{
              overflow: 'hidden',
              border: '1px solid rgba(35, 77, 58, 0.15)',
              borderRadius: '1.1rem',
              background: 'rgba(35, 77, 58, 0.045)',
              boxShadow: '0 8px 24px rgba(16, 50, 33, 0.08)',
            }}
          >
            <Image
              src={testimonial.image}
              alt=""
              aria-hidden="true"
              width={1000}
              height={720}
              sizes="(max-width: 800px) 100vw, 33vw"
              style={{ display: 'block', width: '100%', height: '190px', objectFit: 'cover' }}
            />
            <div style={{ padding: 'clamp(1.1rem, 3vw, 1.5rem)' }}>
              <p style={{ margin: '0 0 1rem', fontSize: 'clamp(1.15rem, 2vw, 1.25rem)', fontWeight: 600, lineHeight: 1.6 }}>
                “{testimonial.quote}”
              </p>
              <footer style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.5rem' }}>
                <strong style={{ color: '#1e5b3d', fontSize: '1.1rem', fontWeight: 800 }}>{testimonial.name}</strong>
              </footer>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
