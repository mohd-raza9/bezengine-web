'use client'

import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  ClipboardList,
  Compass,
  ExternalLink,
  Globe2,
  Handshake,
  Layers3,
  MapPin,
  MessageCircle,
  Megaphone,
  Monitor,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react'
import { SiteHeader } from '../components/site-header'
import { InquiryForm } from '../components/inquiry-form'
import { SiteFooter } from '../components/site-footer'
import { PortfolioShowcase } from '../components/portfolio-showcase'
import { feedbackUrl, mapEmbedUrl, mapUrl, whatsappUrl } from '../lib/contact'

const services = [
  { icon: BriefcaseBusiness, title: 'Business Consulting', slug: 'business-consultation', text: 'Practical guidance for growth strategies, business planning, and operations.', featured: true },
  { icon: Layers3, title: 'Complete Business Solutions', slug: 'complete-business-solutions', text: 'One place for all your online business and branding needs.' },
  { icon: Users, title: 'B2B Business Setup', slug: 'b2b-business-setup', text: 'IndiaMART and other B2B platform account setup & management.' },
  { icon: Megaphone, title: 'Digital Marketing', slug: 'digital-marketing', text: 'Grow your business through social media and online marketing.' },
  { icon: MessageCircle, title: 'Social Media Management', slug: 'social-media-management', text: 'Professional management of Facebook, Instagram and other platforms.' },
  { icon: Monitor, title: 'Website Development', slug: 'website-development', text: 'Business, e-commerce, and custom websites with ongoing support.', featured: true },
]

const consultingServices = [
  { icon: TrendingUp, title: 'Business Growth Strategies', text: 'Identify the right opportunities, priorities, and practical steps to grow sustainably.' },
  { icon: ClipboardList, title: 'Business Planning', text: 'Turn your goals into a clear plan with focused milestones and realistic next steps.' },
  { icon: Compass, title: 'Business Setup Guidance', text: 'Get direction on the essentials of starting or structuring your business.' },
  { icon: Handshake, title: 'Business Development', text: 'Strengthen your offer, customer relationships, and opportunities for growth.' },
  { icon: Settings2, title: 'Operational Support', text: 'Improve day-to-day processes and make your business easier to run.' },
]

const pillars = [
  { icon: Globe2, title: 'Digital presence', text: 'Build a strong, credible presence that works around the clock.' },
  { icon: BarChart3, title: 'Growth focused', text: 'Turn the right digital channels into measurable business momentum.' },
  { icon: Sparkles, title: 'One trusted partner', text: 'Get strategy, execution and ongoing guidance in one place.' },
]

const reviewPrinciples = [
  { icon: ShieldCheck, title: 'Only genuine voices', text: 'We share feedback only when it comes from real clients and is approved to be published.' },
  { icon: MessageCircle, title: 'Your experience matters', text: 'Tell us what went well or where we can do better. Every conversation helps us improve.' },
  { icon: Star, title: 'Help others choose', text: 'Your honest feedback can help another local business find the right digital partner.' },
]

