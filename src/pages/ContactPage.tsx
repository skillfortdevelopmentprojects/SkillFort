import { AtSign, Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import CampusGrid from '../components/CampusGrid';
import EnquiryForm from '../components/EnquiryForm';
import PageHero from '../components/PageHero';
import { SITE, telHref, whatsappHref } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  usePageMeta('Contact', 'Call, email or visit SkillFort in Navalur, Velachery or Marathahalli.');
  return (
    <>
      <PageHero title="Contact us" lead="Call the campus nearest you, or send a message and we will get back to you." />
      <section className="section section--tight" aria-labelledby="message-title">
        <div className="container split split--form">
          <div>
            <h2 id="message-title">Send a message</h2>
            <ul className="contact-list">
              <li><Phone size={20} aria-hidden="true" /><a href={telHref(SITE.phone)}>{SITE.phone}</a></li>
              <li><MessageCircle size={20} aria-hidden="true" /><a href={whatsappHref(SITE.phone)} target="_blank" rel="noreferrer">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><AtSign size={20} aria-hidden="true" /><a href={SITE.instagram} target="_blank" rel="noreferrer">{SITE.instagramHandle}<span className="sr-only"> on Instagram (opens in a new tab)</span></a></li>
              <li><Clock size={20} aria-hidden="true" />{SITE.hours}</li>
            </ul>
          </div>
          <EnquiryForm subject="Website message" submitLabel="Send message" messageLabel="Your message" messageRequired />
        </div>
      </section>
      <section className="section section--tinted" aria-labelledby="visit-title">
        <div className="container">
          <div className="section-head"><h2 id="visit-title">Visit a campus</h2></div>
          <CampusGrid />
        </div>
      </section>
    </>
  );
}
