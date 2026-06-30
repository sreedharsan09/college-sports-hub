import { useState } from 'react';
import { toast } from 'react-toastify';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (event) => {
    event.preventDefault();
    toast.success('Message queued for the sports office');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-shell">
      <PageHeader eyebrow="Sports Office" title="Contact" description="Reach the sports operations team for tournaments, registration questions, venue support, and media coordination." />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="glass grid gap-4 rounded-lg p-5">
          <div className="flex gap-3"><FaEnvelope className="mt-1 text-cyan-200" /><span>sports.office@college.edu</span></div>
          <div className="flex gap-3"><FaPhone className="mt-1 text-cyan-200" /><span>+91 98765 43210</span></div>
          <div className="flex gap-3"><FaMapMarkerAlt className="mt-1 text-cyan-200" /><span>Main Stadium, North Campus Sports Complex</span></div>
        </section>
        <form onSubmit={submit} className="glass grid gap-4 rounded-lg p-5">
          <input className="field" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <input className="field" type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <textarea className="field min-h-36" placeholder="Message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required />
          <button className="btn-primary"><FaPaperPlane /> Send Message</button>
        </form>
      </div>
    </div>
  );
}
