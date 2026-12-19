import { Link } from 'react-router-dom'
import { ROLES } from '../data/mockData'

const services = [
  {
    num: '01',
    title: 'Donate in kind',
    text: 'List clothes, food, books, and school supplies—turn surplus into support for children in care homes.',
  },
  {
    num: '02',
    title: 'Verified orphanages',
    text: 'Discover genuine needs from registered homes and connect your gifts with those who need them most.',
  },
  {
    num: '03',
    title: 'Transparent giving',
    text: 'Receive acknowledgment and feedback from orphanage teams while coordinators monitor every donation.',
  },
]

export default function Home() {
  return (
    <div className="home-page">
      <section className="homura-hero homura-hero--bg homura-photo-bg homura-photo-bg--home">
        <div className="homura-hero-overlay" aria-hidden />
        <div className="homura-hero-inner">
          <div className="homura-hero-copy">
            <p className="homura-label">Digital Donation Platform</p>
            <h1>Small Contributions. Meaningful Changes. Brighter Futures.</h1>
            <p className="homura-hero-lead">
              Every child deserves the essentials to learn, grow, and live with dignity. Give what you
              can—simply, freely, and with confidence.
            </p>
            <Link to={`/login?role=${ROLES.DONOR}`} className="homura-btn homura-btn-dark">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="homura-about homura-section">
        <div className="homura-section-inner">
          <p className="homura-label">About</p>
          <h2>Built on trust, designed for generous communities</h2>
          <div className="homura-prose">
            <p>
              Every child deserves access to the essentials they need to learn, grow, and live with
              dignity. Your unused or extra belongings can make a meaningful difference in the
              lives of children living in care homes across India.
            </p>
            <p>
              Our platform makes donating simple, free, and transparent. List the goods you wish to
              contribute, discover verified orphanages with genuine needs, and connect your donations
              with the children who need them most. From clothing, books, and school supplies to
              everyday essentials, every useful contribution has the potential to bring comfort and
              opportunity.
            </p>
            <p>
              We believe giving should be built on trust. Every listed need is reviewed, orphanages
              can acknowledge donations and share feedback, and coordinators help monitor the process
              to ensure responsible and transparent giving.
            </p>
            <p>
              <strong>
                Don&apos;t let useful things go unused when they can make a difference. Give what you
                can. Support a child. Help build a better tomorrow.
              </strong>
            </p>
          </div>
        </div>
      </section>

      <section className="homura-services homura-section">
        <div className="homura-section-inner">
          <p className="homura-label">Services</p>
          <h2 className="homura-section-title">How we support your giving</h2>
          <p className="homura-section-sub">
            A clear path from listing items to making a real difference in a child&apos;s life.
          </p>
          <div className="homura-service-grid">
            {services.map((s) => (
              <article key={s.num} className="homura-service-card">
                <p className="homura-service-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="homura-cta homura-section">
        <div className="homura-section-inner">
          <h2>Begin your donation journey today</h2>
          <p>
            Join donors who turn everyday items into comfort, learning, and hope for children across
            India.
          </p>
          <Link to={`/login?role=${ROLES.DONOR}`} className="homura-btn homura-btn-outline">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  )
}