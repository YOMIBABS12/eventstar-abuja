import { useMemo, useState } from 'react'

const WHATSAPP = '2348087112297'
const PHONE = '08087112297'
const EMAIL = 'theeventstarmanagement@gmail.com'
const img = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

type Category = 'All' | 'Weddings' | 'Birthdays' | 'Corporate'
const gallery: { src: string; title: string; category: Exclude<Category, 'All'> }[] = [
  { src: img('photo-1519167758481-83f550bb49b3'), title: 'Elegant wedding reception', category: 'Weddings' },
  { src: img('photo-1530103862676-de8c9debad1d'), title: 'Joyful birthday celebration', category: 'Birthdays' },
  { src: img('photo-1511578314322-379afb476865'), title: 'Corporate gathering', category: 'Corporate' },
  { src: img('photo-1464366400600-7168b8af9bc3'), title: 'Luxury table styling', category: 'Weddings' },
  { src: img('photo-1527529482837-4698179dc6ce'), title: 'Birthday party details', category: 'Birthdays' },
  { src: img('photo-1540575467063-178a50c2df87'), title: 'Conference and corporate events', category: 'Corporate' },
]
const services = [
  { title: 'Event Planning', tag: 'From Vision to Reality', text: 'Full planning for weddings, birthdays, luxury showers, soirees, and corporate gatherings, shaped around your vision from day one.' },
  { title: 'Event Coordination', tag: 'Flawless Execution', text: 'On the day coordination that keeps vendors, timing, and every moving part in order, so you can enjoy your own event.' },
  { title: 'Event Consultation', tag: 'Expert Guidance', text: 'Clear, honest guidance on budget, vendors, and design choices, so you plan with confidence and avoid costly mistakes.' },
]
const eventTypes = ['Weddings', 'Birthdays', 'Luxury Showers', 'Soirees', 'Corporate Events', 'Traditional Ceremonies']
const steps = [
  { title: 'Tell us about your event', text: 'Share your event type, date, location, and estimated number of guests.' },
  { title: 'We plan the details', text: 'We shape your vision into a clear plan, vendors, timing, and styling included.' },
  { title: 'We coordinate the day', text: 'Our team runs the day behind the scenes, flawless execution, no stress for you.' },
  { title: 'You enjoy the moment', text: 'Celebrate with your guests while we handle everything else. Vibes, not stress.' },
]
const faqs = [
  { q: 'How do I book EventStar?', a: 'Fill the booking form on this page or send a WhatsApp message to 08087112297 with your event type, date, location, and estimated guests. We will get back to you as soon as possible.' },
  { q: 'Which events do you plan?', a: 'Weddings, birthdays, luxury showers, soirees, traditional ceremonies, and corporate events.' },
  { q: 'Where are you based, and do you travel?', a: 'We are based in Abuja and available to travel nationwide. Tell us your event location in the form.' },
  { q: 'Can you coordinate an event I already planned?', a: 'Yes. Our event coordination service handles on the day execution, vendors, and timing, even if you planned the event yourself.' },
  { q: 'How early should I book?', a: 'The earlier the better, especially for weddings and peak dates. Send your date and we will confirm availability.' },
]