export default function Page() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="hero" id="home">
        <video className="hero-video" autoPlay loop muted playsInline preload="metadata" aria-hidden="true">
          <source src="/videoplayback.webm" type="video/webm" />
        </video>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Complete online business solutions</div>
            <h1>Build a business<br /><em>that moves</em> forward.</h1>
            <p className="hero-text">We help startups, entrepreneurs and growing businesses build their digital presence, reach the right customers and scale with confidence.</p>
            <div className="hero-actions"><a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Get a free quote <ArrowRight size={17} /></a><a className="button button-ghost" href="#services">Explore services</a></div>
            <div className="hero-note"><span className="avatar-stack"><i /><i /><i /></span><span>Helping businesses grow online, one smart move at a time.</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>Everything you need to build a stronger business online</span><div className="trust-items"><b>Websites</b><b>Marketing</b><b>E-Commerce</b><b>B2B Growth</b></div></div></section>

      <section className="section about" id="about"><div className="container about-grid"><div><div className="section-kicker">Why BizEngine</div><h2>Smart solutions for <span>ambitious businesses.</span></h2></div><div><p className="lead">BizEngine helps startups, entrepreneurs and businesses establish a powerful online presence through strategy, technology and hands-on execution.</p><a className="text-link" href="#services">Discover what we do <ArrowRight size={16} /></a></div></div><div className="container pillars">{pillars.map(({ icon: Icon, title, text }) => <article className="pillar" key={title}><div className="icon-tile"><Icon size={20} /></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="section services" id="services">
        <div className="container">
          <div className="services-heading">
            <div><div className="section-kicker">Our services</div><h2>Everything to move<br /><span>your business forward.</span></h2></div>
            <p>From your first idea to your next milestone, we bring the expertise and execution to help you grow online.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text, featured, slug }) => (
              <a className={`service-card ${featured ? 'featured' : ''}`} href={`/services/${slug}`} key={slug}>
                <div className="service-icon"><Icon size={21} /></div><h3>{title}</h3><p>{text}</p>
                <span className="service-card-arrow" aria-hidden="true"><ArrowRight size={17} /></span>
              </a>
            ))}
          </div>
          <div className="consulting-services">
            <div className="consulting-heading">
              <div><div className="section-kicker">Business Consulting</div><h2>What we do to help<br /><span>your business grow.</span></h2></div>
              <p>We work with you to understand your goals, find a clear direction, and turn good decisions into practical action.</p>
            </div>
            <div className="consulting-grid">
              {consultingServices.map(({ icon: Icon, title, text }) => (
                <article className="consulting-card" key={title}>
                  <span className="consulting-icon"><Icon size={20} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PortfolioShowcase />

      <section className="section reviews" id="reviews">
        <div className="container">
          <div className="reviews-heading">
            <div>
              <div className="section-kicker">Reviews & testimonials</div>
              <h2>Trust should be earned,<br /><span>never invented.</span></h2>
            </div>
            <p>We only publish genuine client feedback with permission. If you&apos;ve worked with BizEngine, your honest experience can help another business make a confident choice.</p>
          </div>
          <div className="review-principles">
            {reviewPrinciples.map(({ icon: Icon, title, text }) => (
              <article className="review-principle" key={title}>
                <span className="review-icon"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="review-invite">
            <div><strong>Worked with us?</strong><span>We&apos;d love to hear how your experience went.</span></div>
            <a className="button button-ghost" href={feedbackUrl} target="_blank" rel="noopener noreferrer">Share your feedback <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section process" id="process"><div className="container process-panel"><div><div className="section-kicker light">Our process</div><h2>A simpler path<br />to <span>better growth.</span></h2><p>Clear thinking, thoughtful execution and a partner who stays with you through every step.</p><a className="button button-light" href="#contact">Let&apos;s talk <ArrowRight size={17} /></a></div><div className="steps"><div><span>01</span><h3>Understand</h3><p>We learn your goals, audience and opportunities.</p></div><div><span>02</span><h3>Build</h3><p>We turn the strategy into a polished digital presence.</p></div><div><span>03</span><h3>Grow</h3><p>We refine what works and keep your momentum moving.</p></div></div></div></section>

      <InquiryForm />

      <section className="location-section" id="location">
        <div className="container location-panel">
          <div className="location-copy">
            <span className="section-kicker">Visit BizEngine</span>
            <h2>Rooted in Meerut.<br /><span>Ready to go further.</span></h2>
            <p>Find us at Grand Square, Meerut. Drop by or get in touch before your visit—we&apos;ll be happy to talk through your business goals.</p>
            <div className="location-address"><MapPin size={19} /><div><strong>BizEngine</strong><span>Grand Square, Meerut, Uttar Pradesh, India</span></div></div>
            <a className="button button-primary" href={mapUrl} target="_blank" rel="noopener noreferrer">Get directions <ExternalLink size={16} /></a>
          </div>
          <div className="location-map">
            <iframe
              title="Map showing Grand Square in Meerut"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="map-caption" href={mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> Open location in Google Maps <ExternalLink size={14} /></a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
