import type { Metadata } from 'next'
import Image from 'next/image'
import ProductOrderForm from './_components/ProductOrderForm'
import { formatNaira, soursopOrderConfig } from '@/lib/products/soursop-config'

export const metadata: Metadata = {
  title: 'A note for the end of a long workday | HYELBIZ Soursop Tea',
  description: 'A letter-style introduction to HYELBIZ Soursop Tea and a few simple ways to mark the end of a busy day.',
  robots: { index: false, follow: false },
}

const eveningIdeas = [
  {
    number: '01',
    title: 'A mind still carrying the workday',
    text: 'Long hours, traffic, deadlines, and tomorrow’s to-do list can keep your attention on work as bedtime approaches.',
  },
  {
    number: '02',
    title: 'Caffeine later in the day',
    text: 'Coffee, black tea, cola, and energy drinks contain caffeine. Having them closer to bedtime may make it harder to fall asleep.',
  },
  {
    number: '03',
    title: 'A late, heavy meal',
    text: 'A large meal close to bedtime may leave you uncomfortable when you are trying to settle down.',
  },
  {
    number: '04',
    title: 'The day’s physical strain',
    text: 'Long hours sitting at a desk, standing, or commuting can leave your body feeling uncomfortable. Notice whether that seems to affect your evening.',
  },
  {
    number: '05',
    title: 'Noise, light, or room temperature',
    text: 'Street noise, bright light, or a room that feels too hot or too cold may interrupt your rest.',
  },
]

export default function SoursopPage() {
  return (
    <main className="tea-page" id="top">

      <article className="letter-shell">
        <section className="letter-opening" aria-labelledby="page-title">
          <div className="headline-block">
            <h1 className="letter-headline" id="page-title">Busy hardworking <span className="headline-highlight">Nigerians over 40+</span></h1>
            <p className="letter-subheadline">  Are finally getting relief from stress related conditions that make it hard for you to sleep at night</p>
          </div>
              
              
              <figure className="letter-image letter-image-main">
            <Image
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/releief_and%20free_before%20and%20after.png"
              alt="Introduction comparison graphic"
              width={900}
              height={1050}
              priority
              sizes="(max-width: 800px) 100vw, 43vw"
            />
            <figcaption>For the days that seem to follow you home.</figcaption>
            <a className="letter-cta hero-picture-cta" href="#order">Get the wellness pack <span aria-hidden="true">↓</span></a>
          </figure>
             <div className="letter-copy">
            <p className="letter-lede">By the end of a long shift, even simple things can feel heavier. Hours at a desk, on your feet, and in traffic can leave your body worn out before you get home.</p>
            <p>But the workday can stay with you: unfinished tasks, tomorrow’s plans, and messages still coming in. Your body is tired, yet your mind keeps replaying the day.</p>
            <p className="letter-signoff">You want to start tomorrow feeling switched on, then come home able to settle into your own evening. Try marking that transition with a small routine of your own; a cup of HYELBIZ Soursop Tea can be part of your before- or after-work moment.</p>
            <a className="letter-cta" href="#evening-list">See what may keep you restless <span aria-hidden="true">↓</span></a>
          </div>

        </section>

        <section className="letter-list-section" id="evening-list" aria-labelledby="list-title">
          <div className="list-intro">
            <p className="letter-kicker">A list for busy working days</p>
            <h2 id="list-title">Five things that may make it harder to settle at night</h2>
            <p>Sleep can be affected by more than one thing. These are common possibilities to notice after a full workday; they will not apply to everyone.</p>
          </div>
          <ol className="evening-list">
            {eveningIdeas.map((idea) => (
              <li className="evening-item" key={idea.number}>
                <span className="evening-number" aria-hidden="true">{idea.number}</span>
                <div><h3>{idea.title}</h3><p>{idea.text}</p></div>
                <span className="list-mark" aria-hidden="true">✳</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="product-intro-wrapper">
        <section className="tea-letter" aria-labelledby="tea-letter-title">
          <div className="tea-letter-images" aria-label="HYELBIZ Soursop Tea packaging and tea bags">
            <Image
              className="tea-product-main-image"
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/HYELBIZ-SOURSOP-TEA.jpg.jpeg?updatedAt=1796990326752"
              alt="HYELBIZ Soursop Tea product pack"
              width={900}
              height={760}
              sizes="(max-width: 800px) 100vw, 42vw"
            />
            <Image
              className="tea-bags-image"
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/tebags_naija%20(2).png"
              alt="Tea bags included with HYELBIZ Soursop Tea"
              width={600}
              height={400}
              sizes="(max-width: 800px) 48vw, 18vw"
            />
          </div>
          <div className="tea-letter-copy">
            <p className="letter-kicker">A cup for your before- or after-work routine</p>
            <h2 id="tea-letter-title">Meet HYELBIZ Soursop Tea</h2>
            <p>A familiar tea-bag drink you can make part of your transition between work and home.</p>
            <ul className="product-intro-points">
              <li><strong>A simple pause:</strong> make a warm cup before or after work.</li>
              <li><strong>A few minutes offline:</strong> use the steeping time to step away from work messages.</li>
              <li><strong>Your cup, your way:</strong> enjoy it plain, or add honey or ginger if the pack directions allow.</li>
              <li><strong>Easy to follow:</strong> prepare it using the directions printed on the product pack.</li>
            </ul>
            <a className="letter-cta letter-cta-secondary" href="#order">View pack options <span aria-hidden="true">↓</span></a>
          </div>
        </section>
        </div>

        <section className="offer-section" id="order" aria-labelledby="offer-title">
          <div className="offer-heading">
            <p className="letter-kicker">HYELBIZ Soursop Tea</p>
            <h2 id="offer-title">Choose your pack</h2>
            <p>Select one of the available quantities. Your order total updates to match your selection.</p>
          </div>
          <div className="offer-summary" aria-label="Available pack prices">
            {soursopOrderConfig.offers.map((offer) => (
              <div className="offer-summary-item" key={offer.id}>
                <span>{offer.label}</span>
                <strong>{formatNaira(offer.price)}</strong>
              </div>
            ))}
          </div>
          <ProductOrderForm config={soursopOrderConfig} />
        </section>

        <footer className="letter-footer">
          <p>Thank you for taking a moment with HYELBIZ.</p>
          <p className="footer-signature">HYELBIZ</p>
          <a href="#top">Back to the beginning ↑</a>
        </footer>
      </article>
    </main>
  )
}
