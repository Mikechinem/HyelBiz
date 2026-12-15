import type { Metadata } from 'next'
import Image from 'next/image'
import ProductOrderForm from './_components/ProductOrderForm'
import SoursopTestimonials from './_components/SoursopTestimonials'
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
      <style>{`
        .tea-page a.order-submit,
        .tea-page button.order-submit,
        .tea-page button[type="submit"] {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 9999px;
          background: linear-gradient(180deg, #39825a 0%, #1e5b3d 100%);
          color: #fff;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 5px 0 #12432c, 0 9px 18px rgba(16, 50, 33, 0.24);
          transition: transform 160ms ease, box-shadow 160ms ease, filter 160ms ease;
        }

        .tea-page a.order-submit:hover,
        .tea-page button.order-submit:hover,
        .tea-page button[type="submit"]:hover {
          transform: translateY(-2px);
          filter: brightness(1.06);
          box-shadow: 0 7px 0 #12432c, 0 12px 20px rgba(16, 50, 33, 0.28);
        }

        .tea-page a.order-submit:active,
        .tea-page button.order-submit:active,
        .tea-page button[type="submit"]:active {
          transform: translateY(3px);
          box-shadow: 0 2px 0 #12432c, 0 4px 9px rgba(16, 50, 33, 0.2);
        }

        .tea-page a.order-submit:focus-visible,
        .tea-page button.order-submit:focus-visible,
        .tea-page button[type="submit"]:focus-visible {
          outline: 3px solid #c8a64f;
          outline-offset: 4px;
        }

      `}</style>

      <article className="letter-shell">
        <section className="letter-opening" aria-labelledby="page-title">
          <div className="headline-block">
            <h1 className="letter-headline" id="page-title">Busy hardworking <span className="headline-highlight">Nigerians over 40+</span></h1>
            <p className="letter-subheadline">  Are finally getting relief from stress related conditions that make it hard for you to sleep at night</p>
          </div>
              
              
              <figure className="letter-image letter-image-main">
            <div className="hero-image-emphasis">
              <Image
                src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/teabpacka_shortreat.png"
                alt="HYELBIZ Soursop Tea campaign image"
                width={900}
                height={1050}
                priority
                sizes="(max-width: 800px) 100vw, 43vw"
              />
            </div>
            <div className="hero-offer-details" aria-label="Price and delivery details">
              <div className="hero-offer-price-wrap">
                <p>Available now</p>
                <strong>N25,000</strong>
              </div>
              <ul>
                <li><span aria-hidden="true">✓</span>Payment on delivery</li>
                <li><span aria-hidden="true">✓</span>Free delivery</li>
                <li><span aria-hidden="true">✓</span>Nationwide delivery</li>
              </ul>
            </div>
            <a className="order-submit symptom-benefits-cta hero-picture-cta" href="#order">Get the wellness pack <span aria-hidden="true">↓</span></a>
          </figure>
        </section>

        <section className="letter-signoff-section" aria-label="A before- or after-work routine">
          <div className="letter-signoff-wrapper">
            <div className="letter-signoff-layout">
            <Image
              className="letter-signoff-image"
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/releief_and%20free_before%20and%20after.png?updatedAt=1796992261571"
              alt="Before-and-after comparison graphic"
              width={900}
              height={1050}
              sizes="(max-width: 800px) 100vw, 42vw"
            />
            <div className="letter-copy">
            <div
              className="letter-signoff-card"
              style={{
                margin: '1.25rem 0',
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                border: '1px solid rgba(35, 77, 58, 0.16)',
                borderRadius: '1.25rem',
                background: 'rgba(35, 77, 58, 0.055)',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.06)',
              }}
            >
              <p
                className="letter-signoff"
                style={{ fontSize: 'clamp(1.25rem, 2.4vw, 2rem)', fontWeight: 700, lineHeight: 1.3, textAlign: 'center' }}
              >
                You want to start tomorrow <strong style={{ background: 'linear-gradient(transparent 68%, rgba(206, 169, 77, 0.28) 68%)' }}>feeling switched on</strong>, then come home able to{' '}
                <strong style={{ background: 'linear-gradient(transparent 68%, rgba(206, 169, 77, 0.28) 68%)' }}>settle into your own evening</strong>. You can make that transition with a small routine of your own and a cup of{' '}
                <strong style={{ background: 'linear-gradient(transparent 68%, rgba(206, 169, 77, 0.28) 68%)' }}>HYELBIZ Soursop Tea</strong> as your <strong style={{ background: 'linear-gradient(transparent 68%, rgba(206, 169, 77, 0.28) 68%)' }}>before- or after-work moment</strong>.
              </p>
            </div>
            </div>
          </div>
          </div>
        </section>

        <section className="symptom-benefits" aria-labelledby="symptom-benefits-title">
          <div className="symptom-benefits-heading">
            <h2 id="symptom-benefits-title">Take charge of your body now.</h2>
          </div>
          <div className="symptom-benefits-content">
            <Image
              className="symptom-benefits-image"
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/teaxxx%20(1).png"
              alt="Soursop tea image"
              width={1000}
              height={850}
              sizes="(max-width: 800px) 100vw, 42vw"
            />
            <ul className="symptom-benefits-list" aria-label="Symptoms and desired outcomes">
              <li><span className="symptom-benefit-issue"><span aria-hidden="true">×</span>Headache &amp; dizziness</span><span className="symptom-benefit-result"><span aria-hidden="true">✓</span>Clear, steady head</span></li>
              <li><span className="symptom-benefit-issue"><span aria-hidden="true">×</span>Muscle tension or aches</span><span className="symptom-benefit-result"><span aria-hidden="true">✓</span>Relaxed, pain-free muscles</span></li>
              <li><span className="symptom-benefit-issue"><span aria-hidden="true">×</span>Stomach upset</span><span className="symptom-benefit-result"><span aria-hidden="true">✓</span>Settled stomach</span></li>
              <li><span className="symptom-benefit-issue"><span aria-hidden="true">×</span>Racing heartbeat</span><span className="symptom-benefit-result"><span aria-hidden="true">✓</span>Steady heartbeat</span></li>
              <li><span className="symptom-benefit-issue"><span aria-hidden="true">×</span>Lasting fatigue</span><span className="symptom-benefit-result"><span aria-hidden="true">✓</span>Lasting energy</span></li>
              <li><span className="symptom-benefit-issue"><span aria-hidden="true">×</span>Unexplained weight loss</span><span className="symptom-benefit-result"><span aria-hidden="true">✓</span>Stable weight</span></li>
            </ul>
          </div>
          <aside className="symptom-benefits-offer" aria-label="Price and delivery details">
            <div className="symptom-benefits-offer-price-wrap">
              <p className="symptom-benefits-offer-label">Available now</p>
              <p className="symptom-benefits-price">N25,000</p>
            </div>
            <ul>
              <li><span aria-hidden="true">✓</span>Payment on delivery</li>
              <li><span aria-hidden="true">✓</span>Free delivery</li>
              <li><span aria-hidden="true">✓</span>Nationwide delivery</li>
            </ul>
            <a className="order-submit symptom-benefits-cta" href="#soursop-order-form">Order now <span aria-hidden="true">↓</span></a>
          </aside>
        </section>

        <section className="workday-info livelihood-section" aria-labelledby="livelihood-title">
          <div className="workday-info-copy">
            <h2 id="livelihood-title">When Your Body Runs Clean, Your Livelihood Thrives</h2>
            <p>
              When your body is thoroughly detoxified, its active engines power not just your body,
              but your livelihood, including your success at work or at home.
            </p>
          </div>
          <div
            className="livelihood-images"
            aria-label="Images accompanying the section about wellbeing and livelihood"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}
          >
            <Image
              className="workday-info-image"
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/teaxxx%20(3).png"
              alt="Illustration of a person holding their head"
              width={1000}
              height={850}
              sizes="(max-width: 800px) 45vw, 20vw"
            />
            <Image
              className="workday-info-image"
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/headAche.png"
              alt="Soursop tea"
              width={1000}
              height={850}
              sizes="(max-width: 800px) 45vw, 20vw"
            />
          </div>
        </section>

        <section className="letter-list-section" id="evening-list" aria-labelledby="list-title">
          <article className="evening-article">
            <div className="evening-article-top">
              <header className="evening-article-header">
                <p className="letter-kicker">A list for busy working days</p>
                <h2 id="list-title">Five things that may make it harder to settle at night</h2>
                <p>Sleep can be affected by more than one thing. These are common possibilities to notice after a full workday; they will not apply to everyone.</p>
              </header>
              <figure className="evening-article-image">
                <Image
                  src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/sleepelessxed.png"
                  alt="Illustration accompanying an article about settling at night"
                  width={1200}
                  height={900}
                  sizes="(max-width: 800px) 100vw, 42vw"
                />
              </figure>
            </div>
            <ol className="evening-list">
              {eveningIdeas.map((idea) => (
                <li className="evening-item" key={idea.number}>
                  <span className="evening-number" aria-hidden="true">{idea.number}</span>
                  <div><h3>{idea.title}</h3><p>{idea.text}</p></div>
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="workday-info" aria-labelledby="workday-info-title">
          <div className="workday-info-copy">
            <p className="letter-kicker">Understanding your body after work</p>
            <h2 id="workday-info-title">How a long workday can affect your body</h2>
            <p>Some tiredness can come after deep, focused work. Working for a long time without a break may bring on a headache or make your muscles and joints feel sore. Sitting still too long can also make your body feel stiff.</p>
          </div>
          <Image
            className="workday-info-image"
            src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/headcahe_no%20sleep.png?updatedAt=1796987795980"
            alt="Illustration about tiredness after a long workday"
            width={1200}
            height={900}
            sizes="(max-width: 800px) 100vw, 42vw"
          />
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
              src="https://ik.imagekit.io/j1e78ujalr/HyelBiz/sleepeWell.png"
              alt="Tea bags included with HYELBIZ Soursop Tea"
              width={600}
              height={400}
              sizes="(max-width: 800px) 48vw, 18vw"
            />
          </div>
          <div className="tea-letter-copy">
            <p className="letter-kicker">A cup for your before- or after-work routine</p>
            <h2 id="tea-letter-title">Get Relief Fast. SLEEP WELL Anytime You Want</h2>
            <p className="product-intro-description">A familiar tea-bag drink you can make part of your transition between work and home.</p>
            <ul className="product-intro-points">
              <li><strong>A simple pause:</strong> make a warm cup before or after work.</li>
              <li><strong>A few minutes offline:</strong> use the steeping time to step away from work messages.</li>
              <li><strong>Your cup, your way:</strong> enjoy it plain, or add honey or ginger if the pack directions allow.</li>
              <li><strong>Easy to follow:</strong> prepare it using the directions printed on the product pack.</li>
            </ul>
            <a className="order-submit symptom-benefits-cta" href="#order">View pack options <span aria-hidden="true">↓</span></a>
          </div>
        </section>
        </div>

        <SoursopTestimonials />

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
