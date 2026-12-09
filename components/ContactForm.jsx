'use client';
import { useState } from 'react';
import { wa } from '@/lib/site';

const budgets = ['Not sure yet', 'Under ₦500,000', '₦500,000 to ₦2,000,000', 'Above ₦2,000,000'];
const topics = ['Request a website', 'Discuss a business-management system', 'Request a software demonstration', 'Arrange an IT consultation', 'ICT infrastructure / hardware supply', 'Agricultural consultancy', 'Something else'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    window.open(wa(`Hello 1 to 4 Limited,\nName: ${f.name}\nOrganisation: ${f.org || '-'}\nTopic: ${f.topic}\nBudget: ${f.budget}\n\n${f.message}`), '_blank', 'noopener,noreferrer');
    setSent(true);
  }
  return (
    <form onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Organisation (optional)<input name="org" autoComplete="organization" /></label>
      <label>What do you need?<select name="topic">{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label>Budget range (optional)<select name="budget">{budgets.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label>Tell us about it<textarea name="message" rows={5} required /></label>
      <button className="btn btn-p" type="submit">Send via WhatsApp</button>
      <p className="muted" role="status" style={{ fontSize: '.85rem' }}>{sent ? 'WhatsApp opened with your message. Press send there to reach us.' : 'Opens WhatsApp with your message ready to send. Nothing is stored on this site.'}</p>
    </form>
  );
}