export default function App() {
  const [category, setCategory] = useState<Category>('All')
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [form, setForm] = useState({ name: '', phone: '', type: 'Wedding', date: '', location: '', guests: '', message: '' })
  const shown = useMemo(() => gallery.filter((g) => category === 'All' || g.category === category), [category])
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const lines = [
      'Hello EventStar, I would like to plan an event.', '',
      `Name: ${form.name}`, `Phone / WhatsApp: ${form.phone}`, `Event type: ${form.type}`,
      form.date && `Event date: ${form.date}`, form.location && `Event location: ${form.location}`,
      form.guests && `Estimated number of guests: ${form.guests}`, form.message && `Message: ${form.message}`,
    ].filter(Boolean)
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
  }

  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark">E</span>
          <span>EventStar<small>EVENT PLANNING · EST 2022</small></span></a>
        <nav><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#process">Process</a><a href="#contact">Contact</a></nav>
        <a className="btn btn-gold btn-small" href="#book">Plan My Event</a>
      </header>
      <main id="top">
        <section className="hero">
          <img src={img('photo-1519167758481-83f550bb49b3', 2000)} alt="Elegant event planned by EventStar Abuja" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">EventStar · Abuja Event Planner</p>
            <h1>Bringing your vision to life</h1>
            <p className="hero-sub">Seamless, unforgettable events in Abuja and nationwide. It is all about the details, where every detail sparkles.</p>
            <div className="hero-actions"><a className="btn btn-gold" href="#book">Plan My Event</a><a className="btn btn-ghost" href="#portfolio">View Our Work</a></div>
          </div>
        </section>

        
        <section className="stats" aria-label="EventStar at a glance">
          <div className="stat"><strong>Est. 2022</strong><span>Planning celebrations since 20 July 2022</span></div>
          <div className="stat"><strong>Abuja</strong><span>Based in Abuja, available nationwide</span></div>
          <div className="stat"><strong>6</strong><span>Event types, weddings to corporate</span></div>
          <div className="stat"><strong>3</strong><span>Services, planning, coordination, consultation</span></div>
        </section>

        <section className="section about">
          <p className="eyebrow dark">About EventStar</p>
          <h2>Your event deserves vibes, not stress</h2>
          <p>EventStar is an Abuja event planning studio, established in 2022, curating unforgettable moments for weddings, birthdays, luxury showers, soirees, and corporate events. Every celebration deserves thoughtful planning and seamless execution, and we turn ideas into beautifully executed moments with intentional planning and attention to detail.</p>
          <p>From luxe weddings to dreamy showers and corporate gatherings, wherever you are, we are ready to sprinkle the sparkle. Based in Abuja, available to travel nationwide.</p>
          <div className="chips">{eventTypes.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        </section>

        
        <section className="section" id="archive">
          <p className="eyebrow dark">Selected work</p>
          <h2>An archive of unforgettable nights</h2>
          <p className="muted">Sample event concepts showing how EventStar celebrations will be presented. Real event photos, names, and dates will replace these with the owner.</p>
          <div className="cases">
            <article className="case">
              <img src={img('photo-1519167758481-83f550bb49b3')} alt="Sample luxury wedding concept" loading="lazy" />
              <div className="case-body"><p className="case-meta">Sample concept · Wedding · Abuja</p>
                <h3>The Golden Abuja Wedding</h3>
                <p>A luxe celebration planned from vision to final toast, thoughtful details, seamless coordination, and a room that sparkles in every photo.</p>
                <a className="btn btn-gold btn-small" href="#book">Plan a wedding like this</a></div>
            </article>
            <article className="case">
              <img src={img('photo-1530103862676-de8c9debad1d')} alt="Sample birthday celebration concept" loading="lazy" />
              <div className="case-body"><p className="case-meta">Sample concept · Birthday · Abuja</p>
                <h3>The Milestone Birthday</h3>
                <p>Joyful, personal, and stress free for the celebrant. We handle vendors and timing, you take the photos and enjoy your people.</p>
                <a className="btn btn-gold btn-small" href="#book">Plan my birthday</a></div>
            </article>
            <article className="case">
              <img src={img('photo-1511578314322-379afb476865')} alt="Sample corporate event concept" loading="lazy" />
              <div className="case-body"><p className="case-meta">Sample concept · Corporate · Nationwide</p>
                <h3>The Corporate Gala Night</h3>
                <p>Polished, professional, and memorable for guests and sponsors, flawless execution from guest arrival to closing remarks.</p>
                <a className="btn btn-gold btn-small" href="#book">Plan a corporate event</a></div>
            </article>
          </div>
        </section>

        <section className="section">
          <p className="eyebrow dark">Concept and styling</p>
          <h2>We design the feeling first</h2>
          <p className="muted" style={{ maxWidth: 760 }}>Every EventStar celebration starts with a concept, colours, mood, and the story your guests will feel when they walk in. Then we plan, source, and coordinate every detail around it. Sample mood board below.</p>
          <div className="mood">
            <img src={img('photo-1464366400600-7168b8af9bc3', 900)} alt="Sample table styling mood" loading="lazy" />
            <img src={img('photo-1527529482837-4698179dc6ce', 900)} alt="Sample party details mood" loading="lazy" />
            <img src={img('photo-1540575467063-178a50c2df87', 900)} alt="Sample corporate mood" loading="lazy" />
          </div>
        </section>

        <section className="section">
          <div className="quote-band">
            <p className="eyebrow">Client stories</p>
            <h2>The lines we will keep close</h2>
            <p>Real client words will live here. EventStar, send us your favourite client feedback and event photos, and this section becomes your strongest proof.</p>
            <a className="btn btn-gold" href="#book">Start planning</a>
          </div>
        </section>

        <section className="section" id="services">
          <p className="eyebrow dark">What we do</p><h2>Our services</h2>
          <div className="cards">{services.map((s, i) => (
            <article className="card" key={s.title}><span className="card-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3><p className="card-tag">{s.tag}</p><p>{s.text}</p></article>))}
          </div>
        </section>

        <section className="section portfolio" id="portfolio">
          <p className="eyebrow dark">Portfolio</p><h2>Moments we help you celebrate</h2>
          <p className="muted">Sample event gallery. Real EventStar project photos will be added by the owner.</p>
          <div className="filters">{(['All', 'Weddings', 'Birthdays', 'Corporate'] as Category[]).map((c) => (
            <button key={c} className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)}>{c}</button>))}
          </div>
          <div className="gallery">{shown.map((g) => (
            <button className="tile" key={g.src} onClick={() => setLightbox(g.src)}>
              <img src={g.src} alt={g.title} loading="lazy" /><span>{g.title}</span></button>))}
          </div>
        </section>

        <section className="section" id="process">
          <p className="eyebrow dark">How it works</p><h2>From first message to final dance</h2>
          <div className="steps">{steps.map((s, i) => (
            <article className="step" key={s.title}><span className="step-num">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></article>))}
          </div>
        </section>

        <section className="section booking" id="book">
          <div className="booking-copy">
            <p className="eyebrow dark">Book EventStar</p><h2>Tell us about your event</h2>
            <p>Share your event type, date, location, and estimated guests. When you submit, your details open in WhatsApp to {PHONE}, ready to send. Prefer email? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </div>
          <form className="form" onSubmit={submit}>
            <label>Your name<input required value={form.name} onChange={set('name')} placeholder="Full name" /></label>
            <label>Phone / WhatsApp<input required value={form.phone} onChange={set('phone')} placeholder="0800 000 0000" /></label>
            <label>Event type<select value={form.type} onChange={set('type')}>
              <option>Wedding</option><option>Birthday</option><option>Luxury Shower</option><option>Soiree</option>
              <option>Corporate Event</option><option>Traditional Ceremony</option><option>Other</option></select></label>
            <label>Event date<input type="date" value={form.date} onChange={set('date')} /></label>
            <label>Event location<input value={form.location} onChange={set('location')} placeholder="City and venue if known" /></label>
            <label>Estimated number of guests<input value={form.guests} onChange={set('guests')} placeholder="e.g. 200" inputMode="numeric" /></label>
            <label className="full">Message<textarea rows={4} value={form.message} onChange={set('message')} placeholder="Tell us about your vision for the day" /></label>
            <button className="btn btn-gold full" type="submit">Send booking on WhatsApp</button>
          </form>
        </section>

        <section className="section faq">
          <p className="eyebrow dark">Questions</p><h2>Frequently asked questions</h2>
          {faqs.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}>{f.q}<span>{openFaq === i ? '−' : '+'}</span></button>
              {openFaq === i && <p>{f.a}</p>}
            </div>))}
        </section>

        <section className="section contact" id="contact">
          <p className="eyebrow dark">Contact</p><h2>Let us plan your next unforgettable experience</h2>
          <p>Abuja, Nigeria · Available nationwide</p>
          <p>Phone / WhatsApp: <a href={`tel:+234${PHONE.slice(1)}`}>{PHONE}</a></p>
          <p>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p>Instagram: @theeventstar</p>
          <a className="btn btn-gold" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello EventStar, I would like to plan an event.')}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </section>
      </main>

      <footer>
        <p className="footer-brand">EventStar</p>
        <p>Event Planning · Est. 2022 · It is all about the details.</p>
        <p className="sample-note">Free sample concept prepared by Yomi Quadri, WhatsApp 09128157035. Not the official website yet.</p>
      </footer>
      <a className="float-wa" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>
      {lightbox && (<div className="lightbox" onClick={() => setLightbox(null)}><img src={lightbox} alt="Event" /><button aria-label="Close">×</button></div>)}
    </div>
  )
}
